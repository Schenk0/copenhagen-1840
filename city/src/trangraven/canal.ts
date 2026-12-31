import {look} from '../gates/site'
import {along,dist,type P} from '../geometry'
import {moored,workboat} from '../krudtloeb/passage'

// The two sills are perpendicular to the quays, with the sweeps clear
// of the launch doors. The guide and the route planner use the same
// waiting places, safely on land even when the crew is on the other side.
const wharf:P=[1238.12,-95.88],yard:P=[1253.125,-125.467]
export const channel=along(wharf,yard),width=dist(wharf,yard)
export const tender=workboat(channel,width,11.31)
export const south=channel.point(-3.328,-.114),north=channel.point(width+3.328,-.114)
export const tread=.273,planks=6,jettyWidth=3.713

export function onLanding([x,z]:P){
  const {dx,dz}=channel
  const u=(x-wharf[0])*dx+(z-wharf[1])*dz
  const n=(x-wharf[0])*dz-(z-wharf[1])*dx
  return Math.abs(n)<jettyWidth/2&&Math.min(Math.abs(u),Math.abs(u-width))<tread*planks
}

// The map can be opened in motion. Finish the current passage before
// planning the street part, even if the player asks to go back.
export function disembark(p:P){
  if(tender.level(p)===undefined)return
  const toNorth=tender.way?tender.way>0:tender.distance>width*.5
  return toNorth?north:south
}

// On the guided walk, turn towards the harbour mouth between landings.
export function ferryHeading(){
  const u=(tender.distance-moored)/(width-2*moored)
  const way=tender.way
  return Math.atan2(way*channel.dx,-way*channel.dz)-way*1.188*Math.sin(Math.PI*u)
}

export function ferryLeg(a:P,b:P){
  return dist(a,south)<.01&&dist(b,north)<.01||dist(a,north)<.01&&dist(b,south)<.01
}
export const wharves=[
  look('Ved Trangraven',south,north,2.638,
    'Walk onto the middle of the boat. Wait while the crew rows across and walk off the far end. The crew returns when you approach either landing. This crossing is imagined. In 1840 the only bridge to Christiansholm led east to the Arsenal.'),
  look('Fra Christiansholm',north,south,2.348,
    'Walk to the middle of the deck for the passage back to the Greenland warehouse. The rowing boat is an interpretation. The bridge to the warehouse side came later.')
]
