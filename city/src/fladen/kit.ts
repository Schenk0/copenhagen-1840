import {Group} from 'three'
import {errands} from '../errands'
import {type Batch,type Frame,type P,type V,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import type {Activity} from '../people'
import {stand,rectangle} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {path} from './site'

export const oak=0x6a462d,pine=0x9a7046,light=0xb48b60,tar=0x3c3028,hemp=0x9c7d52
export const red=0x883b2e,blue=0x3d5059,iron=0x37332d,brass=0xb08848
export const yaw=(f:Frame)=>Math.atan2(f.dz,f.dx)
export function block(f:Frame,x:number,v:number,length:number,depth:number,contact=.69){
  prop(rectangle(f,x,v,length,depth))
  groundContact(f.point(x,v),yaw(f),length,depth,contact)
}
export function localGroup(parent:Group,f:Frame){
  const g=new Group()
  g.position.set(f.x,0,f.z)
  g.rotation.y=-yaw(f)
  parent.add(g)
  return g
}
export function hands(f:Frame){
  const set=stand(f),put=dress(f)
  function man(x:number,n:number,u:number,v:number,id=3,activity:Activity='tend'){
    onDuty(f.point(x,n),f.point(u,v),id,activity)
  }
  function carry(points:P[],actors:number[],pace=1.104,loads:number[]=[]){
    errands(path(f,...points),actors,pace,loads)
  }
  return {man,set,put,carry}
}

export function line(b:Batch,c:number,a:V,d:V,r=.029,sag=.093,count=9){
  let start=a
  for(let i=1;i<=count;i++){
    const u=i/count
    const end:V=[a[0]+u*(d[0]-a[0]),a[1]+u*(d[1]-a[1])-4*sag*u*(1-u),a[2]+u*(d[2]-a[2])]
    rod(b,c,start,end,r,5)
    start=end
  }
}

// A stepped timber stack, with light between courses and
// the pale cut ends facing the quay. The longer pieces go beneath.
export function boards(w:YardWork,f:Frame,length:number,width:number,rows:number){
  const b=w.body.wood
  const rng=random(Math.abs(Math.round(f.x*237+f.z*71)))
  const n=Math.ceil(length/4.967)
  const unit=Math.max(.148,Math.min(.234,width/8))
  for(let j=0;j<rows;j++){
    const h=.172+j*(unit+.094)
    for(let i=0;i<=n;i++){
      const u=(i-n/2)*(length-1.144)/n
      b.box(j?oak:tar,f,u,h-(j?.051:.112),0,.193,j?.097:.244,width+.091)
    }
    const l=length-rng()*.383
    const x=(rng()-.5)*.417
    for(const s of sides){
      const offset=s*(width*.269)
      b.box(rng()<.41?light:pine,f,x,h+unit/2,offset,l,unit,width*.482)
      w.trim.wood.box(0xd0a26e,f,x+l*.5*s,h+unit/2,offset,.017,unit*.971,width*.462)
    }
  }
  block(f,0,0,length,width+.102)
}

export function truss(w:YardWork,f:Frame,u:number,width:number,h:number){
  const p=f.pos,b=w.body.wood
  b.box(pine,f,u,h-.082,0,.191,.164,width)
  for(const s of sides)beam(b,oak,p(u,.003,s*width*.435),p(u,h-.065,s*width*.286),.162,.184)
  b.box(oak,f,u,h*.324,0,.118,.123,width*.813)
}

export function benchTools(w:YardWork,f:Frame,kind:number){
  const {set,put,man}=hands(f)
  for(const s of sides)truss(w,f,1.298*s,1.26,.795)
  for(const d of sides)w.body.wood.box(pine,f,0,.851,d*.234,3.588,.107,.459)
  block(f,0,0,3.519,1.094)
  put('board',-.627,.905,0,-.071)
  put(kind%2?'axe':'saw',-.598,.951,.062,-.134)
  put(kind%3?'hawser':'bundle',.861,.909,-.033,.268,.852)
  set('pail',-2.116,.122,.711)
  man(-.239,-.796,-.281,.051,kind%2?3:4)
  if(kind%2)man(.232,1.071,.099,0,5,'watch')
}

export function mooring(w:YardWork,f:Frame,x:number,n:number){
  const b=w.body.wood
  for(const s of sides){
    const u=x+s*.527
    b.post(tar,f.point(u,n),-.064,.963,.205,.171,8)
    w.trim.iron.post(iron,f.point(u,n),.698,.773,.2,.187,8)
  }
  b.box(oak,f,x,.346,n+.149,1.883,.25,.188)
  block(f,x,n+.065,1.589,.562)
}
