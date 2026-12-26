import {type Plan,type Wing,foundations} from '../courts'
import {along,dist,frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import type {Grove} from '../rosenborg/walks'

// Read the block along the axes of Sterm's plate. u follows Borgergade
// northwards from Tværgade, v crosses the block to Store Kongensgade.
const angle=-67.21*Math.PI/180
const origin=frame([392.8,-735.5],Math.cos(angle),Math.sin(angle))
export const pt=(u:number,v:number)=>origin.point(u,-v)
export const path=(...p:P[])=>p.map(([x,v])=>pt(x,v))
export const spot=(u:number,v:number,bearing=0)=>frame(pt(u,v),Math.cos(angle+bearing),Math.sin(angle+bearing))
export const face=(w:Wing)=>along(w.p[0],w.p[1])
export const span=(w:Wing)=>dist(w.p[0],w.p[1])

type Outlook='W'|'N'|'E'|'S'
function block(x:number,y:number,u:number,v:number,d:Outlook,at?:number,opening=3.186):Wing{
  const outline=[pt(x,y),pt(u,y),pt(u,v),pt(x,v)]
  const i='WNES'.indexOf(d)
  const p:Plan=[outline[i],outline[(i+1)%4],outline[(i+2)%4],outline[(i+3)%4]]
  if(at===undefined)return {p}
  const a=[at-x,at-y,u-at,v-at][i]
  return {p,gate:[a,a,opening]}
}

export const gateSouth=block(14.86,47.51,24.85,55.81,'S',51.62,2.626)
export const fruit=block(40.97,86.29,63.312,97.18,'E',50.80,3.546)
export const walk=block(51.287,-2.16,62.814,9.144,'W',56.81,2.686)
export const first=block(38.334,43.462,59.978,50.201,'W',49.154,3.261)

export const eckert=block(89.324,87.173,101.531,97.206,'E')
export const mews=block(76.97,87.151,89.258,97.173,'E',83.665,3.627)
export const middle=block(67.429,48.741,100.716,57.117,'E',86.669,3.864)
export const wheelers=block(88.491,-2.081,95.788,9.482,'W',92.169,2.582)
export const lodger=block(113.995,85.546,132.041,97.18,'E',121.434)
export const linen=block(131.184,-2.009,141.151,9.478,'W',135.161,2.788)

export const kretz=block(141.849,86.081,157.932,97.127,'E',149.944,3.321)
export const joiners=block(142.138,56.977,158.043,63.298,'E',149.784)
export const woodGate=block(152.641,-1.948,166.56,9.149,'W',158.453)
export const frameHouse=block(143.112,26.779,164.919,32.536,'W',157.602,3.247)

export const hedemann=block(201.148,86.994,218.317,97.039,'E',212.844,3.664)
export const adjoining=block(218.387,86.978,233.364,97.024,'E')
export const stores=block(201.748,46.833,232.244,55.194,'E',212.462,3.686)
export const arch=block(167.561,29.085,202.377,36.371,'W',187.651,3.735)
export const winterfeldt=block(259.682,8.781,270.202,29.048,'N',19.268,2.688)
export const villa=block(233.61,86.743,251.159,96.922,'E',242.871)

export type Zone='garden'|'wheels'|'linen'|'machines'|'sugar'|'relief'
export type Range={wing:Wing;use:number}

const row=(x:number,v:number,u:number,y:number,d:Outlook,use:number)=>({wing:block(x,v,u,y,d),use})

// Side houses follow the divisions of the larger 1806 lots. The depth
// and disposition of the rear buildings within each plot are estimates.
export const ranges:Record<Zone,Range[]>={
  garden:[
    row(28.56,12.473,47.966,18.336,'E',2),row(29.061,25.922,34.422,41.757,'N',4),
    row(54.778,58.727,62.794,85.844,'S',1),row(28.113,70.286,43.273,76.194,'W',3),
    row(28.066,55.922,33.554,69.956,'N',2),row(34.977,77.654,40.099,85.691,'N',6)
  ],
  wheels:[
    row(77.358,66.368,81.511,86.824,'N',2),row(95.729,57.346,101.244,86.768,'S',0),
    row(68.781,57.428,75.221,64.171,'N',4),row(94.101,23.446,100.762,48.292,'S',2),
    row(65.187,15.137,78.192,21.663,'E',0),row(81.733,15.344,92.741,21.646,'E',1)
  ],
  linen:[
    row(103.286,23.449,123.081,30.284,'E',2),row(126.803,31.445,139.387,37.459,'W',4),
    row(102.581,55.884,109.099,84.863,'N',1),row(128.314,59.381,134.562,85.171,'S',2),
    row(113.753,47.802,125.786,53.188,'E',3),row(133.137,44.632,140.118,51.118,'W',6)
  ],
  machines:[
    row(142.127,63.455,146.129,85.747,'N',1),row(153.814,63.456,157.905,85.763,'S',0),
    row(158.76,67.065,163.687,85.642,'N',2),row(159.726,48.686,166.144,61.927,'S',4),
    row(142.047,12.334,152.632,18.248,'E',3)
  ],
  sugar:[
    row(168.156,18.36,175.513,28.906,'N',5),
    row(192.977,16.506,215.342,24.003,'E',3),row(204.075,27.596,209.981,46.679,'N',1),
    row(201.295,55.431,207.754,86.644,'N',0),row(226.751,55.495,233.108,85.984,'S',1),
    row(169.877,47.738,175.656,66.065,'N',2),row(177.812,71.025,184.886,84.406,'S',1),
    row(187.136,49.781,199.595,55.733,'E',2),row(191.771,65.798,199.688,85.815,'S',3)
  ],
  relief:[
    row(220.819,12.312,226.594,30.758,'N',1),row(231.277,37.461,249.312,43.269,'E',2),
    row(249.938,23.743,254.977,38.223,'S',6),row(251.181,51.249,257.661,81.349,'S',3),
    row(235.611,57.791,240.117,81.012,'N',2)
  ]
}

export function aisle(wing:Wing,count:number){
  const f=face(wing),width=span(wing),depth=dist(wing.p[0],wing.p[3])
  const posts=Array.from({length:count+1},(_,i)=>.174+(width-.348)*i/count)
  const walls=[rectangle(f,0,width,-depth,.262-depth),
    ...posts.map(x=>rectangle(f,x-.121,x+.121,-.298,-.061))]
  return {f,width,depth,posts,walls,plan:wing.p}
}
export const orangery=aisle(block(55.336,21.307,61.491,38.127,'S'),4)
export const wheelhouse=aisle(block(65.161,23.896,72.284,46.062,'N'),4)
export const washhouse=aisle(block(103.096,31.113,108.629,46.421,'N'),3)
export const workshop=aisle(block(141.901,34.282,147.983,55.249,'N'),4)
export const coopers=aisle(block(220.752,56.333,226.608,80.89,'S'),5)
export const drying=aisle(block(231.121,10.936,246.933,16.445,'E'),4)

export const courts={
  garden:{name:'Gaarden ved Tværgade',at:pt(46,45),omit:[355,51,125],fronts:[gateSouth,fruit,walk,first],open:orangery},
  wheels:{name:'Eckerts Værksted',at:pt(87,55),omit:[53,130],fronts:[eckert,mews,middle,wheelers],open:wheelhouse},
  linen:{name:'Blegepladsen',at:pt(125,37),omit:[55,137],fronts:[lodger,linen],open:washhouse},
  machines:{name:'Mecanicus Kretz',at:pt(150,53),omit:[57,58,140],fronts:[kretz,joiners,woodGate,frameHouse],open:workshop},
  sugar:{name:'Hedemanns Gaarde',at:pt(207,49),omit:[64],fronts:[hedemann,adjoining,stores,arch],open:coopers},
  relief:{name:'Trøstens Bolig',at:pt(246,21),omit:[86,65],fronts:[winterfeldt,villa],open:drying}
}

export const zones=Object.keys(courts) as Zone[]
export const sites=zones.map(zone=>{
  const {name,at:[x,z],omit,fronts,open}=courts[zone]
  return {name,x,z,omit:omit.map(n=>'Sankt Annæ Vester:'+n),
    footprints:[...fronts.flatMap(foundations),...ranges[zone].map(row=>row.wing.p),...open.walls]}
})

const trees:[number,number,number][]=[
  [31,21,.62],[38,31,.792],[51,23,.583],[60.69,16,.638],[37,62,.747],[47,73,.536],[52.868,54.749,.665],
  [63.57,77,.715],[66.5,53,.487],[77.55,32,.65],[91.3,69,.516],
  [111.826,19.111,.618],[118,42,.812],[138.671,15.148,.71],[131,54,.733],[117,81,.697],
  [166.141,37.776,.463],[152,23,.567],[166.993,63.537,.635],[168.343,81.722,.717],
  [195.728,43.714,.745],[179.429,38.966,.601],[214.451,35.443,.664],[215.078,66.976,.541],
  [239.441,26.719,.643],[249.151,30.631,.574],[227.073,44.629,.482],[245.897,77.149,.771],
  [246.479,51.561,.594],[255.732,15.778,.525]
]
export const borgerTrees:Grove[]=trees.map(([x,v,scale])=>({at:pt(x,v),scale,height:.476+scale*.666}))
