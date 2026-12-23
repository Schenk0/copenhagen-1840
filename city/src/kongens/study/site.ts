import {along,dist,type P} from '../../geometry'
import {at} from '../site'

// The long side of Øster 268 fronts the square. In the 1785 plan the
// rooms east of the vestibule run to the left when viewed from the street.
const start=at(48.49,-112.26),end=at(82.65,-64.9)
export const school=along(start,end)
export const width=dist(start,end),middle=width/2
export const depth=17.461,skew=.1548
export const endAt=(d:number)=>width-skew*d
export const point=(x:number,d:number)=>school.point(x,-d)
export const pos=(x:number,y:number,d:number)=>school.pos(x,y,-d)
export const face=(x:number,d:number,u:number,t:number)=>along(point(x,d),point(u,t))
export function local([u,v]:P):P{
  const x=u-start[0],z=v-start[1]
  return [x*school.dx+z*school.dz,z*school.dx-x*school.dz]
}
export const floor=.202,ceiling=4.036
export const door={x:middle,y:floor,w:2.127,h:3.251}
export const entrance={left:24.184,right:35.181,opening:33.081}
export const salon={left:44.095,right:(d:number)=>endAt(d)-.631,door:47.924}
export const front=.742,back=8.927
export const passage={near:9.267,far:11.337,left:31.507,right:49.608}
export const pitch=3.925
export const light=(i:number)=>({x:middle+pitch*i,y:1.074,w:1.527,h:2.278})
export const instrument={x:light(6).x,d:1.055}
