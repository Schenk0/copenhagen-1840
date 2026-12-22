import {along,clamp,type P} from './geometry'

// The upper street and the morning water level are estimated. Keep the
// measured elevation of the low walkway relative to a nominal zero tide.
export const waterline=-1.24
export const strand=along([-16.37,9.31],[53.44,-24.98])
export const fishWalk={
  start:19.926,end:48.608,width:2.982,
  stair:2.223,run:1.689,steps:6,deck:waterline+.25
}
const {start,end,width,stair,run,deck}=fishWalk

export const landingPosts=Array.from({length:8},(_,i)=>start+2.01+(end-start-4.02)*i/7)

export function landing(p:P){
  const x=p[0]-strand.x,z=p[1]-strand.z
  const u=x*strand.dx+z*strand.dz
  const out=z*strand.dx-x*strand.dz
  if(u<start||u>end||out<-.59||out>width)return
  const steps=u<start+stair||u>end-stair
  return {u,out,height:out<0?0:steps?deck*clamp((out+.048)/run,0,1):deck}
}

const q=(u:number,d:number)=>strand.point(u,-d)
export const walkSides:P[][]=[
  [q(start,0),q(start,width)],[q(end,width),q(end,0)],[q(start,width),q(end,width)],
  [q(start+stair,0),q(end-stair,0)],
  [q(start+stair,0),q(start+stair,run)],[q(end-stair,run),q(end-stair,0)]
]
const a=start+stair*.5,b=end-stair*.5
export const fishPath:P[]=[q(a,-1.28),q(a,2.351),q(b,2.351),q(b,-1.28)]
export const fishOutline:P[]=[q(start,0),q(start,width),q(end,width),q(end,0)]
