import {Activity} from './activity'
import * as T from 'three'
import {dist,type P} from '../geometry'
import {draught} from '../draught'
import {dressed} from '../costume'
import {reaching} from '../handwork'
import {footingPose} from '../posture'
import {line,under} from '../wain'
import {local} from '../orlog/site'
import {texture} from '../surfaces'
import {impressions,shoePrints} from '../ridebane/impressions'
import sand from '../../assets/details/gravelly_sand.webp'
import grain from '../../assets/details/gravelly_sand-n.webp'
import {cavalry as f,ring} from './site'

const {sin,cos,PI}=Math
const {smoothstep}=T.MathUtils
const radius=7.916

// A dressing of loose sand underfoot, kicked out unevenly over the stones.
function going(parent:T.Group){
  const pos=[],uv=[],rgba=[],faces=[]
  const arc=144
  const bands=[[-1.331,0],[-.836,.76],[-.471,1],[-.173,1],[.294,1],[.742,.866],[1.474,0]]
  for(let i=0;i<=arc;i++){
    const a=2*PI*i/arc
    for(const [j,[edge,alpha]] of bands.entries()){
      const scuff=.137*sin(9*a+edge)+.092*sin(62*a-edge)+.065*cos(33*a+edge)
      const r=radius+edge+scuff*(1.9-alpha)
      const x=r*cos(a),z=r*sin(a)
      pos.push(x,-.004+.005*alpha,z)
      uv.push(x*.41,z*.41)
      const tint=(j===3?.48:.683)+.47*scuff
      rgba.push(.887*tint,.936*tint,tint,(.718+.314*scuff)*alpha)
      if(i===arc||j===bands.length-1)continue
      const k=i*bands.length+j,h=k+bands.length
      faces.push(k,h,k+1,k+1,h,h+1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(faces)
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
  geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({
    map:texture(sand,true),normalMap:texture(grain),
    vertexColors:true,transparent:true,depthWrite:false,roughness:.966
  }))
  mesh.material.onBeforeCompile=shader=>{
    shader.uniforms.impressions=impressions
    shader.fragmentShader=shoePrints+shader.fragmentShader
      .replace('#include <map_fragment>',`
        #include <map_fragment>
        vec3 tracks=hoofRelief(vMapUv/.41);
        diffuseColor.rgb*=1.+1.72*tracks.z;
      `)
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        normal=normalize(normal+1.92*(tracks.x*tbn[0]+tracks.y*tbn[1]));
      `)
  }
  mesh.renderOrder=-2
  mesh.receiveShadow=true
  parent.add(mesh)
}

export function school(parent:T.Group){
  const group=new Activity('Longen')
  group.position.set(f.x,.019,f.z)
  group.rotation.y=-Math.atan2(f.dz,f.dx)
  parent.add(group)
  going(group)
  const horse=draught(3,'saddle','trot')
  const {root,head,neck,body}=horse
  const {actor,detail,pose}=dressed(23)
  const reach=reaching(pose),plant=footingPose(pose)
  const tether=line(group,6,.013,true)
  const reserve=new T.Group()
  actor.add(reserve)
  group.add(root,actor)
  under(root,0,0,2.77,1.076)
  under(actor,0,0,.84,1.09)
  for(let k=0;k<3;k++){
    const loop=line(reserve,10,.01,true)
    for(const [i,p] of loop.points.entries()){
      const t=2*PI*i/9
      p.set(.123*sin(t),(.266+k*.031)*(cos(t)-1),.023*k-.036*sin(t)-.009)
    }
    loop.update(.001)
  }
  const palm=new T.Vector3(),axis=new T.Vector3()
  let metres=19.25,previous=-1
  return function circle(pos:P,time:number,dt:number){
    const range=dist(ring,pos)
    group.visible=range<96
    if(!group.visible){previous=-1;return}
    const elapsed=previous<0?dt:time-previous
    if(range>45&&elapsed<.071)return
    previous=time
    const [x,n]=local(f,pos)
    const phase=metres/radius
    const ahead=-x*sin(phase)-n*cos(phase)
    const near=range-radius
    // The horse checks its pace when a visitor crosses the circuit.
    const facing=x*cos(phase)-n*sin(phase)>0
    const slow=facing&&ahead>-.72?(1-smoothstep(Math.abs(near),.63,1.36))*(1-smoothstep(ahead,1.917,4.613)):0
    const speed=(2.713+.361*sin(time*.574))*(1-slow)
    metres+=speed*elapsed
    const a=metres/radius
    root.position.set(radius*cos(a),0,radius*sin(a))
    root.rotation.y=-a-PI/2
    const distance=Math.hypot(x-root.position.x,n+root.position.z)
    horse.update(time,metres,speed,distance,-.24,.037*sin(time*.93)-slow*.64)
    actor.rotation.y=PI/2-a-.192
    const beat=sin(a*14),lift=.014*Math.abs(beat)
    pose.pelvis.bone.position.y=.931+lift
    pose.pelvis.bone.rotation.y=.037*beat
    pose.chest.bone.rotation.set(-.026,.061*sin(.692*time),.022*beat)
    pose.head.bone.rotation.set(.039*sin(1.51*time)-.087,.044+.085*sin(.712*time),.021*beat)
    for(const [i,{s}] of pose.sides.entries()){
      const step=Math.max(0,beat*s)
      plant(i,s*.149,.093+.029*step,s*.096+.033*cos(a*14),-.109*step,-s*.262,1)
    }
    reserve.position.set(-.21,1.111+lift,.326)
    reach(0,reserve.position,axis.set(1,.193,.151).normalize())
    palm.set(.214+.031*beat,1.213+lift-.091*slow,.441-.049*slow)
    reach(1,palm,axis.set(.08,.229,1).normalize())
    detail(range)
    for(const obj of [actor,head,neck,body,root])obj.updateMatrix()
    const [start,,,,,bit]=tether.points
    start.copy(palm).applyMatrix4(actor.matrix)
    bit.set(.181,-.336,.111).applyMatrix4(head.matrix).applyMatrix4(neck.matrix)
      .applyMatrix4(body.matrix).applyMatrix4(root.matrix)
    const sag=.307+.062*sin(a*22)+.314*slow
    for(let i=1;i<5;i++){
      const point=tether.points[i]
      point.lerpVectors(start,bit,i/5)
      point.y-=sag*sin(i/5*PI)
    }
    tether.update(.003)
  }
}
