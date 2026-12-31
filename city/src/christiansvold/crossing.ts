import {bridgeHead,position} from '../gates/site'
import {amager} from './site'

export const outer=bridgeHead('amagerOuter')

// A circular turn through the Bomhus yard, tangent to both timber decks.
// Keep the two straight frames tied to the same survey used for collision.
const [x,n]=position(amager,[outer.x,outer.z])
const sine=amager.dx*outer.dz-amager.dz*outer.dx
const cosine=amager.dx*outer.dx+amager.dz*outer.dz
const radius=32.4,angle=Math.atan2(sine,cosine)
const tangent=radius*Math.tan(angle/2)
const start=n-x*cosine/sine-tangent
const end=start+angle*radius
export const outerStart=end+x/sine-tangent
export const outerEnd=outerStart+outer.length

// d measures metres along the centre line from the outside of Amagerport.
// Positive u is on the mill side, as in the gate frame.
export function roadPoint(u:number,d:number){
  if(d<=start)return amager.point(u,d)
  if(d>=end)return outer.point(u,d-outerStart)
  const a=(d-start)/radius
  return amager.point(radius-(radius-u)*Math.cos(a),start+(radius-u)*Math.sin(a))
}
