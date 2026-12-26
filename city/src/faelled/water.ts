import * as T from 'three'
import {Activity} from '../exercits/activity'
import {Batch,dist,random,type P,type V} from '../geometry'
import {waterTime} from '../materials'
import {Fowl} from '../nytorv/fowl'
import {level,shore} from './plan'
import {pool as f} from './site'
import {floor,ground,pile,stand,Yard} from './yard'

const {sin,cos,PI}=Math

function pond(){
  const m=new T.MeshStandardMaterial({color:0x3c4534,roughness:.201,side:T.DoubleSide})
  m.userData.outdoors=true
  m.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    shader.vertexShader='varying vec2 bank;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      bank=position.xz+vec2(900.,1658.);
    `)
    shader.fragmentShader='varying vec2 bank; uniform float seconds;\n'+shader.fragmentShader
      .replace('#include <normal_fragment_maps>',`
        float flow=dot(bank,vec2(.951,-.309));
        float r=.006*sin(bank.x*6.7+bank.y*2.9-seconds*1.651);
        float s=.021*sin(13.7*flow-seconds*1.6+cos(bank.y*4.12));
        float t=.015*cos(43.1*flow+seconds*2.51+sin(bank.x*7.121));
        normal=normalize(mat3(viewMatrix)*vec3(r+s+t,1.,.51*s-.34*t+r));
      `)
      .replace('#include <emissivemap_fragment>',`
        vec3 viewDir=normalize(vViewPosition);
        vec3 skyline=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
        float fresnel=pow(1.-clamp(dot(viewDir,normal),0.,1.),3.);
        float farTrees=smoothstep(.04,.31,skyline.y+.09*sin(skyline.x*39.)+.08*skyline.z);
        totalEmissiveRadiance+=mix(vec3(.056,.067,.041),vec3(.397,.525,.653),farTrees)*fresnel;
      `)
  }
  return m
}

function reeds(w:Yard){
  const blades=new Batch()
  const rnd=random(5891)
  for(const [j,p] of shore.entries()){
    if(j>=34&&j<=44||j>2&&j<7)continue
    for(let i=0;i<5;i++){
      const x=p[0]+(rnd()-.5)*2.71,z=p[1]+(rnd()-.5)*2.36
      const y=ground([x,z])-.028
      const height=.254+rnd()**2*.873
      for(let k=0;k<8;k++){
        const a=2*PI*rnd(),dx=cos(a),dz=sin(a)
        const size=height*(.73+rnd()*.51)
        const spread=size*(.181+rnd()*.416)
        const pigment=[0x697140,0x596136,0x878147,0x677336][k%4]
        const leaf=(h:number,r:number):V=>[x+dx*spread*(.24+h*h)-r*dz,y+h*size,z+dz*spread*(.24+h*h)+r*dx]
        blades.tri(pigment,leaf(0,-.041),leaf(0,.041),leaf(.66,.031))
        blades.tri(pigment,leaf(0,-.041),leaf(.66,.031),leaf(.66,-.018))
        blades.tri(pigment,leaf(.66,-.018),leaf(.66,.031),leaf(1,0))
      }
      if(height>.817){
        w.trim.wood.post(0x687045,[x,z],y,y+height,.017,.007,4)
        w.trim.wood.post(0x724730,[x,z],y+height*.831,y+height,.023,.021,5)
      }
    }
  }
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  m.userData.outdoors=true
  blades.mesh(w.trim.group,m)
}

export function watering(parent:T.Group){
  const w=new Yard()
  const surface=new Batch()
  surface.surface(0xffffff,shore.map(([x,z])=>[x+(x-f.x)*.044,z+(z-f.z)*.044]),()=>level)
  surface.mesh(w.body.group,pond(),false)
  reeds(w)
  const birds=new Fowl()
  for(const [i,x,n] of [[0,14.7,-8.5],[1,15.2,-7.3],[2,14.99,-5.7],[3,15.882,-6.11],[4,16.42,-7.762]]){
    birds.place('goose',f,x,floor(f,x,n),n,2.638+.411*i,.867+.174*cos(i),i%2?0xffffff:0xc9bb9e)
  }
  birds.mesh(w.trim.group)
  pile(f,'stool',17.2,-11.5)
  stand(f,17.2,-11.5,4.52,6,16,'sell')
  stand(f,16.908,-9.843,12.58,-8.38,19,'greet')
  stand(f,18.42,-10.511,17.381,-11.812,8,'talk')
  pile(f,'basket',16.413,-11.528)
  pile(f,'hamper',18.139,-11.739,-.521)
  stand(f,-21.478,6.244,18.321,-7.031,7)
  stand(f,-22.129,5.12,-17,9,10,'talk')
  w.finish(parent,'Gæssene ved vandhullet',f,328,143)

  // The geese make a slow circuit along the low contour. Their feet
  // are below the surface, and change of heading follows their tangent.
  const group=new Activity('Gæs paa Vandet')
  parent.add(group)
  const flock=new Fowl()
  for(let i=0;i<5;i++)flock.place('goose',f,0,0,0,PI,.921+i*.031,i===2?0xc7bcab:0xffffff)
  flock.mesh(group)
  const meshes=group.children.filter((v):v is T.InstancedMesh=>v instanceof T.InstancedMesh)
  const pose=new T.Object3D()
  for(const m of meshes)m.frustumCulled=false
  const centre=f.point(0,0)
  return (time:number,p:P)=>{
    group.visible=dist(p,centre)<86
    if(!group.visible)return
    for(let j=0;j<5;j++){
      const a=.063*time+.138*j+.031*sin(time*.63+j*3)+.482
      const x=8.74+.318*j,z=10.618+1.66*sin(j*4)
      pose.position.set(f.x+x*cos(a),level-.182+.008*cos(3.12*time+j),f.z+z*sin(a))
      pose.rotation.set(0,Math.atan2(-x*sin(a),z*cos(a)),.067*sin(2*time+j))
      pose.scale.setScalar(.931+j*.036)
      pose.updateMatrix()
      for(const m of meshes)m.setMatrixAt(j,pose.matrix)
    }
    for(const m of meshes)m.instanceMatrix.needsUpdate=true
  }
}
