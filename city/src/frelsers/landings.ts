import {clamp,type P} from '../geometry'
import {bells,core,face,floor,gallery,half,low,stoneTop,tower,wall} from './site'

export const shaft=face(tower,0,tower+1,0)
export const halfRoom=core-wall, transept=half-wall, upper=core-.868
export const octagon=3.884, drumInside=octagon-.31
export const vestibule=2.197, passage=4.285, landing=2.388, loft=16.56
export const stairDoor={x:-1.921,r:.744}
export const clockFloor=(bells+low)*.5
export const watchFloor=stoneTop+1.695
export const ledge=2.486
export const timberTop=43.621
export const quarter=7.512
export const machine:Box=[-1.621,1.621,1.61,3.376]
export const berths:Box=[-2.081,2.081,2.132,3.073]
export const dais:Box=[-3.568,-2.564,-.428,.64]
export const stand=.603
export const bellframe:Box=[-2.742,2.742,.486,3.184]

export type Box=[left:number,right:number,south:number,north:number]
export function insideBox(u:number,n:number,[l,r,a,b]:Box,d=0){
  return u>l-d&&u<r+d&&n>a-d&&n<b+d
}

export const stoneRun={
  lower:vestibule,upper:passage,steps:9,
  slope:(n:number)=>floor+(landing-floor)*clamp((-n-vestibule)/(passage-vestibule),0,1),
}

// The first five timber flights are in the south wing. The arch in
// its east landing leads back into the much larger square bell tower.
const outer:P=[-6.994,-5.771],inner:P=[-5.597,-4.365]
const a:P=[-2.954,-1.828],b:P=[-1.703,-.577],c:P=[-.455,.672]
const stages:[top:number,count:number,slot:P][]=[
  [5.211,14,outer],[8.064,14,inner],[10.922,14,outer],[13.74,14,inner],[loft,14,outer],
  [20.286,16,a],[low,16,b],[(low+clockFloor)/2,13,a],[clockFloor,13,b],
  [(clockFloor+bells)/2,13,a],[bells,13,b],[39.588,17,a],[timberTop,18,b],
  [watchFloor,13,c],[49.347,12,b],[52.131,12,c],[gallery,13,b],
]
export const runs=stages.map(([top,count,[south,north]],index)=>{
  const low=index?stages[index-1][0]:landing
  const forward=index%2===0
  const [left,right]=index<5?[-1.126,2.043]:index<13?[-2.103,2.047]:index<16?[-1.509,1.489]:[-1.509,1.243]
  const x=forward?left:right,end=forward?right:left
  const rise=(top-low)/count,tread=(end-x)/count
  return {index,low,top,count,left,right,x,end,south,north,mid:(south+north)*.5,rise,tread}
})
export type Run=typeof runs[number]
export function slope(r:Run,u:number){
  return r.low+clamp((u-r.x)/(r.end-r.x),0,1)*(r.top-r.low)
}

export type Deck={
  y:number
  box:Box
  well?:Box
  apothem?:number
  equipment?:Box[]
}
function turn(r:Run,end:number,south:number,north:number):Deck{
  return {y:r.top,box:[Math.min(end,r.end),Math.max(end,r.end),south,north]}
}
function room(y:number,r:number,first:Run,last:Run,equipment?:Box[]):Deck{
  return {y,box:[-r,r,-r,r],well:[first.left,first.right,first.south,last.north],equipment}
}
const stair=(r:Run):Box=>[r.left,r.right,r.south,r.north]
const bottom:Deck={y:landing,box:[-halfRoom,runs[0].x,-transept,-passage]}
// Keep the rectangular well clear of the octagonal floor's clipped corners.
const collar=drumInside+.086
const upperRoom=(r:number):Box=>[-r,r,-r,r]
export const decks:Deck[]=[
  bottom,
  ...runs.slice(0,5).map(r=>{
    const d=turn(r,r.tread>0?halfRoom:-halfRoom,-transept,-passage)
    if(r.index===1)d.equipment=[[-3.134,-1.479,-passage-.188,-passage]]
    return d
  }),
  {y:loft,box:upperRoom(halfRoom),equipment:[stair(runs[5])]},
  turn(runs[5],-upper,-upper,.844),
  room(low,upper,runs[5],runs[6]),
  turn(runs[7],-upper,-upper,.128),
  room(clockFloor,upper,runs[7],runs[8],[machine]),
  turn(runs[9],-upper,-upper,.128),
  room(bells,upper,runs[9],runs[10],[bellframe]),
  turn(runs[11],-upper,-upper,.052),
  {...room(timberTop,collar,runs[11],runs[12],[stair(runs[13]),berths,dais]),apothem:collar},
  {...room(watchFloor,drumInside,runs[13],runs[13],[stair(runs[14])]),apothem:drumInside},
  turn(runs[14],2.713,-1.809,.936),
  turn(runs[15],-2.713,-1.809,.936),
  {...room(gallery,ledge,runs[16],runs[16]),apothem:ledge},
]
