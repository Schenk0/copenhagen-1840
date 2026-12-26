import {type Wing} from '../courts'
import {along,dist,type P} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'
import type {Grove} from '../rosenborg/walks'
import {line,pt,route} from '../toejhus/site'

const q=(a:P,b:P,c:P,d:P,span?:number,ratio=.5):Wing=>{
  const [A,B,C,D]=route(a,b,c,d)
  const gate:Wing['gate']=span?[dist(A,B)*ratio,dist(C,D)*ratio,span]:undefined
  return {p:[A,B,C,D],gate}
}
export const facade=(w:Wing)=>along(w.p[0],w.p[1])
export const length=(w:Wing)=>dist(w.p[0],w.p[1])

// Keep the full 23 bays along Bag Børsen. Seven of the eleven on
// Slotspladsen belong to the return, four to the end of the long range.
export const red=q([149.58,-38.417],[166.575,19.36],[154.547,22.871],[136.668,-38.417],3.618)
export const porch=q([117.912,-38.417],[136.659,-38.417],[140.155,-26.419],[117.912,-26.419],3.174,4.5/7)
export const council=q([154.52,22.896],[125.184,31.438],[125.184,22.774],[152.223,14.895])

// The plots turn at the corner of the Chancery. Fit the street to
// existing Nationalbank and guard-house entrances across the way.
function range(v:number,d:number,entry?:number,ratio=.5){
  const u=(v:number)=>166.575+.594*(v-19.36)
  const a=(v:number):P=>[u(v),v]
  const b=(v:number):P=>[u(v)-9.724,v+5.776]
  return q(a(v),a(d),b(d),b(v),entry,ratio)
}
export const link=q([166.579,19.366],[174.678,33],[164.953,38.776],[154.676,23.034])
export const storm=range(33.015,58.991,3.717)
export const lerche=range(59.01,106.994,3.944)
export const rear=[
  q([134.263,28.814],[134.263,68.461],[125.17,73.769],[125.17,31.457],4.087,.631),
  q([134.28,59.342],[165.411,40.933],[169.882,48.424],[134.28,69.699],3.57),
  q([134.259,68.475],[134.259,130.426],[125.17,130.426],[125.17,73.787],4.293),
]
// The inner return of Lerche’s house encloses its own narrow court.
// Leave the arch to the southern garden, then another out to the quays.
export const palazzo=[
  q([139.118,77.215],[173.432,55.934],[178.769,64.672],[143.879,85.817],4.234,.494),
  q([151.742,81.598],[178.276,126.415],[171.471,129.517],[145.213,85.336],3.839),
  q([171.55,129.646],[208.731,112.888],[212.251,118.734],[175.435,136.379],3.911,.425),
  q([125.17,130.444],[171.209,130.444],[171.124,137.477],[125.17,139.832],4.192,.617)
]

export const salt=range(107.013,123.967,3.26)
export const pans=range(124.01,141.98)
export const white=range(142.012,165.97,3.557,.421)
export const counting=range(166.017,183.475,3.42)
export const sugar=q([265.066,183.831],[275.938,177.874],[284.877,192.561],[274.001,198.817],3.574)
export const factory=[
  q([243.319,189.866],[251.185,187.311],[263.138,203.402],[256.786,207.719]),
  q([257.01,208.284],[273.452,198.459],[280.621,210.231],[263.374,219.036]),
  q([280.754,210.254],[288.466,206.051],[301.12,211.706],[286.766,218.951]),
]
export const oven=house(pt(237.991,183.179),pt(243.476,192.357),5.767)
export const frontStores=[
  q([165.691,197.18],[130.313,189.913],[132.429,179.628],[167.81,186.878],3.673,.241),
  q([213.693,207.122],[173.945,198.912],[176.414,186.931],[216.171,195.068],4.19),
  q([252.21,215.072],[222.692,208.983],[224.77,198.817],[254.265,204.918],3.648)
]
export const narrow=house(pt(222.041,153.176),pt(192.681,170.609),7.432)
export const depot=house(pt(211.322,132.783),pt(181.341,150.368),6.788)
export const backHouse=house(pt(220.116,162.41),pt(228.758,176.986),7.237)
export const roofed=line(140,167,159,171.1)
export const arbor=line(138,106,151,98)
export const canopy=[roofed,arbor].flatMap(f=>{
  const long=f===roofed?20:12.67
  const deep=f===roofed?6.34:3.978
  return [-1,1].flatMap(s=>[0,.5,1].map(t=>rectangle(f,long*t-.166,long*t+.166,s*deep*.5-.148,s*deep*.5+.148)))
})

// Gate centre lines are shared by the tested passages and the ground tracks.
export function tunnel({p,gate}:Wing,stand=2.446){
  if(!gate)throw new Error('Expected arch')
  const [a,b,c,d]=p
  const f=along(a,b),r=along(d,c)
  return [f.point(gate[0],stand),f.point(gate[0],0),r.point(gate[1],0),r.point(gate[1],-stand)]
}
export const alleys:P[][]=[
  [...tunnel(porch),pt(133.48,-9.244),...tunnel(red).reverse(),pt(174,-8)],
  route([131.334,-10.511],[125.381,6.072],[121.576,25.61],[121.476,56.851],[121.576,142],[124.38,172]),
  [pt(116.38,56.851),...tunnel(rear[0]).reverse(),pt(141.39,47.233),...tunnel(rear[1])],
  [...tunnel(storm),pt(162.01,55.633),...tunnel(palazzo[0]),pt(174.493,93.676)],
  [...tunnel(lerche),pt(182.973,96.998),...tunnel(palazzo[2])],
  [pt(175.372,97.264),...tunnel(palazzo[1]),pt(150.182,111.331),pt(146.542,119.97),...tunnel(palazzo[3])],
  [pt(121.476,102.307),...tunnel(rear[2]).reverse(),pt(142.476,97.561),pt(153.328,108)],
  route([180.211,-34.938],[169.348,-3],[175.61,23.034],[187.364,41.617],[201.715,69.921],[229.378,114.273],
    [247.451,145.04],[267.331,175.831],[268.594,176.719]),
  [...tunnel(salt),pt(206.478,124.447),pt(189,133.7),pt(174,140.8),pt(161,145.5)],
  route([124.578,169.118],[135.41,170.821],[157.541,178.404],[190,179.11],[218.731,188.699]),
  [pt(138.11,150.551),pt(153.38,161.657),pt(169.442,165.399),pt(170.919,180.314)],
  [pt(279.316,199.789),...tunnel(sugar).reverse(),pt(264.42,174.783),...tunnel(counting)],
  [...tunnel(white),pt(228.186,168.163),pt(232.719,183.817),pt(222.319,193.61)],
  [...tunnel(frontStores[0]).reverse(),pt(169.068,200.432),pt(195.685,206.193),pt(236.346,214.138),pt(256.589,218.697)],
  [...tunnel(frontStores[1]),pt(198.407,178.473),pt(217,177.387)],
  [...tunnel(frontStores[2]),pt(221.26,195.192)]
]
export const batteriTracks=[...alleys.slice(0,5),...alleys.slice(7,11),alleys[12],alleys[14]]

export const planting=[
  [122.068,-15.587],[128.811,14.42],[147.263,8.764],[140.018,-2.478],
  [138.27,34.055],[154.34,31.251],[142.332,39.485],
  [140.133,87.981],[147.09,93.167],[140.516,119.93],[150.898,126.41],[155.48,114.374],[164.482,123.873],
  [139.527,148.935],[156.244,150.581],[172.736,148.106],[175.161,159.217],[136.759,175.294],
  [176.262,104.957],[197.466,105.017],[171.889,74.113],
  [224.088,158.097],[204.427,174.423],
  [177.334,-21.32],[184.627,-7.21],[177.331,23.315],[205.228,50.407],
  [218.634,93.147],[245.079,137.461],[262.558,170.492]
] satisfies P[]
export const batteriTrees:Grove[]=planting.map((p,i)=>{
  const at=pt(...p),scale=(i>22?.671:.549)+.14*Math.sin(i+3)
  return {at,scale,height:scale*(1.106+.119*Math.sin(1.81*i))}
})
