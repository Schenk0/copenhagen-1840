import {former,replanned} from '../hauser/site'
import {numberedHouses} from '../properties'
import layout from '../../data/yards.json'
import {foundations,type Plan} from '../courts'
import {plot as churchyard} from '../reformert/site'
import {along,dist,inside,type P} from '../geometry'
import type {Entry} from '../entrances'

// Use the same stable street number as the façade generator. A property
// may have several front houses, and not every one of them has a passage.
export const gateways=new Map(layout.gates.filter(([id])=>!former.includes(numberedHouses[id][0])).map(([id,x,rear,half])=>[id,{x,rear,half}]))
type Range=[corners:Plan,kind:number]
// Do not renumber the remaining rear houses or their gardens when a
// former block is opened up. The original index determines the finishes.
function retained(items:Range[]){
  return items.flatMap(([p,k],i)=>p.some(q=>inside(q,replanned))?[]:[[p,k,i] as const])
}
export const ranges=retained(layout.ranges as Range[])
export const gardens=retained(layout.gardens as Range[])
export const stores=retained(layout.lots as Range[])
export const fruitTrees=Array.from((layout.trees as [P,number][]).entries())
  .filter(([, [point]])=>!inside(point,churchyard)&&!inside(point,replanned))
export const courts=Array.from((layout.courts as [[P,P],number][]).entries())
  .filter(([, [[point]]])=>!inside(point,churchyard)&&!inside(point,replanned))

export function frontage(seed:number,p:P[]){
  const g=gateways.get(seed)
  return g ? foundations({p:p as Plan,gate:[g.x,g.rear,g.half*2]}) : [p]
}

export function throughHouse(seed:number,entry:Entry|undefined):Entry|undefined{
  const g=gateways.get(seed)
  if(!g||!entry)return entry
  const {x,half}=g
  const rise=Math.min(half*.56,entry.top-2.36)
  return {...entry,x,half,rise,width:half+.161,bottom:.009,steps:0,depth:.315,gate:true,single:false,passage:true}
}

export function yardPassage(seed:number,p:P[]){
  const g=gateways.get(seed)
  if(!g)return
  const f=along(p[0],p[1]),r=along(p[3],p[2])
  const distance=dist(f.point(g.x,0),r.point(g.rear,0))
  const path=[f.point(g.x,2.1),f.point(g.x,-distance-3.2)]
  const ring=[f.point(g.x-g.half,.24),f.point(g.x+g.half,.24),
    r.point(g.rear+g.half,-.24),r.point(g.rear-g.half,-.24)]
  return {ring,path}
}
