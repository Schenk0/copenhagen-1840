import {box,turn} from '../faelled/site'
import {along,dist,type P} from '../geometry'
import {elevation,grade} from '../glacis/site'

const left:P=[-1040.5,-871.5],right:P=[-1031.5,-867.5]
export const face=along([-1036,-869.5],right)
export const half=dist(left,right)/2,depth=5.7
export const lodge=box(face,0,-depth/2,2*half,depth)
export const fence=along(face.point(-half,-1.87),face.point(-14.53,1.85))
export const fenceLength=dist(face.point(-half,-1.87),face.point(-14.53,1.85))
export const grounds=(p:P)=>grade+elevation(...p)

// Both doors open onto the same boarded floor. Offsetting the far one
// leaves a long, dry stretch of wall for the ladder rack.
export const shed=turn(face,half+4.15,0),deck=.068
export const entry=1.573,back=[-.58,1.494] as const
export const leaves=[turn(shed,-entry,.083,2.964),turn(shed,entry,.083,.814)]
export const gate=turn(face,14.438,-.119)
export const grille=turn(gate,-1.25,-.112,-1.716)
export const shore=along([-1021,-861],[-1283,-423])
export const willow=turn(shore,10.43,-1.418)

export const passage:P[]=[
  [-998.6,-869.8],[-1014.4,-869.6],[-1024.2,-870.2],[-1032.7326,-870.51],
  [-1027.8,-871.5],[-1013,-877],[-1009.2,-891]
]
export const underCover=shed.point(-.062,-.982)
export const atWater=face.point(13.864,-5.834)
export const through:P[]=[
  passage[3],face.point(5.877,2.715),shed.point(-.67,1.831),underCover,
  shed.point(.403,-2.613),shed.point(.455,-4.517),shed.point(1.33,-5.613),
  atWater,gate.point(.171,-2.206),gate.point(.159,1.693),face.point(14.913,3.892),passage[2]
]
export const keeper=face.point(1.347,.814)
export const lineHand=shed.point(-1.817,-2.875)
export const workingAngle=Math.atan2(shed.dz,-shed.dx)+.359
// This rotation brings the free end of the pier model just short of
// the lip of the bench. Carry on from that vertex in the moving hands.
export const hawser={x:-2.446,y:.984,n:-2.173,turn:2.71,scale:.59}
