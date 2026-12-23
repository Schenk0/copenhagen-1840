import type {Plan} from '../courts'
import {along,dist,type P} from '../geometry'
import {gateN,westEdge} from './kapelSite'
import {pt} from './petriSite'

export const parsonage=[
  pt(-46.148,-37.645),pt(-62.995,-42.42),pt(-65.741,-40.46),
  pt(-66.143,-30.739),pt(-49.529,-25.811),
]
export const coachHouse:Plan=[
  parsonage[3],pt(-66.952,-13.159),pt(-60.619,-12.668),pt(-59.799,-28.837),
]

type Gate={u:number;r:number;type:'square'|'street'|'arch'|'herb'}
function line(a:P,b:P,high:number,low=false,gates:Gate[]=[]){
  const u=pt(...a),v=pt(...b),f=along(u,v),length=dist(u,v)
  const sections:P[]=[]
  let left=0
  for(const g of gates){
    sections.push([left,g.u-g.r])
    left=g.u+g.r
  }
  sections.push([left,length])
  return {f,length,high,low,gates,sections}
}
const southEast:P=[33.17,-16.08],southWest:P=[-46.148,-37.645]
const bend:P=[-14.88,-28.73]
export const enclosures=[
  line(southEast,bend,2.935,true,[{u:34.291,r:2.012,type:'square'}]),
  line(bend,southWest,3.368),
  line([-66.952,-13.159],[-68.17,14.74],3.35),
  line([-68.17,14.74],[westEdge(21.33),21.33],3.35,false,[{u:3.211,r:1.55,type:'arch'}]),
  line([westEdge(56.684),56.684],[-77.11,80.44],3.402,false,[{u:12.319,r:1.755,type:'herb'}]),
  line([-77.11,80.44],[-49.23,83.69],3.086),
  line([-49.23,83.69],[-47.77,56.732],3.214),
  line([-17.884,31.642],[-17.818,34.761],3.19),
  line([-17.818,34.761],[23.365,34.684],3.213),
  line([23.365,34.684],[25.96,25.94],3.18),
  line([25.96,25.94],southEast,3.18,false,[{u:5.981,r:1.916,type:'street'},{u:31.489,r:1.818,type:'street'}]),
]

export const yardLimes=[
  // The paths stay open across the western burial ground.
  pt(-61.087,11.629),pt(-53.336,6.293),pt(-58.264,-5.511),
  pt(-40.491,14.849),pt(-34.938,7.53),pt(-27.038,10.954),
  pt(-30.718,-2.841),pt(-36.412,-9.538),pt(-47.789,-6.022),
  pt(-26.431,-17.669),pt(-35.118,-23.701),pt(-42.082,-26.223),
  pt(-53.164,-19.668),pt(-17.543,-26.317),
  pt(6.451,-20.221),pt(16.444,-16.761),pt(27.853,-11.257),
  pt(18.981,9.744),pt(17.372,19.628),pt(15.388,28.423),pt(-3.431,30.683),
  pt(-54.498,45.217),pt(-60.662,52.714),pt(-68.644,62.743),
  pt(-55.138,60.686),pt(-66.445,74.323),pt(-54.288,78.874),
]
export const yardBounds:P[][]=[
  parsonage,coachHouse,
  [pt(-52.261,52.752),pt(-52.261,55.502),pt(-49.581,55.502),pt(-49.581,52.752)],
  ...enclosures.flatMap(({f,gates,sections})=>{
    const area=(a:number,b:number,n:number,d:number)=>[f.point(a,n),f.point(b,n),f.point(b,d),f.point(a,d)]
    return [
      ...sections.map(([a,b])=>area(a,b,.021,-.507)),
      ...gates.flatMap(({u,r})=>[-1,1].map(s=>area(u+s*(r-.277),u+s*(r+.396),.177,-.668))),
      ...gates.flatMap(({u,r,type})=>type==='arch'?[]:[-1,1].map(s=>area(u+s*(r-.437),u+s*(r-.171),-.212,-r+.116))),
    ]
  }),
  ...yardLimes.map(([x,z])=>Array.from({length:10},(_,i):P=>[x+Math.cos(i*Math.PI/5)*.352,z+Math.sin(i*Math.PI/5)*.352])),
]

const route=(...p:P[])=>p.map(([x,n])=>pt(x,n))
export const extraPaths=[
  route([-55.443,gateN],[-57.139,69.157],[-73.741,69.157],[-78.767,69.289]),
  route([35.272,-5.211],[28.441,-5.171],[24.511,.337]),
  route([-63.887,16.928],[-45.718,8.074],[-45.419,18.469]),
]

export const gardenLoop=route(
  [-45.47,11.38],[-45.17,7.72],[-46.21,1.04],[-44.714,-11.64],[-43.51,-18.34],
  [-40.13,-24.95],[-37.34,-27.35],[-33.977,-27.71],[-18.79,-24.15],[-13.49,-23.11],
  [-12.48,-21.97],[-16.744,-22.39],[-21.876,-19.54],[-24.95,-13.68],[-26.717,-8.351],
  [-26.39,-4.274],[-23.819,1.724],[-22.731,5.644],[-20.93,12.591],[-21.141,16.471],
  [-24.238,16.08],[-28.716,12.69],[-42.286,12.719],[-44.012,12.89],
)
