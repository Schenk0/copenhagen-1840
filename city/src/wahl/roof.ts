import type {Front} from '../designs'
import {lights,windowWidth} from '../facade'
import type {Batch} from '../geometry'
import {course} from '../moulding'

// Two pairs of bowed dormers flank the bookshop's four-bay gable.
// Keep the existing third-storey lights as the actual glazed openings.
export function wingLights({address,gable,base,h,floors,bw,bays}:Front){
  if(!gable||address?.lot!==118)return
  const pitch=(h-base)/floors
  const {y,head}=lights(base,pitch,2,floors)
  const eave=lights(base,pitch,1,floors).head+.518
  const centres=[.5,1.5,bays-1.5,bays-.5].map(bay=>bay*bw)
  return {eave,centres,sill:y,head,spring:head+.178,radius:bw*.479,outset:.132}
}

export function bookshopRoof(front:Front,{roof,wood}:{roof:Batch;wood:Batch}){
  const wings=wingLights(front)
  if(!wings)return
  const {face,bw,w,tile,sash,h}=front
  const {eave,sill,centres,spring,head,radius,outset}=wings
  const half=windowWidth(bw)
  const p=face.pos
  const tin=0x6a6960
  for(const a of [0,w-2*bw]){
    const b=a+2*bw
    // Narrow band of fired tiles above the lower cornice. Turn the
    // weathering up behind the sills and close each exposed end.
    const at=(u:number)=>p(u,eave+.082,.623)
    const lip=(u:number)=>p(u,sill-.067,.107)
    roof.quad(tile,at(a),lip(a),lip(b),at(b),2*bw/2.18,Math.hypot(sill-eave-.149,.516)/2.07)
    course(wood,tin,face,a,b,sill,[[-.114,.176],[-.096,.195],[-.027,.192],[-.013,-.092]])
    for(const u of [a,b])wood.tri(tin,p(u,eave+.082,.081),at(u),lip(u))
    for(const u of [a,a+bw,b]){
      const x=u===a?u+.091:u===b?u-.091:u
      const width=u===x?bw-2*half-.152:.181
      wood.box(tin,face,x,(sill+h)*.5,.072,width,h-sill,.191)
      course(wood,0x928879,face,x-width*.5,x+width*.5,h,[[-.559,.156],[-.373,.188],[0,.02]])
    }
  }
  for(const x of centres){
    // The arch is fitted independently in gesims.ts. With a bay width
    // of 1.59 m the two hoods just clear each other.
    const edge=(i:number,n:number)=>{
      const t=i*.25-1
      return p(x+t*radius,spring+.194*(1-t*t),n)
    }
    for(let i=0;i<8;i++){
      const u=x+(i*.25-1)*radius
      wood.quad(tin,p(u,head,.059),edge(i,.059),edge(i+1,.059),p(u+radius*.25,head,.059))
      wood.quad(0x655f58,edge(i,.049),p(u,h+.024,0),p(u+radius*.25,h+.024,0),edge(i+1,.049))
    }
    for(const s of [-1,1]){
      const u=x+s*(half+.059)
      wood.box(sash,face,u,(sill+head)*.5,.064,.125,head-sill,.228)
      wood.box(0xc0ad8e,face,u+s*.051,(sill+head)*.5,.174,.029,head-sill,.047)
    }
  }
}
