import {along,clamp,type P} from '../../geometry'
import {at} from '../garden/plan'
import {axis,court,front,recess} from './site'

// Face the principal wing from Kongens Nytorv. x increases northwards
// from the centre of the balcony, d runs from the balcony to the court.
export const hall=along(at(recess,axis),at(recess,axis-1))
export const depth=court-recess
export const point=(x:number,d:number)=>hall.point(x,-d)
export const pos=(x:number,y:number,d:number)=>hall.pos(x,y,-d)
export const face=(x:number,d:number,u:number,t:number)=>along(point(x,d),point(u,t))
export function local([u,v]:P):P{
  const x=u-hall.x,z=v-hall.z
  return [x*hall.dx+z*hall.dz,z*hall.dx-x*hall.dz]
}

export const floor=5.644,ceiling=13.586,lip=1.383
export const room={left:-8.841,right:8.622,front:.536,back:depth-.551,door:1.829}
export const arch=front.gate[2]/2
export const corridor={head:9.493,near:9.927,far:12.011,start:2.182,end:3.913,top:1.171,count:6}
export const stair={left:8.964,right:15.261,front:3.162,turn:5.483,foot:corridor.head,
  lower:10.941,upper:13.217,entry:10.814,door:1.714,count:14}
export const half=(floor+corridor.top)*.5
export const run=stair.foot-stair.turn
export const progress=(d:number)=>clamp((stair.foot-d)/run,0,1)
export const rise=(d:number)=>corridor.top+(half-corridor.top)*progress(d)
export const landing=(d:number)=>floor-(floor-half)*progress(d)
