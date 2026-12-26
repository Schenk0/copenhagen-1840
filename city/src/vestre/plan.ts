import type {Plan} from '../courts'
import type {District} from '../district'
import {along,dist,type P} from '../geometry'
import {look,position} from '../gates/site'
import {rect} from '../frelsers/site'
import {axis,centre,depth,doors,gates,half,path,playhouse as f,pt,stage,threshold} from './site'

function range(x:number,n:number,u:number,v:number,d:number){
  const a=pt(x,n),b=pt(u,v),face=along(a,b),w=dist(a,b)
  const p:Plan=[a,b,face.point(w,-d),face.point(0,-d)]
  return {face,p,w,d}
}

export const office=range(67.13,-24.39,86.721,-25.03,9.82)
export const inn=range(119.57,22.69,100.38,22.954,10.94)
export const cottages=[
  range(-15.99,44.44,-23.73,44.683,9.4),
  range(86.611,-35.233,84.17,-61.266,8.243),
  range(105.41,-24.415,132.016,-25.714,11.67),
  range(107.29,-38.347,104.72,-58.163,9.043),
  range(140.49,-19.318,153.29,-20.264,12.76),
  range(154.17,-20.328,164.45,-21.086,11.316),
  range(99.296,38.621,100.215,59.711,8.86),
  range(125.874,61.147,125.057,49.183,11.472),
  range(170.07,19.384,142.601,21.896,10.492),
  range(187.95,17.607,171.08,19.143,11.118),
  range(187.736,33.85,180.271,34.278,9.575)
]
export const ticket=cottages[0]
export const backdrop=[
  range(180.25,-20.673,195.33,-22.011,12.352),
  range(198.517,-22.53,223.39,-24.67,9.821),
  range(224.51,-24.727,241.84,-26.317,12.361),
  range(243.42,-26.27,265.911,-28.515,13.366),
  range(266.75,-28.62,284.162,-29.65,14.622),
  range(213.351,13.912,199.952,15.137,11.673),
  range(236.973,10.802,214.216,12.907,10.671),
  range(262.37,7.833,239.113,9.937,9.787)
]
export const fences:P[][]=[
  [gates[0],gates[1]], [gates[2],gates[3]], [gates[0],[-65.201,54.182],[-60.171,60.272]],
  [gates[3],[-25.821,33.146]], [[-23.092,34.078],[-13.124,40.293],[-11,59.128],[-59.883,60.261]],
  [[44.509,12.926],[54.837,40.211],[61.174,65.35],[96.639,64.712]],
  [[-31,-61],[4.32,-49.822],[46.241,-49.861],[74.73,-45.276]],
  [[64,-21],[64.37,-37.824],[77.814,-37.664]],
  [[101.116,-20.84],[97.65,-51.255]],
  [[133.21,17.883],[135.29,62.243],[148.183,61.713]],
  [[75.262,25.161],[85.73,69.642],[123.236,68.614]],
  [[143.67,39.225],[169.367,38.846]],
  [[170.471,-20.17],[178.079,-20.321]]
]
export const benchCentres=Array.from({length:10},(_,i)=>-5.186-i*1.114)
const theatre=[
  rect(f,-half,half,-depth,-stage+.137),rect(f,-half,half,-17.625,-17.319),
  rect(f,-half,-6.887,-stage,0),rect(f,6.887,half,-stage,0),
  rect(f,-10.193,-half,-7.927,-.759),rect(f,half,10.193,-7.927,-.759)
]
let u=-half
for(const x of doors){
  theatre.push(rect(f,u,x-.996,-.273,.143))
  for(const s of [-1,1])theatre.push(rect(f,x+1.092*s-.061,x+1.092*s+.061,-1.401,-.231))
  u=x+.996
}
theatre.push(rect(f,u,half,-.273,.143))
for(const x of [-4.695,-1.565,1.565,4.695])theatre.push(rect(f,x-.223,x+.223,.124,.566))
for(const s of [-1,1]){
  for(const n of benchCentres)theatre.push(rect(f,1.005*s,5.117*s,n-.202,n+.202))
  for(let i=0;i<5;i++){
    const n=-2.61-i*3.707
    theatre.push(rect(f,5.641*s,5.835*s,n-.092,n+.092))
  }
}

const ironRing=Array.from({length:40},(_,i)=>pt(6.142*Math.sin(i*Math.PI/20),6.142*Math.cos(i*Math.PI/20)))
const lawn=fences.flatMap(line=>line.slice(1).map((b,i)=>{
  const a=line[i]
  return rect(along(pt(...a),pt(...b)),0,dist(a,b),-.083,.083)
}))
function level(p:P){
  if(Math.abs(p[0]-f.x)>26||Math.abs(p[1]-f.z)>31)return
  const [x,n]=position(f,p)
  if(Math.abs(x)<half&&n<1.201&&n>-depth)return threshold
  if(n<1.516&&n>1.201&&Math.abs(x)<5.36)return .083
}
export const vestre:District={
  sites:[
    {name:'Frihedsstøtten',x:centre[0],z:centre[1],omit:[],footprints:[ironRing]},
    {name:'Vesterbroes Nye Theater',x:f.x,z:f.z,omit:[],footprints:theatre},
    {name:'Consumtions-Contoir',x:office.face.x,z:office.face.z,omit:[],footprints:[office.p,cottages[1].p]},
    {name:'Vesterbroe',x:inn.face.x,z:inn.face.z,omit:[],footprints:[
      inn.p,...cottages.filter(c=>c!==cottages[1]).map(c=>c.p),...backdrop.map(c=>c.p),...lawn
    ]}
  ],
  visits:[
    look('Frihedsstøtten',pt(-26.19,-5.921),centre,8.05,
      'The road divides around a column raised in 1792–97. It celebrates the decision to end the law that bound Danish farm men to their native estates. Look up for the four marble figures.'),
    look('Frihedsstøttens Figurer',pt(7.41,4.39),pt(1.48,.63),3.876,
      'One woman shields her eyes. Another rests her hand over her heart, with a faithful dog at her heels. The two others stand for courage and diligence on the land.'),
    look('Vesterbroes Nye Theater',pt(-43.826,9.046),f.point(0,0),5.867,
      'Filippo Pettoletti built a summer theatre outside the city gates. Its walls are boards on a masonry base. Pass through the middle doors to find the stage.'),
    look('Hos Pettoletti',f.point(.042,-3.853),f.point(0,-stage),3.91,
      'Visiting companies played here while the Royal Theatre closed for summer. The house, benches and rehearsal scenery imagine preparations for an evening performance.'),
    look('Consumtions-Contoir',pt(64.062,-9.613),office.face.point(10,0),2.596,
      'Farm carts pause by the consumption office. The plan identifies a tax office here, where the road to the fields branches away from Vesterbro. Its appearance and this inspection are inferred.')
  ],
  passages:[
    path([-81,0],[-44,0],[-23.59,-4.372],[-12.56,-8.591],[.351,-9.239],[11.74,-8.138],[25,-3],[51,-2],
      [64.062,-9.613],[91,-9],[95,-39],[93,-52]),
    path([-44,0],[-44.027,12.59],[-49,20],[-49,28],[-49,46.6]),
    path([-49,19],[-21,18],[0,9],[7.41,4.39],[36,6],[59,7],[66,14],[97,13],[104,17]),
    ...doors.map(x=>[f.point(x,2),f.point(x,-3.582),f.point(0,-3.582),f.point(0,-16)])
  ],
  level
}
