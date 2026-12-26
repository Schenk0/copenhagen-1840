import earcut from 'earcut'
import land from '../../data/waters.json'
import {dist,frame,inside,random,type P,type V} from '../geometry'
import {pt} from '../rosenborg/site'
import {local,type Grove} from '../rosenborg/walks'
import {outworks} from '../porte/approaches'
import {mix,promenade,topography,type Profile} from '../defence/topography'
import type {Mill} from '../defence/avenue'
import {windward} from '../defence/wind'
import {house} from '../holmen/yard/plan'

const toes=land.green[50] as P[]
const crests=land.ridges[1] as P[]
// From the south pier of Vesterport to Langebro. The filled earth at
// Gyldenløves Bastion carries the mill. At Holck's the path follows
// the rim instead, leaving a hollow for the horse guards' school.
function row(i:number,walk:P,street:P,lip=crests[i-21],bank=toes[i]):Profile{
  const rail=mix(walk,street,Math.min(.4,4.981/dist(walk,street)))
  return {walk:local(walk),rail:local(rail),street:local(street),lip:local(lip),bank:local(bank)}
}
export const sections:Profile[]=[
  ...outworks[0].slice(0,3),
  row(21,[-765,138],[-744,116],[-804,177]),
  row(22,[-749,150],[-732,125]),
  row(23,[-701,163],[-693,140]),
  row(24,[-659,172],[-650,151]),
  row(25,[-576,218],[-564,197]),
  row(26,[-546,239],[-536,219]),
  row(27,[-515,260],[-503,237]),
  row(28,[-472,291],[-462,268]),
  row(29,[-433,330],[-422,305]),
  row(30,[-345,392],[-331,373]),
  row(31,[-329,423],[-306,420]),
  row(32,[-339,465],[-315,462]),
  row(33,[-317,511],[-300,489]),
  row(34,[-251,516],[-259,491]),
  row(35,[-201,485],[-209,468]),
  row(36,[-102.91,562.174],[-96,555],[-106.23,567.21]),
  row(37,[-80,590],[-66,584],[-88,591]),
  row(38,[-82,638],[-62,636]),
  row(39,[-55,697],[-36,685]),
  row(40,[-53,716],[-35,714],[-66,717],[-84,719])
]
export const {avenue,stroll,walkLength}=promenade(sections,-1)

export const lucie:Mill={
  name:'Lucie Mølle',post:true,start:1.074,period:16.173,at:local([-558.4,274.1])
}
export const mill=windward(lucie.at)
export const granary=Array.from({length:16},(_,i)=>{
  const a=(i-.5)*Math.PI/8
  return mill.point(3.627*Math.sin(a),3.627*Math.cos(a))
})
function picketLines():P[][]{
  const outline=(...a:P[])=>a.map(p=>mill.point(...p))
  return [
    outline([-6.5,-11.89],[-10.52,-8.67],[-10.52,6.42],[-6.43,9.24],[-1.88,9.24]),
    [mill.point(2.24,9.24),cabin.p[2]],
    [cabin.p[1],...outline([11.115,-3.86],[7.37,-9.11],[4.351,-10.984])]
  ]
}
export const cabin=house([-577.96,254.694],[-564.347,264.979],7.28)
export const picket=picketLines()
export const waterHouse=house([-577.4,231.83],[-570.54,236.36],5.42)
export const guard=frame([-277,456],.8,.6)
export const guardRide=Array.from({length:16},(_,i)=>{
  const t=i*Math.PI/8
  return guard.point(26.77*Math.cos(t),15.65*Math.sin(t))
})
export const steam=house([28.1,651.782],[31.386,615.786],21.222)
export const annex=house(steam.f.point(-5.3,-20.56),steam.f.point(-5.3,-.24),5.31)
export const steamStack:V=steam.f.pos(26.647,26.761,-4.22)
export const bath=frame([-25.46,669.25],-.8,.6)
export const spa=house(bath.point(-6.257,17.42),bath.point(6.257,17.42),34.84)
export const wash=house([-48.11,650.2],[-55.01,640.83],5.618)
export const saddlery=house(guard.point(-6,-24.94),guard.point(7.86,-24.94),5.725)
export const guardRails:P[][]=[
  [[-31,-13.21],[-31,13.21],[-25,19.92],[-12,19.92]],
  [[-6,19.92],[26,19.92],[31,14.67],[31,3.98]],
  [[31,-2.16],[31,-14.67],[25,-20.3],[-13,-20.3]],
  [[-20,-20.3],[-25,-20.3],[-31,-13.21]]
].map(a=>a.map(([x,z])=>guard.point(x,z)))

const {trace,surface,faces}=topography(([u,n])=>{
  const noise=.138+.19*Math.sin(u*.226)*Math.cos(n*.187)+.196*Math.cos(n*.303+u*.077)
  const here=pt(u,n)
  if(here[0]>-604&&here[0]<-503&&here[1]>211&&here[1]<319)return 0
  return noise
},()=>0)
trace(sections)
// The avenue goes round two separate yards, each level with the
// street below it. Continue the same footpath material to the gates.
export const courtyard:P[]=[[-63.7,601],[-62,636],[-36,685],[-29,699],[-17,691],[-3,665],[-43,624]]
const hollows:P[][]=[
  [[-306,420],[-315,462],[-300,489],[-259,491],[-226,471],[-280,427]],
  courtyard
]
for(const yard of hollows){
  const indices=earcut(yard.flat())
  const points=yard.map((p):V=>{
    const [u,n]=local(p)
    return [u,.022,n]
  })
  for(let i=0;i<indices.length;i+=3)faces.push({
    a:points[indices[i]],b:points[indices[i+1]],c:points[indices[i+2]],inv:0
  })
}
export {faces}
export function voldLevel(p:P){
  if(p[0]<-825||p[0]>-3||p[1]<64||p[1]>721)return
  return surface(...local(p))??(p[0]>-316&&hollows.some(yard=>inside(p,yard))?.022:undefined)
}

export const walkAt=(m:number,n=0)=>pt(...stroll(m,n))
export const climbs=[
  [115,29.3],[212,26.8],[317,25.9],[394,26.9],[509,27],[614,25.9],
  [714,28],[790,24],[993,21.5],[1063,21.2]
]
export const slopes=climbs.map(([m,d])=>[
  walkAt(m,-1),walkAt(m,5),walkAt(m-3,d*.529),walkAt(m-12,d)
])
export const promenadeSpurs:P[][]=[
  [walkAt(89),[-754,161],[-763,171],[-788,176]],
  [walkAt(142),[-713,174],[-728,190],[-744,191],[-763,171]],
  [walkAt(263),[-576,222],[-572,231],[-559,249],[-546,262]],
  [walkAt(317),[-552,253],[-546,262],mill.point(0,-12.71)],
  [walkAt(404),[-493,313],[-521,316],[-528.71,315.374],[-543,304],[-552,290],mill.point(-12,1)],
  [[-521,316],[-542,328],[-558,352]],
  [walkAt(692),[-319,515],[-324,520]],
  [[-584,278],mill.point(.14,9.87),mill.point(.27,5)],
  [[-584,278],[-581,292],[-567,297],[-552,290]],
  [[-552,253],[-566,248],[-582,248],[-588,258],[-584,278]]
]
export const voldTrees:Grove[]=[]
const r=random(18341120)
function tree(at:P,s:number){
  voldTrees.push({at,scale:s*(.915+r()*.185),height:s*(.986+r()*.226)})
}
for(let m=57;m<walkLength-38;m+=9.357){
  if(climbs.some(([s])=>Math.abs(s-m)<6.17))continue
  if(m>250&&m<342||m>399&&m<409||m>684&&m<698||m>960&&m<1044)continue
  if(m>840&&m<954||r()>.123)tree(walkAt(m,-3.512-r()*.513),1.277+r()*.63)
  if(m>588&&m<757||m>864&&m<937||r()<.107)continue
  tree(walkAt(m+.871,3.447+r()*.477),1.36+r()*.67)
}
for(const [x,z,s] of [
  [-785,156,1.3],[-780,153,1.12],[-789,165,1.53],[-794,171,1.23],[-757,174,1.077],
  [-746,175,1.512],[-738,170,1.21],[-714,196,1.487],[-703,192,1.622],[-716,189,.98],
  [-639,185,1.45],[-577,244,1.354],[-585,246,1.27],[-591,272,1.564],[-509,281,1.635],
  [-499,286,1.246],[-496,304,1.447],[-488,311,.955],[-525,303,1.336],
  [-553,327,1.632],[-559,322,1.473],[-566,325,1.328],[-553,318,.879],[-566,342,.916],
  [-511,339,1.35],[-503,349,1.517],[-511,353,1.251],[-524,345,1.668],
  [-492,333,1.63],[-480,340,1.318],[-480,317,1.518],[-467,327,1.124],
  [-315,491,1.226],[-292,493,1.621],[-235,485,1.319],
  [-50.713,634,1.425],[-43.37,641.61,1.222],[-20,649,1.588],[-36.81,671,1.402],
  [-44.4,663.5,1.226],[-66,660,1.319],[-52,673,1.371]
])tree([x,z],s)
