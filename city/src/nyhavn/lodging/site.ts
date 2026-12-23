import {along,clamp,type P,type V} from '../../geometry'
import {mass,row,slope,type Line} from '../fronts'
import {gardenHouses} from '../gardenside'

// A single ten-bay frontage. The household with the lodgings appears
// in the 1840 return for the western half. Distances d run into the site.
export const west:Line=[188.81,-45.27,188.861,-56.375]
export const east:Line=[206.72,-45.25,206.762,-56.376]
export const [front280]=row(280,[west,east],{280:{portal:{x:1.927,w:2.985,spring:3.116,rise:1.221}}})
export const {f:axis,w:width,depth}=slope(front280)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number):V=>axis.pos(x,y,-d)
export function local([u,v]:P):P{
  const x=u-axis.x,z=v-axis.z
  return [x*axis.dx+z*axis.dz,z*axis.dx-x*axis.dz]
}
export const rear=along(front280.p[3],front280.p[2])
export const entry={x:7.971,w:1.421,h:2.614,high:3.892}
export const room={left:.353,right:5.294,front:.421,back:10.688,wall:5.616,
  opening:3.644,span:1.431,door:9.893,doorWidth:1.158,ceil:10.461}
export const stair={left:5.551,right:8.861,mid:7.156,front:4.811,head:6.173,foot:9.141}
const house=gardenHouses[280],base=house.base??1.181
const level=(house.eave-.242-base)/house.floors
export const first=base+level,floor=first+level
export const rises=[0,first*.5,first,(first+floor)*.5,floor]
export const run=stair.foot-stair.head
export const count=[12,12,9,9]
export const station=(i:number,d:number)=>i%2?stair.foot-d:d-stair.head
export const elevation=(i:number,d:number)=>rises[i+1]-(rises[i+1]-rises[i])*clamp(station(i,d)/run,0,1)

// Cut out the ground lobby and its open door. Upper floors and the
// switchbacks share this footprint and are handled by the height tests.
export function lobby(){
  const [pier,[a,b,c,d]]=mass(front280)
  const l=entry.x-entry.w*.5,r=l+entry.w
  const back=room.back,edge=stair.foot-.816
  return [pier,[a,b,c,rear.point(r,0),point(r,back),point(stair.right,back),
    point(stair.right,edge),point(stair.left,edge),point(stair.left,back),point(l,back),
    rear.point(l,0),d]]
}
