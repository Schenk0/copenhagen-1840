import {along,frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'

// In Sterm’s Øster Kvarter the statue faces south, turned slightly
// towards the Royal Theatre. Use the centre as a common surveying pin.
export const middle:P=[435.87,-353.18]
export const square=frame(middle,Math.cos(.39005),Math.sin(.39005))
export const at=square.point
export const team=along(at(34.041,-12.173),at(37.13,-2.042))
export const horse=frame(middle,-Math.sin(.545),Math.cos(.545))
export const fence=rectangle(horse,-6.321,6.321,-4.254,4.254)

// Christensen describes paired walks across the enclosure in the
// direction of Østergade and Bredgade. Pass either side of the ironwork.
const bearing=3.5*Math.PI/20
export const walk=along(middle,at(Math.cos(bearing),Math.sin(bearing)))
const radius=32.241
export const reach=radius*Math.cos(Math.PI*.1)
export const offset=radius*Math.sin(Math.PI*.1)
export const openings=[1,5,9,19,21,25,29,39]
export const posts=Array.from({length:40},(_,i)=>{
  const t=i*Math.PI/20
  return at(radius*Math.cos(t),radius*Math.sin(t))
})
