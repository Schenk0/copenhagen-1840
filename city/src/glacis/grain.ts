import * as T from 'three'
import {clamp,random,type P} from '../geometry'
import {hayGrass} from '../rosenborg/meadow/hay'
import {elevation,grade} from './site'

// Nearby stalks use the same individually modelled plants as the palace
// gardens. Carry the heads of grass further, in moving banks across the
// middle distance. Replant only the strips that enter the surrounding grid.
export function grassland(parent:T.Group,grass:(x:number,z:number)=>boolean){
  const {geo:blades,material}=hayGrass(81,112)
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
      const reach=clamp(spread,.324,1.021)
      const y=elevation(x,z)+grade
      const s=.874+.477*r()
      m.makeRotationY(r()*Math.PI).scale(v.set(s,(.381+r()*.514)*reach,s))
      m.setPosition(x,y-.018,z)
      if(!mesh){
        mesh=new T.InstancedMesh(blades,material,samples**2)
        mesh.name='Høslæt'
        mesh.receiveShadow=true
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
        sections.set(key,mesh)
        parent.add(mesh)
      }
      mesh.setMatrixAt(count,m)
      mesh.setColorAt(count++,c.setHex(reach>.692?0xdeddb2:0xc2d5a5).multiplyScalar(.711+.395*r()))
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
