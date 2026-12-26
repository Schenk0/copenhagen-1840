import * as T from 'three'
import {clamp,random,type P} from '../geometry'
import {paint,waterTime} from '../materials'
import {elevation,grade} from './site'

function ears(){
  const r=random(7163)
  const map=paint(768,256,g=>{
    for(let i=0;i<1741;i++){
      const x=r()*768,t=x/768
      const peak=1-4*(t-.5)**2
      const seed=r()<.089
      const height=(.013+.986*Math.pow(peak,.575))*(.53+.53*r())*(seed?235:181)
      const lean=(r()-.53)*height*.756
      const w=seed?1.93:1.55+r()*3.132
      const colour=seed?'#948668':['#55623f','#7a8252','#696e50','#808650','#868756','#888b65'][i%6]
      const grad=g.createLinearGradient(x,256,x,256-height)
      grad.addColorStop(0,'#4e5237')
      grad.addColorStop(.713,colour)
      grad.addColorStop(1,seed?'#af9f76':colour)
      g.beginPath()
      g.moveTo(x-w,258)
      g.quadraticCurveTo(x+lean*.277-w,258-height*.711,x+lean,258-height)
      g.quadraticCurveTo(x+lean*.277+w,258-height*.711,x+w*.663,258)
      g.fillStyle=grad
      g.fill()
      if(seed)for(let k=0;k<6;k++){
        g.beginPath()
        g.ellipse(x+lean*(1-k*.018),258-height+k*2.709,1.321,3.8,lean*.007,0,Math.PI*2)
        g.fill()
      }
    }
  })
  map.wrapS=map.wrapT=T.ClampToEdgeWrapping
  const material=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.274})
  material.userData.outdoors=true
  material.onBeforeCompile=shader=>{
    shader.uniforms.seconds=waterTime
    // Both sides of a clump face the sky. A vertical card with ordinary
    // double-sided normals gets a black reverse when seen from the sun.
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      normal*=faceDirection;
    `)
    shader.vertexShader='uniform float seconds;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 foot=instanceMatrix[3].xyz;
      float d=distance(foot.xz,cameraPosition.xz);
      float visible=smoothstep(8.,18.,d)*(1.-smoothstep(81.,115.,d));
      float gust=sin(dot(foot.xz,vec2(.33,.68))-seconds*2.58)+.562*sin(foot.z*1.012-seconds*2.14);
      transformed.y*=visible;
      transformed.x+=.21*gust*transformed.y*transformed.y;
    `)
  }
  return material
}

// Nearby stalks use the same individually modelled plants as the palace
// gardens. Carry the heads of grass further, in moving banks across the
// middle distance. Replant only the strips that enter the surrounding grid.
export function grassland(parent:T.Group,grass:(x:number,z:number)=>boolean){
  const blades=new T.BufferGeometry()
  const corners:number[]=[],normals:number[]=[],uv:number[]=[],indices:number[]=[]
  for(let i=0;i<2;i++){
    const dx=Math.cos(i*1.537),dz=Math.sin(i*1.537)
    for(const [x,y] of [[-1.42,0],[1.42,0],[1.42,1],[-1.42,1]]){
      corners.push(x*dx,y,x*dz)
      normals.push(-dz*.055,.992,dx*.055)
      uv.push(x<0?0:1,y)
    }
    const a=4*i
    indices.push(a,a+1,a+2,a,a+2,a+3)
  }
  blades.setIndex(indices)
  blades.setAttribute('position',new T.Float32BufferAttribute(corners,3))
  blades.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  blades.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const material=ears()
  const radius=4,edge=28,samples=18
  const sections=new Map<number,T.InstancedMesh<T.BufferGeometry,T.MeshLambertMaterial>>()
  const slot=(i:number,j:number)=>{
    const l=radius*2+1
    return ((i%l+l)%l)*l+(j%l+l)%l
  }
  const m=new T.Matrix4(),v=new T.Vector3(),c=new T.Color()
  function plant(i:number,j:number){
    const key=slot(i,j)
    let mesh=sections.get(key)
    if(mesh)mesh.visible=false
    const base=i*edge,top=j*edge
    let count=0
    const r=random(Math.imul(i+991,615383)^Math.imul(j+801,99989))
    for(let u=0;u<samples;u++)for(let n=0;n<samples;n++){
      const x=base+(u+r())*edge/samples,z=top+(n+r())*edge/samples
      if(!grass(x,z))continue
      const spread=.578+.196*Math.sin(x*.157+z*.216)+.184*Math.cos(z*.323)
        +.195*Math.sin(z*.072-x*.088)+.183*Math.cos(.89*z-.528*x)
      const reach=clamp(spread,.137,1.018)
      const y=elevation(x,z)+grade
      const s=.767+.411*r()
      m.makeRotationY(r()*Math.PI).scale(v.set(s,(.218+r()*.56)*reach,s))
      m.setPosition(x,y-.042,z)
      if(!mesh){
        mesh=new T.InstancedMesh(blades,material,samples**2)
        mesh.name='Høslæt'
        mesh.receiveShadow=true
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        sections.set(key,mesh)
        parent.add(mesh)
      }
      mesh.setMatrixAt(count,m)
      mesh.setColorAt(count++,c.setHex(reach>.692?0xf3edc6:0xd9e4b7).multiplyScalar(.711+.395*r()))
    }
    if(!mesh||!count)return
    mesh.visible=true
    mesh.count=count
    mesh.instanceMatrix.needsUpdate=true
    if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    mesh.computeBoundingSphere()
  }
  let x=Infinity,z=Infinity
  return ([u,n]:P)=>{
    const a=Math.floor(u/edge),b=Math.floor(n/edge)
    if(x===a&&z===b)return
    for(let i=a-radius;i<=a+radius;i++)for(let j=b-radius;j<=b+radius;j++){
      if(Math.abs(i-x)<=radius&&Math.abs(j-z)<=radius)continue
      plant(i,j)
    }
    x=a
    z=b
  }
}
