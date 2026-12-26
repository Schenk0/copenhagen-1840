import {type P,along,dist} from '../geometry'
import type {Wing} from '../courts'

// Survey axes follow the two edges of Tøjhushavn, in metres. Positive v
// runs along Lange Tøjhus towards the outer harbour and u points to Børsen.
export const quay=along([117,308],[182,261])
export const pt=(u:number,v:number)=>quay.point(u,-v)
export const route=(...p:P[])=>p.map(a=>pt(...a))
export const line=(u:number,v:number,x:number,z:number)=>along(pt(u,v),pt(x,z))
export const signs=[-1,1]
export function strip(x:number,v:number,u:number,n:number,depth:number,gap?:number):Wing{
  const face=line(x,v,u,n)
  const l=Math.hypot(u-x,n-v)
  return {p:[pt(x,v),pt(u,n),face.point(l,-depth),face.point(0,-depth)],gate:gap?[l/2,l/2,gap]:undefined}
}
export const sidesOf=({p}:Wing)=>p.map((a,i)=>{
  const b=p[(i+1)%p.length]
  return {f:along(a,b),length:dist(a,b)}
})
export const width=(h:Wing)=>dist(h.p[0],h.p[1])
export const front=(h:Wing)=>along(h.p[0],h.p[1])
