import type {Plan} from '../courts'
import {type P,along,dist} from '../geometry'
import {pt,local} from '../frelsers/site'

// Coordinates follow Frelser's crossing. Positive x follows the canal,
// n runs towards the harbour. The first edge faces the named street.
export function range(x:number,n:number,u:number,v:number,depth:number){
  const a=pt(x,n),b=pt(u,v),face=along(a,b),w=dist(a,b)
  const p:Plan=[a,b,face.point(w,-depth),face.point(0,-depth)]
  return {face,w,depth,p}
}
export type Range=ReturnType<typeof range>
export function site(name:string,plots:number[],ranges:Range[],extra:P[][]=[]){
  const {face,w,depth}=ranges[0]
  const [x,z]=face.point(w/2,-depth/2)
  return {name,x,z,omit:plots.map(k=>'Christianshavns Kvarter:'+k),
    footprints:[...ranges.map(r=>r.p),...extra]}
}

// The red west wing and older yellow front meet behind the porter's
// cottage. A narrow service road divides their garden from Hambro.
export const hospital=range(127.45,100.27,190.982,100.973,14.861)
export const sickWing=range(112.078,43.53,107.21,93.59,12.67)
export const porter=range(106.72,100.112,119.827,100.214,6.342)
export const backHouse=range(196.632,85.696,196.211,48.448,10.44)
export const gallery=range(122.883,43.476,185.514,43.927,6.225)
export const veterans=[hospital,sickWing,porter,backHouse,gallery]
export const gardens:P[]=[
  [115.317,43.648],[119.886,85.157],[185.746,85.774],[196.092,72.615],[197.269,100.695],[256.516,99.346],
  [278.885,-27.317],[121.669,-28.928]
]
export const gardenFences:P[][]=[
  [[198.216,101.083],[258.414,101.382],[280.315,-28.528],[121.441,-30.212],[118.636,2.669]],
  [[117.768,8.243],[114.815,40.933]],
  [[120.861,20.441],[168.114,21.113],[168.732,42.473]],
  [[185.012,37.412],[186.316,-24.874]],
]
export function line(path:P[],width=.104){
  return path.slice(1).map((b,i)=>{
    const a=path[i],g=along(pt(...a),pt(...b)),w=dist(a,b)
    return [g.point(0,-width),g.point(w,-width),g.point(w,width),g.point(0,width)]
  })
}

// In 1840 the regiment occupied only the first part of the planned
// barracks. Stables took the ground floor facing the exercise ground.
export const barracks=range(136.815,-161.583,205.797,-161.617,17.008)
export const quarters=[
  barracks,range(136.827,-145.885,158.304,-145.873,15.791),
  range(183.179,-145.906,205.795,-145.882,15.814),
  range(158.316,-156.487,183.17,-156.492,5.193)
]
export const farm=[
  range(279.381,-174.45,313.485,-174.445,15.416),
  range(281.516,-144.44,295.158,-144.312,30.208),
  range(277.168,-200.693,311.079,-200.812,13.259),
  range(244.589,-211.929,259.824,-211.873,15.864),
  range(120.792,-54.727,121.513,-42.358,7.157)
]
export const parade:P[]=[
  [122.12,-36.286],[302.491,-35.195],[357.522,-268.326],[315.663,-270.659],
  [130.94,-173.967],[135.31,-144.536],[130.038,-139.798]
]
export const paradeFences:P[][]=[
  [[121.17,-40.138],[121.27,-35.212],[302.941,-35.291],[358.01,-266.705]],
  [[121.974,-56.31],[129.07,-136.417]],
  [[131.092,-151.779],[133.81,-181.782],[166.424,-197.048],[307.26,-271.089]]
]
export const kiln=range(104.879,-60.414,108.217,-111.471,8.951)
export const kilns=[
  kiln,range(32.864,-109.562,55.268,-109.557,8.698),
  range(66.386,-113.885,88.233,-113.727,8.452),
  range(-35.149,-93.199,17.443,-93.103,7.588)
]
export const buried:P[]=[[-34.703,-99.05],[12.836,-99.12],[13.162,-139.883],[-34.217,-139.52]]
export const burialFences=[[buried[0],buried[1],buried[2],buried[3],[-34.421,-114.772]],[[-34.552,-109.985],buried[0]]] as P[][]
export const orchards:P[]=[
  [1.124,-49.733],[106.641,-49.81],[117.843,-185.453],[61.278,-218.23],[16.19,-214.843],
  [15.731,-102.831],[20.733,-102.627],[20.733,-84.148],[1.028,-84.315]
]

// Sterm shows a string of stores along the boundary of the old
// hospital, plus scattered sheds enclosing the working docks.
export const rice=[
  range(283.789,85.038,291.568,56.416,12.731),
  range(292.57,52.414,299.856,25.89,12.183),
  range(300.394,23.72,308.083,-5.052,13.221),
  range(276.465,105.095,286.179,104.855,6.892),
  range(305.55,-22.927,320.734,-22.831,6.091),
  range(313.736,33.704,318.077,26.268,5.148),
  range(400.041,119.414,432.026,120.232,9.023),
  range(396.122,19.571,423.465,20.023,8.825),
  range(435.172,25.29,453.031,25.216,11.771),
]
const millYard=[
  [[279.123,113.039],[309.832,113.047],[324.408,51.118]],
  [[310.67,-32.006],[336.283,-30.306],[355.171,14.367]]
] as P[][]
const coachGates=[
  ...line([[191.024,100.721],[198.421,101.063]],.591),
  ...line([[119.784,100.261],[120.503,100.271]],.499),
  ...line([[126.814,100.306],[127.549,100.331]],.499)
]
export const railings=[...gardenFences,...paradeFences,...burialFences,...millYard]
export const sites=[
  site('Søkvæsthuset',[176],veterans,[...gardenFences.flatMap(p=>line(p)),...coachGates]),
  site('Ny Artillerikaserne',[314],[...quarters,...farm],paradeFences.flatMap(p=>line(p))),
  site('Porcelainsfabriken',[313,396,277],kilns,burialFences.flatMap(p=>line(p))),
  site('Hambros Plads',[175],rice,millYard.flatMap(p=>line(p)))
]
export const reserved=[...veterans,...quarters,...farm,...kilns,...rice].map(r=>r.p.map(local))
export const stacks=[rice[0].face.pos(23.77,17.92,-7.55),rice[0].face.pos(27.27,18.43,-7.35),
  kiln.face.pos(17.37,14.74,-4.55)]
