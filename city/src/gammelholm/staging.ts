import type {P} from '../geometry'
import {clamp} from '../geometry'
import {position} from '../gates/site'
import {line,box,signs} from './layout'

export const bridge=line(5.581,21.14,5.581,84)
export const length=67.936,middle=length/2,radius=2.331,gap=5.492
export const run=9.708,drop=4.704,count=28
export const rails=signs.flatMap(s=>signs.map(t=>
  box(bridge,middle+t*(gap+middle)/2,s*radius,middle-gap,.222)))
const [x,z]=bridge.point(middle,0)
const local=([a,b]:P)=>Math.abs(a-x)<12&&Math.abs(b-z)<36
const station=(u:number)=>run-Math.min(u,length-u)
const passage=(u:number)=>Math.abs(u-middle)<gap
export const deck=(u:number)=>drop*clamp(1-station(u)/run,0,1)

export function level(p:P,y=0){
  if(!local(p))return
  const [u,n]=position(bridge,p)
  if(u<0||u>length||Math.abs(n)>radius+.01)return
  return y<2&&passage(u)?0:deck(u)
}

export function flight(p:P){
  if(!local(p))return
  const [u,n]=position(bridge,p),d=station(u)
  if(Math.abs(n)>radius||d<-.815||d>run+.815)return
  const s=u<middle?-1:1
  return {station:d,dx:s*bridge.dx,dz:s*bridge.dz,top:drop,run,drop,count,first:0}
}

// Two routes cross in plan. A visitor on the upper walk meets the guard
// rails even where an unobstructed path passes beneath the lifting span.
export function limit(p:P,y:number,pad:number){
  if(!local(p))return
  const [u,n]=position(bridge,p)
  if(Math.abs(u-middle)>gap+1||Math.abs(n)>radius+.32)return
  if(y<2){
    if(passage(u))return bridge.point(clamp(u,middle-gap+pad,middle+gap-pad),n)
    return
  }
  return bridge.point(u,clamp(n,-radius+pad+.114,radius-pad-.114))
}
export function blocked(p:P,y:number){
  if(!local(p))return
  const [u,n]=position(bridge,p)
  if(u<0||u>length||Math.abs(n)>radius+.247)return
  if(y>deck(u)+.213)return false
  if(passage(u))return y>drop-.717
}
