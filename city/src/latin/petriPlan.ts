import {chapelPaths,chapelWalls,kapelCamera} from './kapelPlan'
import {extraPaths,yardBounds} from './petriYardPlan'
import {kapelLevel} from './kapelSite'
import type {Site} from '../district'
import {clamp,type P} from '../geometry'
import {
  crossing,eastLine,endDoor,inside,local,north,organ,outer,passage,pews,pocket,pt,ribs,
  sill,south,stairs,towerRoom,transepts,westEnd,westRoom,
} from './petriSite'
import {tau} from './site'

function box(a:number,b:number,n:number,d:number):P[]{
  return [pt(a,n),pt(a,d),pt(b,d),pt(b,n)]
}
function circle(x:number,n:number,r:number):P[]{
  return Array.from({length:12},(_,i)=>pt(x+r*Math.cos(i*tau/12),n+r*Math.sin(i*tau/12)))
}
const seats=pews.map(({x,n,w,depth,toward})=>{
  const u=(toward==='east'?depth:w)*.5,v=(toward==='east'?w:depth)*.5
  return {x,n,u,v}
})
const sides=[-1,1]
const footprint:P[][]=[
  ...chapelWalls,...yardBounds,
  box(-outer,-inside,south,-pocket),box(-outer,-inside,pocket,north),
  box(inside,outer,south,north),
  ...sides.flatMap(s=>[
    box(endDoor*s,outer*s,south,south+.938),
    box(1.314*s,inside*s,south,-12.779),circle(1.68*s,-12.572,.189),
    box(-inside,-8.664,1.315*s,4.863*s),
    box(endDoor*s,(endDoor+.773)*s,south-2.033,south),
    box(westRoom,organ,towerRoom*s,pocket*s),
    box(-17.456,-12.297,2.489*s,towerRoom*s),
    box(organ,-inside,passage*s,pocket*s),
    ...[transepts[0],transepts[3],transepts[4]].map(n=>box(outer*s,(outer+1.109)*s,n-.468,n+.468)),
  ]),
  box(-outer,outer,north-.946,north),
  ...ribs.flatMap(x=>[box(x-.453,x+.453,south-1.026,south),box(x-.453,x+.453,north,north+1.014)]),
  ...ribs.flatMap(x=>transepts.map(n=>box(x-.568,x+.568,n-.574,n+.574))),
  ...eastLine.slice(1,-1).map(([x,n])=>circle(x,n,.915)),
  [...eastLine.map(([x,n])=>pt(x,n)),pt(8.522,-crossing),pt(8.522,crossing)],
  ...stairs.map(([x,n])=>circle(x,n,1.193)),
  box(9.739,14.438,4.59,8.925),box(14.634,19.465,-10.341,-4.59),
  circle(-11.28,6.844,1.694),
  box(westEnd,westRoom,-pocket,pocket),circle(-17.161,-pocket,1.336),
  ...seats.map(({x,n,u,v})=>box(x-u,x+u,n-v,n+v)),
  circle(-15.437,.072,.647),
]

export const petriSite:Site={
  name:'Sankt Petri Kirke',x:pt(0,0)[0],z:pt(0,0)[1],omit:['Nørre:34','Nørre:148'],footprints:footprint,
}
export function petriLevel(p:P){
  const [x,n]=local(p),a=Math.abs(x)
  if(a<1.416&&n<south&&n>south-2.862)return sill*clamp((n-south+2.826)/.694,0,1)
  if(a<outer&&n>=south&&n<north)return sill
  if(x>westEnd&&x< -inside&&Math.abs(n)<pocket)return sill
  return kapelLevel(x,n)
}
export function petriCamera(p:P,y:number){
  const [x,n]=local(p)
  if(x<westEnd||x>outer||n<south-2.073||n>north)return kapelCamera(x,n,y)
  if(y>3.173&&(n< -12.032||x< -7.129&&Math.abs(n)<4.892||x>3.279&&n< -5.953&&n> -9.783))return true
  if(y>2.287&&n<south+.901&&Math.abs(x)<endDoor+.136)return true
  if(y>2.562&&x>organ&&x< -inside&&Math.abs(n)<passage+.128)return true
  if(y>1.449&&seats.some(q=>Math.abs(x-q.x)<q.u+.371&&Math.abs(n-q.n)<q.v+.371))return false
}

const route=(...p:P[])=>p.map(([x,n])=>pt(x,n))
export const petriPaths=[
  ...chapelPaths,...extraPaths,
  route([0,-29.67],[0,-17.993],[0,-13.108],[.332,-6.02],[.332,0],[.332,23.427]),
  route([-13.801,0],[-8.932,0],[0,0],[8.014,0]),
  route([30.048,20.053],[23.861,20.053],[24.511,5.226],[24.532,-9.811],[18.855,-14.262],[7.571,-19.39],[0,-19.763]),
  route([-73.451,17.921],[-57.481,17.921],[-29.647,3.717],[-22.711,-10.351],[-13.231,-18.231],[0,-20.465]),
]
