import {type P} from '../geometry'
import {foundations,type Wing} from '../courts'
import type {Frame} from '../geometry'
import {hall,aisle,start,end,length,half,pillars,rows,gates,endDoors,wagons} from './floor'
import {pt,strip,signs} from './site'

const rectangle=(f:Frame,x:number,n:number,w:number,d:number)=>[f.point(x-w/2,n-d/2),f.point(x+w/2,n-d/2),f.point(x+w/2,n+d/2),f.point(x-w/2,n+d/2)]
export function yard(name:string,u:number,v:number,omit:number[],buildings:Wing[],extra:P[][]=[]){
  const [x,z]=pt(u,v)
  return {name,x,z,omit:omit.map(n=>'Strand:'+n),footprints:[...buildings.flatMap(foundations),...extra]}
}
const sides=(left:number,right:number,centres:number[],r:number)=>{
  const edges=[left,...centres.flatMap(x=>[x-r,x+r]),right]
  return edges.flatMap((x,i)=>i%2?[[edges[i-1],x]]:[])
}
export const turrets=[-16.644,108.327]
export const plan=[
  ...sides(0,length,gates.map(i=>rows[i]),1.684).flatMap(([a,b])=>
    signs.map(s=>rectangle(hall,(a+b)*.5,s*(half+aisle)*.5,b-a,half-aisle))),
  ...sides(-aisle,aisle,endDoors,1.598).flatMap(([a,b])=>[start/2,(end+length)/2].map(x=>
    rectangle(hall,x,(a+b)/2,start,b-a))),
  ...turrets.map(v=>rectangle(hall,38.497+v,13.674,6.419,4.611)),
  ...pillars.map(x=>rectangle(hall,x,0,1.266,1.266)),
  ...wagons.map(({u,n})=>rectangle(hall,u,n,1.844,3.354)),
]

// The 1806 lots have a single long undivided waterfront here. The
// toe of each projecting stair tower is visible in the 1860 survey.
export const library=strip(-19.867,-38.468,81.314,-38.468,13.034)
export const annex=strip(61.812,-25.419,81.314,-25.419,11.152)
export const gatehouse=strip(81.328,-38.468,93.867,-38.468,24.351,4.119)
export const log=strip(26.569,-4.971,9.138,-4.971,6.968)
export const shed=strip(71.784,-4.872,32.172,-4.872,6.814)
export const stores=[
  strip(93.883,47.79,93.883,-25.385,23.744),
  strip(92.522,65.912,92.522,47.79,25.104,4.528),
  strip(93.883,137.472,93.883,65.912,23.744)
]
export const galley=strip(93.821,121.218,28.943,121.218,11.785,4.229)
export const sheds=[
  strip(-6.725,137.578,-6.725,81.494,12.47,3.913),
  strip(5.884,146.352,-14.554,146.352,8.822),
  strip(-84.283,137.942,-32.977,148.864,6.948),
  strip(71.786,160.926,103.785,167.547,9.34),
  strip(111.106,148.995,111.106,187.341,6.381)
]

export const yards=[
  strip(-148.866,-38.488,-47.178,-38.488,12.161,4.259),
  strip(-148.926,16.366,-148.926,-26.317,12.901,4.042),
  strip(-136.042,8.344,-136.042,-8.332,9.413),
  strip(-126.711,8.361,-113.113,8.361,8.014),
  strip(-102.372,8.353,-52.937,8.353,7.931),
  strip(-85.112,-26.331,-85.112,-7.924,6.729),
  strip(-148.375,16.402,-125.583,16.402,7.782),
  strip(-115.566,16.402,-100.434,16.402,7.773,3.913)
]

export const tools=[
  strip(-147.476,77.481,-147.476,44.438,12.88),
  strip(-134.542,44.438,-110.269,44.438,6.939),
  strip(-134.558,70.438,-121.014,70.438,7.007),
  strip(-60.786,120.585,-60.786,51.477,10.389,3.862),
  strip(-82.796,111.941,-60.816,111.941,8.655),
  strip(-87.023,84.106,-66.273,84.106,7.636)
]
export const malt=strip(-146.854,97.391,-114.532,97.391,47.517)
export const brewery=[
  malt,strip(-99.833,145.115,-114.512,145.115,21.135),strip(-94.125,145.12,-99.827,145.12,12.225)
]

export const fence=[
  [pt(-160.746,82.04),pt(-147.538,80.03)],[pt(-147.539,80.03),pt(-125.79,80.03)],
  [pt(-118.723,80.03),pt(-87.018,84.156)],[pt(-66.31,84.156),pt(-60.813,84.156)],
  [pt(-52.917,16.184),pt(-44.167,16.184)],[pt(-92.827,117.291),pt(-92.827,134.667)],
  [pt(106.91,141.913),pt(111.231,148.927)]
]
