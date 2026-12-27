import {line,turn} from '../faelled/site'
import {frame,type P} from '../geometry'

// Between Klædeboe 131–135, 85–89 and Rosenborg 202–206. Look up
// from Købmagergade into the space between the four pedestrian circuits.
const a=-.329
export const wagon=frame([-317.623,-529.137],Math.cos(a),Math.sin(a))
export const at=wagon.point
export const turf=turn(wagon,-9.799,-4.373,.441)
export const north=turn(wagon,-3.282,8.812,-1.152)
export const east=turn(wagon,12.479,2.446,2.671)
export const measure=turn(wagon,-1.898,-1.213)

export const overview=at(6.12,-9.23),bridle=at(3.922,-2.833),
  close=at(-.64,-3.96),bargain=turf.point(-1.263,-4.997)
export const through:P[]=[
  [-287,-480],[-290.6,-493],[-292,-501],[-303,-507],overview,bridle,
  close,at(-4.42,-4.998),bargain,at(-15.502,-9.247),[-339,-500.32],[-346,-498.66],[-358.6,-499.2]
]

// Traces in the paving through Frederiksborggade and a second fan
// turning across the square to the carts. No additional coach traffic.
export const kultorvTracks:P[][]=[
  [[-386,-591],[-364,-575],[-348,-561],[-334,-544],at(1.43,-3.5),at(3.665,-14.5),[-292,-501],[-287,-480]],
  [[-364,-575],[-348,-562],[-334,-553],north.point(-1.541,0),north.point(4.217,0),at(-1.03,-5.687),[-330,-513],[-339,-500.32],[-358.6,-499.2]],
  [[-349,-559],[-337,-536],at(-12.15,1.642),...line(wagon,[-5,0],[0,0],[4.735,0],[12.455,2.362])],
  [[-348,-555],at(-19.33,13.418),at(-15.881,-2.755),turf.point(-1.584,0),turf.point(4.568,0)]
]
