import {type P,along} from '../geometry'
import {pt,local} from '../frelsers/site'
import {range} from '../christianshavn/site'
import {type Wing} from '../courts'

// x follows the surveyed building line of Strandgade towards the dock.
// Offset zero lies opposite Sankt Annægade, where the port opens.
const axis=along(pt(-39.214,295.442),pt(33.49,296.9))
export const at=axis.point
export const line=(a:number,b:number,c:number,d:number)=>along(at(a,b),at(c,d))
export const outline=(...p:P[])=>p.map(a=>at(...a))
export const reach=(l:number,r:number,d:number,depth:number)=>
  range(...local(at(r,d)),...local(at(l,d)),depth)

export const gap=4.631,pair=24.51,deep=11.352
export const office=reach(-gap-pair,-gap,0,deep)
export const frontStore=reach(gap,gap+pair,0,deep)
export const gate:Wing={p:reach(-gap,gap,.18,1.121).p,gate:[gap,gap,3.54]}
export const sideStore=reach(gap+pair,72.7,0,deep)
export const gatekeeper=reach(-gap-pair-10.062,-gap-pair,.318,7.911)
export const houseWest=reach(-65.031,-39.203,.053,10.447)
export const sideWall=range(-94.397,322.031,-93.847,348.093,7.323)
export const pavilion=range(-93.763,362.884,-93.411,379.188,12.641)
export const watch=range(-48.503,414.612,-44.668,414.432,3.924)
// The water-end three bays still stand in 1840.
export const eigtved=range(16.327,311.825,13.787,404.611,16.096)
export const gateSpan=1.77,spring=2.714,rise=.763
export const depth=1.121

export const companyTrees=[
  [-39.71,409.774,1.076],[-34.826,414.151,1.118],[-50.913,412.92,.957],
  [-55.217,411.562,.77],[-74.031,366.945,1.341],[-78.28,375.45,.87],
  [-82.44,363.097,.849],[-79.74,340.187,.99],[-89.981,391.72,1.136]
].map(([x,n,scale])=>({at:pt(x,n),height:scale*.907,scale}))
