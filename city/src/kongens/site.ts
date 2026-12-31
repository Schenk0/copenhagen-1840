import {along,clamp,frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'

// In Sterm’s Øster Kvarter the statue faces south, turned slightly
// towards the Royal Theatre. Use the centre as a common surveying pin.
export const middle:P=[435.87,-353.18]
export const square=frame(middle,Math.cos(.39005),Math.sin(.39005))
export const at=square.point
export const team=along(at(34.041,-12.173),at(37.13,-2.042))
export const horse=frame(middle,-Math.sin(.545),Math.cos(.545))
export const fence=rectangle(horse,-6.321,6.321,-4.254,4.254)

// The old stone posts sit a few paces outside the high grille. The 1838
// description and 1839 plan give four sides. The broad oval came later.
export const chains=rectangle(horse,-8.26,8.26,-6.65,6.65)
export const box=horse.point(2.22,5.46)

// A low remnant of the higher ground around Hesten. The height is an
// estimate. Keep the enclosure level and taper away before the carts.
export const crown=.64
export const foot=26
// The bank runs out into the work sites in tongues of different lengths.
// Measure the angle in square coordinates to share it with the dust mask.
export function bankEdge(a:number){
  return 20.1+2.64*Math.sin(3*a+.25)+1.6*Math.cos(5*a)+1.21*Math.sin(2*a+.78)
}
export function grade([x,z]:P){
  const u=x-middle[0],v=z-middle[1],d=u*u+v*v
  if(d>=foot*foot)return 0
  if(d<=121)return crown
  const angle=Math.atan2(u*square.dz-v*square.dx,u*square.dx+v*square.dz)
  const t=clamp((Math.sqrt(d)-11)/(bankEdge(angle)-11),0,1)
  const bank=.109*Math.sin(.64*v+.21*u)+.057*Math.sin(.84*u-.39*v)
  return Math.max(0,(1-t)*(crown*(1-t)*(1+2*t)+4*t*bank))
}

// Keep the crossing from Østergade to Bredgade clear of the chain corners.
const bearing=3.5*Math.PI/20
export const walk=along(middle,at(Math.cos(bearing),Math.sin(bearing)))
export const offset=12.8
