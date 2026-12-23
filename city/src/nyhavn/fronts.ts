import {along,dist,type P} from '../geometry'
import {foundations,type Plan,type Wing} from '../courts'

export const north=along([562,-377],[901.76,-237.68])
export const quay=north.point
export const south=along(quay(409.37,-31),quay(1.75,-30.63))

export type Arch={x:number;w:number;spring:number;rise:number}
export type Front={
  lot:number
  p:Plan
  portal?:Arch
  side?:1|3
}

// A pair of independently measured lines, so the back of a corner house
// need not be parallel to either street. Read in canal order, west to east.
export type Line=[u:number,n:number,backU:number,backN:number]
export function row(start:number,lines:Line[],features:Record<number,Pick<Front,'portal'|'side'>>={}){
  return lines.slice(1).map(([v,h,u,k],i):Front=>{
    const lot=start+i
    const [a,b,x,y]=lines[i]
    const strip:Plan=[quay(v,h),quay(a,b),quay(x,y),quay(u,k)]
    const p:Plan=start<200?strip:[strip[1],strip[0],strip[3],strip[2]]
    return {lot,p,...features[lot]}
  })
}

export const address=(lot:number)=>(lot<200?'Sankt Annæ Øster:':'Øster:')+lot

export function streetWing({p,portal}:Front):Wing{
  if(!portal)return {p}
  const [a,b,c,d]=p
  return {p,gate:[portal.x,portal.x*dist(d,c)/dist(a,b),portal.w]}
}

export function mass(h:Front){
  return foundations(streetWing(h))
}

export function slope(f:Front){
  const [a,b,c,d]=f.p,face=along(a,b),w=dist(a,b)
  const measure=([x,z]:P)=>(z-face.z)*face.dx-(x-face.x)*face.dz
  const depth=(measure(c)+measure(d))/2
  return {f:face,w,p:f.p,depth}
}
