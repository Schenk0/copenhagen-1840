import {foundations,type Wing} from '../courts'
import type {District} from '../district'
import type {P} from '../geometry'
import {box,pt,route,visit} from './site'

export const streetHouse:Wing={
  p:[pt(7.997,91.472),pt(8.157,112.521),pt(21.614,112.321),pt(21.608,91.472)],
  gate:[2.356,2.41,3.122],
}
export const service:Wing[]=[
  {p:[pt(29.161,95.605),pt(42.59,95.376),pt(42.492,91.369),pt(29.161,91.471)]},
  {p:[pt(42.59,95.376),pt(54.523,95.154),pt(54.614,88.43),pt(42.491,88.47)]},
]
export const rear:Wing={
  p:[pt(69.124,111.37),pt(69.218,84.368),pt(59.623,84.368),pt(59.712,111.532)],
  gate:[12.281,12.41,3.237],
}
export const trees:P[]=[[65.174,53.617],[59.326,49.074],[45.881,51.271],[38.709,49.071],
  [36.836,59.347],[36.957,71.901],[41.267,81.817],[40.273,85.621],[55.129,77.731],
  [66.251,76.72],[64.293,62.722],[57.533,85.285],[51.642,85.823],[55.466,108.769]]
export const gazebo={left:43.72,right:50.772,low:101.083,high:106.134}
export const bench:P[]=[[38.262,64.622],[55.728,50.371],[63.513,75.793]]
const [x,z]=pt(33.18,102.613)
export const lehn:District={
  sites:[{
    name:'Abraham Lehns Gaard',x,z,omit:['Christianshavns Kvarter:55'],
    footprints:[
      ...[streetHouse,...service,rear].flatMap(foundations),
      box(6.991,8.209,108.184,109.973),
      box(21.601,53.053,106.099,112.093),box(gazebo.left,gazebo.right,gazebo.low,gazebo.high),
      box(28.883,36.512,104.607,106.133),box(38.465,40.571,105.151,106.133),
      box(34.977,42.612,90.977,91.449),box(53.022,59.832,111.461,111.879),
      box(69.031,69.368,46.231,84.388),box(59.622,65.195,84.036,84.427),
      ...trees.map(([x,n])=>box(x-.244,x+.244,n-.244,n+.244)),
      ...bench.map(([x,n])=>box(x-1.071,x+1.071,n-.252,n+.252)),
    ],
  }],
  visits:[visit('Abraham Lehns Gaard',[27.336,98.343],[44.831,103.727],-.149,
    'The merchants’ houses of Strandgade hide a second world behind the street gates. Abraham Lehn rebuilt this one around 1703. Beyond the half-timbered wing the tiny pavilion is the surviving end of a much larger building.')],
  passages:[
    route([2.57,94.161],[9.199,93.906],[15.813,93.871],[20.733,93.85],[23.316,94.17],
      [25.379,96.816],[29.987,99.341],[41.237,98.796],[53.776,98.67],[59.677,99.122],[69.289,99.187],[74.181,99.07]),
    route([53.169,98.927],[56.804,96.251],[57.071,88.868],[56.237,82.71],[52.189,80.34],
      [52.175,66.332],[51.901,54.246],[48.516,53.619],[41.194,54.832],[40.779,64.171],
      [42.403,65.273],[52.317,65.482],[62.086,65.737],[62.013,72.557],[60.327,79.688],[54.773,80.217]),
  ],
}
