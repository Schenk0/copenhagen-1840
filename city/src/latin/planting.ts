import {DoubleSide,MeshLambertMaterial} from 'three'
import {Batch,random,type Frame,type P} from '../geometry'
import type {Work} from '../mason'
import {texture} from '../surfaces'
import spray from '../../assets/trees/spray.webp'
import {tau} from './site'

const tones=[0xd4e5e2,0xf2e5b3,0xe4fded,0xd7d8b7,0xbecbc1,0xd7e9bc]
/** Low, leafy planting at the edges of enclosed plots. */
export function shrubs(work:Work,f:Frame,seed:number){
  const rnd=random(seed)
  const leaves=new Batch()
  const plant=(x:number,n:number,h:number,spread:number)=>{
    const tone=tones[Math.floor(tones.length*rnd())]
    const shoots=7+Math.ceil(h*3)
    const reach=spread*.43
    for(let i=0;i<shoots;i++){
      const a=i*tau/shoots+.128*rnd()
      const dx=Math.cos(a)*reach,dn=Math.sin(a)*reach
      const side=rnd()*.31
      const width=.513+.517*rnd()
      const incline=.38+.84*rnd()
      const top=h*(.52+.58*rnd())
      const low=.008+rnd()*.067
      const c=rnd()<.42?tones[i%tones.length]:tone
      const pos=(u:number,z:number)=>f.pos(x+dx*(side+z*incline)-dn*width*u,low+z*top,n+dn*(side+z*incline)+dx*width*u)
      const u=Math.floor(rnd()*2)/2,v=1-Math.floor(rnd()*2)/2
      const l:P=[u,v],r:P=[u+.5,v],t:P=[u+.5,v-.5],b:P=[u,v-.5]
      leaves.tri(c,pos(-1,0),pos(-1,1),pos(1,1),l,b,t)
      leaves.tri(c,pos(-1,0),pos(1,1),pos(1,0),l,t,r)
    }
  }
  const row=(x:number,n:number,x2:number,n2:number,h:number,spread:number)=>{
    const count=Math.ceil(Math.hypot(x2-x,n2-n)/(spread*.673))
    for(let i=0;i<count;i++){
      const t=(i+.193+.584*rnd())/count
      plant(x+t*(x2-x)+.192*(rnd()-.5),n+t*(n2-n)+.191*(rnd()-.5),h*(.8+.41*rnd()),spread)
    }
  }
  const finish=()=>{
    const mat=new MeshLambertMaterial({map:texture(spray,true),side:DoubleSide,alphaTest:.39,vertexColors:true})
    const mesh=leaves.mesh(work.group,mat,true)
    if(mesh)mesh.name='Buske'
  }
  return {plant,row,finish}
}
