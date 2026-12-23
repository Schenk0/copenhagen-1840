import type {Plan} from '../courts'
import type {Site} from '../district'
import {along,clamp,dist,frame,type P} from '../geometry'
import {point,face} from './site'

const angle=1.47*Math.PI/180
export const court=face(44.7,45.85,Math.cos(angle),Math.sin(angle))
export const cp=court.point
export function building(x:number,n:number,dx:number,dn:number){
  return frame(cp(x,n),court.dx*dx+court.dz*dn,court.dz*dx-court.dx*dn)
}
const mainWest=34.124
export const front=building(0,0,-1,0),rear=building(0,13.139,1,0)
export const entryWidth=7.734,centreProjection=1.015
export const bay=(mainWest-entryWidth)/3
export const bayAt=(i:number)=>entryWidth+(i+.5)*bay
export const westEnd=mainWest,depth=13.139
export const eave=16.615,mainRidge=22.821,spineRidge=24.238
export const spine=7.769,spineBack=42.621
export const gates=[{x:-37.72,span:3.596},{x:37.459,span:3.335}]
export const gateClear=1.825
export const landing=1.567
export const outerRadius=8.573,innerRadius=5.675
export const riserDepth=(outerRadius-innerRadius)/9
export const centreStep=4.348
export const schoolFrame=along(point(100.516,-1.635),point(102.394,39.786))
export const schoolLength=dist(point(100.516,-1.635),point(102.394,39.786))
export const schoolDepth=10.787

function box(a:number,b:number,n:number,d:number):P[]{
  return [cp(a,n),cp(b,n),cp(b,d),cp(a,d)]
}
function wing(a:P,b:P,w:number,d:number):Plan{
  const f=along(a,b),len=dist(a,b)
  return [f.point(0,w),f.point(len,w),f.point(len,d),f.point(0,d)]
}

const school=schoolFrame.point
export const schoolYard=[
  wing(school(0,0),school(schoolLength,0),0,-schoolDepth),
  wing(school(schoolLength,-schoolDepth),school(schoolLength,-28.343),0,-8.818),
  wing(school(0,-schoolDepth),school(0,-17.811),8.184,0),
  wing(school(0,0),school(-12.032,0),0,.511),
  wing(school(-15.446,0),school(-22.577,0),0,.364),
  wing(school(-22.513,0),school(-22.536,-17.041),.13,-6.387),
  wing(school(-17.251,-16.781),school(8.67,-17.981),0,.329),
  wing(school(8.56,-17.774),school(8.244,-29.456),.037,-.38),
  wing(school(8.313,-29.424),school(schoolLength,-28.105),.037,-.38),
]

export interface Range {
  p:Plan
  type:'hall'|'collegium'|'consistory'|'court'|'anatomy'|'annexe'|'vicarage'
  bays:number
  high:number
  rise:number
  door?:number
  gate?:number
}

const line=(a:number,n:number,b:number,d:number,depth:number)=>wing(cp(a,n),cp(b,d),0,-depth)
// Separate street ranges follow the changing alignment of Nørregade.
// They remain connected at the two ends of the passage in the north.
export const ranges:Range[]=[
  {p:line(-50.589,.083,-52.957,45.993,10.804),type:'collegium',high:8.854,rise:4.472,bays:17,door:12},
  {p:line(-52.937,45.671,-50.907,80.252,10.719),type:'hall',high:8.932,rise:4.502,bays:13,gate:3,door:9},
  {p:line(-50.92,80.049,-46.137,99.642,9.029),type:'hall',high:8.84,rise:4.335,bays:7,door:5},
  {p:line(-37.632,97.694,-17.096,93.058,9.113),type:'annexe',high:7.082,rise:3.858,bays:8,door:2},
  {p:line(-17.326,93.122,3.682,92.486,9.568),type:'annexe',high:7.119,rise:3.869,bays:7,door:3},
  {p:line(3.553,92.498,35.682,91.018,10.135),type:'anatomy',high:7.493,rise:4.218,bays:11,door:3},
  {p:line(35.529,91.057,48.26,90.462,8.769),type:'annexe',high:6.558,rise:3.851,bays:5,door:2},
  {p:line(54.064,70.892,53.35,55.192,10.009),type:'vicarage',high:8.903,rise:4.693,bays:6,door:3},
  {p:line(43.582,55.267,31.636,55.484,6.113),type:'annexe',high:6.713,rise:3.064,bays:5,door:1},
  {p:line(-24.005,42.29,-37.268,43.58,8.128),type:'consistory',high:6.261,rise:4.769,bays:4},
  {p:line(-7.329,40.973,-24.273,42.248,9.707),type:'court',high:7.536,rise:4.016,bays:7,door:4},
]

export const yardWalls=[
  line(40.795,.162,50.362,.226,.459),
  line(50.326,.115,51.57,24.412,.508),
  line(51.832,28.424,53.428,55.361,.499),
  line(48.44,90.622,48.636,71.019,.545),
]
export const gatesAt=[
  line(51.548,24.35,51.823,28.504,.314),
  line(-37.027,43.643,-42.188,44.088,.325),
]
export const port=3
export function openingCentre(r:Range){
  return ((r.gate??0)+.5)*dist(r.p[0],r.p[1])/r.bays
}
function extent(r:Range):P[][]{
  const {p}=r
  if(r.gate===undefined)return [p]
  const f=along(p[0],p[1]),x=openingCentre(r)
  const far=dist(p[0],p[3])
  return [[p[0],f.point(x-port/2,0),f.point(x-port/2,-far),p[3]],
    [f.point(x+port/2,0),p[1],p[2],f.point(x+port/2,-far)]]
}
const edges=gates.flatMap(({x,span})=>[
  box(x-span,x-gateClear,0,.892),box(x+gateClear,x+span,0,.892),
  box(x-gateClear-.191,x-gateClear,.671,2.526),
  box(x+gateClear,x+gateClear+.191,.671,2.526),
])
const major=[
  box(-westEnd,westEnd,0,depth),box(-entryWidth,entryWidth,-centreProjection,0),
  box(-spine,spine,depth,spineBack),
  box(-spine-1.837,-spine,15.137,21.467),
  ...[-1,1].map(s=>box(5.883*s,entryWidth*s,-2.945,-.917)),...edges,
]
export const campusTrees=[
  cp(-24.928,28.015),cp(-31.396,69.841),cp(-35.178,64.239),
  cp(43.912,8.732),cp(42.031,14.971),cp(45.698,44.201),
  cp(31.071,72.384),cp(23.262,75.929),cp(13.027,70.071),cp(-3.248,77.813),
]
const trunks=campusTrees.map(([x,z])=>Array.from({length:10},(_,i):P=>[x+Math.cos(i*Math.PI/5)*.371,z+Math.sin(i*Math.PI/5)*.371]))
export const guards:P[]=[[46.828,-3.212],[46.49,-15.685],[46.286,-25.13]]
const at=cp(0,0)
export const campusSites:Site[]=[
  {name:'Universitetet',x:at[0],z:at[1],omit:['Klædeboe:244','Klædeboe:245','Klædeboe:246','Klædeboe:247','Klædeboe:243','Klædeboe:200'],
    footprints:[...major,...ranges.flatMap(extent),...yardWalls,...trunks,
      ...guards.map(([x,n])=>box(x-.151,x+.151,n-.151,n+.151))]},
  {name:'Metropolitanskolen',x:schoolFrame.x,z:schoolFrame.z,omit:['Klædeboe:198','Klædeboe:199'],footprints:schoolYard},
]

export function universityLevel([x,z]:P){
  const dx=x-court.x,dz=z-court.z
  const u=dx*court.dx+dz*court.dz,n=dx*court.dz-dz*court.dx
  if(Math.abs(u)>7.134||n>0||n< -4.684)return
  const r=Math.hypot(u,n-centreStep)
  return landing*clamp((outerRadius+.137-r)/(outerRadius-innerRadius),0,1)
}
const route=(...p:P[])=>p.map(([x,n])=>cp(x,n))
export const universityPaths=[
  route([0,-19.8],[0,-1.595]),
  route([-37.72,-15.08],[-37.72,1.426],[-37.72,14.131],[-32,24.158],[-16,24.158]),
  route([37.459,-15.08],[37.459,17.796],[21.149,32.96],[21.149,68.063]),
  route([21.149,17.66],[39.322,24.391],[48.482,26.814],[55.384,26.814]),
  [point(98.403,41.737),point(97.413,4.52),point(95.898,-26.134)],
]
