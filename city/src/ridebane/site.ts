import type {P,Frame} from '../geometry'
import {along,clamp} from '../geometry'
import {axis,local,point,visit as sight} from '../palace/plan'

// Positive x points towards Hofteatret. d is measured from the front
// of the palace out to Frederiksholms Kanal, parallel to the riding ground.
// The 1860 parcel has both banks and the two ends of Marmorbroen.
export const centre=56.64
export const pt=(x:number,d:number)=>point(centre+x,-d)
export const cross=(x:number,d:number)=>axis(centre+x,-d)
export const line=(x:number,d:number,t:number,v:number)=>along(pt(x,d),pt(t,v))
export const lane=line(0,0,0,1)
export function position(p:P):P{
  const [u,n]=local(p)
  return [u-centre,-n]
}
export const route=(...pairs:P[])=>pairs.map(p=>pt(...p))
export function court(f:Frame,x0:number,x1:number,n0:number,n1:number){
  return [f.point(x0,n0),f.point(x0,n1),f.point(x1,n1),f.point(x1,n0)]
}
export function visit(name:string, at:P, toward:P, high:number, detail:string){
  return sight(name,[at[0]+centre,-at[1]],[toward[0]+centre,-toward[1]],high,detail)
}

export const bridge={mid:297.48,half:16.5,edge:7.55,kerb:4.229}
export const portal={centre:8.794,half:4.119,front:280.16,rear:273.691,gate:1.602,spring:4.156}
const {mid,half,kerb}=bridge
export const bed=(t:number)=>.023+1.064*clamp(1-((t-mid)/half)**2,0,1)
export const rim=(t:number)=>.119*clamp(half-Math.abs(t-mid),0,1)
export function fan(d:number){
  const u=clamp((Math.abs(d-mid)-10.621)/(half-10.621),0,1)
  return 3.24*u*u*u
}
export function deck(x:number,d:number){
  return bed(d)+rim(d)*clamp((Math.abs(x)-kerb)*8+.43,0,1)
}
