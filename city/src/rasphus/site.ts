import {along,dist,type Frame,type P} from '../geometry'
import {pt as church} from '../frelsers/site'

// Follow Dronningensgade from the square to Sankt Annægade. The small
// skew from the church axis is visible over the full length of this plot.
const corner=church(-163.35,40.22),rear=church(-46.79,41.23)
export const prison=along(corner,rear)
export const width=dist(corner,rear),depth=59.171
export const pt=prison.point
export const path=(...p:P[])=>p.map(a=>pt(...a))
export const face=(x:number,n:number,u:number,v:number)=>along(pt(x,n),pt(u,v))
export const square=face(0,0,0,1)
export const canal=face(0,depth,1,depth)
export const south=face(width,0,0,0)
export const annagade=face(width,depth,width,0)
export const churchSide=11.522,chapel=29.584

// Widths measured from the plan in Københavns Museum, KBM3984 fig. 5.
// A single central range separates the two prison yards.
export const house={
  crossing:[40.718,56.416],west:[20.318,28.187],east:[70.878,95.813],
  south:[26.793,68.488],garden:105.07,front:20.078,
} as const

export const rect=(g:Frame,l:number,r:number,b:number,t:number)=>[g.point(l,b),g.point(r,b),g.point(r,t),g.point(l,t)]
export const prisonPlan=[
  rect(prison,0,churchSide,0,depth),
  rect(prison,-1.082,churchSide+1.182,chapel-6.426,chapel+6.426),
  rect(prison,churchSide,house.front,0,7.573),
  rect(prison,churchSide,house.west[0],52.231,depth),
  rect(prison,house.front,house.south[0],0,.641),
  rect(prison,house.west[0],house.west[1],depth-.658,depth),
  rect(prison,house.west[1],house.crossing[1],depth-9.574,depth),
  rect(prison,house.south[0],house.crossing[1],0,8.489),
  rect(prison,...house.crossing,0,depth),
  rect(prison,house.crossing[1],house.east[0],depth-.586,depth),
  rect(prison,house.crossing[1],house.south[1],0,.687),
  rect(prison,...house.east,depth-10.556,depth),
  rect(prison,house.east[1],house.garden,depth-.617,depth),
  rect(prison,house.south[1],width,0,10.691),
  rect(prison,house.garden,width,0,depth),
  rect(prison,20.78,33.261,21.726,36.236),
]

// Two rows beside the infirmary on the 1814 survey. Two much smaller
// self-seeded trees are an interpretation of the abandoned front rooms.
export const rasphusTrees=[
  ...Array.from({length:14},(_,i)=>({
    at:pt(71.892+3.717*(i%7),i<7?14.881:19.157),
    scale:.51+.05*Math.sin(i*3.43),
    height:.947+.124*Math.sin(i*1.531),
  })),
  {at:pt(5.842,43.317),scale:.667,height:.882},
  {at:pt(4.361,10.132),scale:.434,height:.711},
]
