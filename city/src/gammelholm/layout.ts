import {along,dist,type Frame,type P} from '../geometry'
import {cooper} from '../holmen/yard/grounds'
import {rectangle} from '../holmen/yard/plan'

export const yard=cooper.f
export const pt=yard.point
export const route=(...p:P[])=>p.map(a=>pt(...a))
export const line=(u:number,v:number,x:number,n:number)=>along(pt(u,v),pt(x,n))
export const signs=[-1,1]
export function box(f:Frame,x:number,n:number,w:number,d:number){
  return rectangle(f,x-w/2,x+w/2,n-d/2,n+d/2)
}

export function pile(f:Frame,x:number,n:number,l:number,d:number,h:number,logs=false){
  return {f,x,n,l,d,h,logs,bounds:box(f,x,n,l,d)}
}
export type Pile=ReturnType<typeof pile>
export const stocks=[
  pile(yard,-9.41,23.76,16.09,3.719,2.378),
  pile(yard,-11.33,30.77,12.226,3.764,3.527),
  pile(yard,-8.818,36.131,17.177,3.729,2.685,true),
  pile(yard,-13.07,42.167,9.188,3.641,2.413),
  pile(yard,-10.711,64.265,14.861,3.914,3.105,true),
  pile(yard,-9.963,70.416,16.219,3.382,2.143),
  pile(yard,-10.962,78.165,14.531,4.047,2.764),
  pile(yard,18.42,30.111,13.787,4.013,2.946),
  pile(yard,16.946,38.017,10.698,3.916,2.725),
  pile(yard,17.47,44.806,11.771,3.438,2.188,true),
  pile(yard,18.143,65.527,11.272,3.625,3.128),
  pile(yard,16.611,73.934,11.239,4.768,1.899,true),
  pile(yard,15.491,83.781,9.953,3.826,1.667),
]
export const hoist=line(12.831,55.161,12.831,63)
export const battens=[
  pile(yard,4.795,108.81,10.771,2.633,1.036),
  pile(yard,4.07,114.33,10.672,3.052,1.784,true),
  pile(yard,5.737,120.618,13.804,2.786,2.251),
]
export const scenery=line(-14.864,91.838,-14.864,112.12)
export const sets=[[-2.473,0,6.226],[5.763,-.774,6.816],[15.412,.524,6.277]]
export const rail=line(-.984,129.432,20.313,129.432)
export const flax=line(45.073,86.832,62.166,18.782)
export const lineLength=72.121
export const skids=[1.93,11.131,24.302,38.864,52.336,63.261,70.149]
export const ropeStock=[
  pile(flax,24.533,7.049,14.769,2.821,1.926),
  pile(flax,57.641,7.213,12.317,3.238,2.127,true),
]
export const dockside=line(47.216,-59.106,80.66,-50.544)
export const dockTimber=pile(dockside,24.51,7.157,7.83,2.621,1.654,true)
export const canvas=line(60.143,-15.211,71.331,-10.631)
export const awning=line(3.21,-18.821,24.521,-18.821)
export const width=24.893,span=4.047
export const barrels=[2.822,10.452,19.281]
export const cooperStock=[
  pile(yard,15.828,5.453,6.337,2.381,1.674),
  pile(yard,26.266,8.729,7.911,2.817,1.875),
  pile(yard,-4.393,-14.423,6.318,2.413,1.302),
  pile(yard,16.237,-34.263,9.332,2.726,1.617),
]

// The iron enclosure sits in the corner opposite the west end of the
// cooperage. Keep gates on both the smiths’ and warehouse sides.
const corners=route([-44.629,-29.761],[-24.5,-39.15],[-9.77,-37.587],[-10.725,-15.796])
export const hurdles=[
  [corners[0],corners[1]],[corners[1],corners[2]],
  [corners[2],pt(-10.068,-30.46)],[pt(-10.374,-23.539),corners[3]],
  [corners[3],pt(-28.102,-22.927)],[pt(-35.887,-26.134),corners[0]],
].map(([a,b])=>({f:along(a,b),w:dist(a,b)}))
export const anvil=line(-25.693,-30.89,-15,-30.89)
export const irons=line(-15.531,-20.524,-15.531,-38.837)
export const anchors=[2.066,6.366,14.211]
export const bars=line(-37.642,-30.643,-26.875,-35.173)

export const shed=line(159.71,10.231,153.437,56.573)
export const bay=5.318,half=7.319
export const boatStock=[
  pile(shed,7.347,5.327,11.542,2.613,2.274),
  pile(shed,22.623,5.331,12.517,2.962,2.711),
  pile(shed,5.782,-5.514,7.311,2.219,1.384),
  pile(shed,24.387,-5.715,9.188,1.913,1.097,true),
  pile(shed,19.42,-14.31,16.823,3.749,1.633,true),
  pile(shed,19.82,-19.77,17.901,3.589,2.273),
]
export const boats=[
  {f:shed,x:16.241,n:-.474,l:15.736,b:4.096,framed:true},
  {f:shed,x:43.168,n:3.774,l:12.81,b:3.458,framed:false},
  {f:shed,x:-8.939,n:-3.945,l:9.667,b:3.101,framed:false},
  {f:dockside,x:11.418,n:5.09,l:10.648,b:3.522,framed:false}
]
