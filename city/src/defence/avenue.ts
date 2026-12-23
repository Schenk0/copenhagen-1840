import {dist,random,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import {type Grove} from '../rosenborg/walks'
import {cross,half,nr} from '../gates/site'
import {avenue,stroll,walkLength,westWalk} from './site'

export type Mill={
  name:string
  at:P
  start:number
  period:number
  post?:boolean
}
export const mills:Mill[]=[
  {name:'Gothers Mølle',at:[-172.372,-233.625],start:.404,period:20.501},
  {name:'Rosenborg Mølle',at:[-174.641,1.396],start:1.021,period:17.456},
  {name:'Sølvgades Mølle',at:[-158.995,296.724],start:1.239,period:0},
  {name:'Stokhus Mølle',at:[-101.399,550.683],start:.181,period:16.732,post:true},
  {name:'Dronningens Mølle',at:[-12.361,797.42],start:.82,period:22.34},
  {name:'Lille Kongens Mølle',at:[16.682,836.53],start:.536,period:0,post:true},
  {name:'Ahlefeldts Mølle',at:[-174.391,-547.374],start:1.291,period:19.41},
  {name:'Ny Mølle',at:[-154.623,-815.547],start:.821,period:0},
  {name:'Sankt Peders Mølle',at:[-126.19,-1091.273],start:.631,period:18.326,post:true},
  {name:'Store Kongens Mølle',at:[6.349,-1116.733],start:.744,period:15.812}
]

export const climbs=[78,209,420,593,724,861,1008,1179]
export const westClimbs=[31,149,251,393,507,572,705,817]
const tributary=(m:number,walk=stroll)=>[walk(m,-2),walk(m,4.2),walk(m-2.7,8.3),walk(m-6.1,17.1),walk(m-8.5,23.8)]
export const paths:{points:P[];width:number}[]=[
  {points:avenue,width:5.173},
  ...climbs.map(m=>({points:tributary(m),width:m===420?2.387:3.34})),
  {points:westWalk.avenue,width:4.782},
  ...westClimbs.map(m=>({points:tributary(m,westWalk.stroll),width:3.31})),
  {points:[stroll(0),nr(half,cross),nr(-half,cross),westWalk.stroll(0)],width:3.12}
]
export const spurs=[161,403,694,948,1193,1244]
const westSpurs=[116,380,650,760]
for(const [i,{at:[u,n]}] of mills.entries()){
  const m=spurs[i]??westSpurs[i-spurs.length]
  const walk=i<spurs.length?stroll:westWalk.stroll
  const p=walk(m,-6.183)
  paths.push({points:[walk(m-2),p,[.307*p[0]+.693*u,.307*p[1]+.693*n-1.771],[u+1.516,n-.914]],width:3.276})
  const circuit=Array.from({length:21},(_,j):P=>{
    const a=2*Math.PI*j/20
    const radius=mills[i].post?6.463:8.556
    return [u+radius*Math.cos(a),n+radius*Math.sin(a)]
  })
  paths.push({points:circuit,width:2.331})
}

export const rows:Grove[]=[]
const r=random(42749)
for(const side of [-1,1]){
  for(let m=35.55;m<walkLength-22;m+=9.167){
    if(climbs.some(t=>Math.abs(t-m)<6.31)||spurs.some(t=>Math.abs(t-m)<10.3))continue
    if(m>387&&m<436||m>684&&m<710||m>1156&&m<1278||r()<.107)continue
    const [u,n]=stroll(m+.84*r(),side*(3.627+.437*r()))
    if(mills.some(t=>dist(t.at,[u,n])<20))continue
    rows.push({at:pt(u,n),scale:1.331+r()*.742,height:1.668+r()*.603})
  }
}


// Break the avenue at the two gates to Rosenborg. The opening and
// the sloping bank immediately below it frame Hansen’s print.
for(const [m,offset,scale,height] of [
  [390.63,3.719,1.88,2.218],[393.27,-4.169,1.59,1.75],
  [405.92,4.101,1.84,1.734],[411.873,-3.846,1.826,1.871],
  [415.182,4.042,1.445,1.354],[424.385,3.856,1.264,1.148],
  [426.218,-3.824,2.106,1.827],[433.731,3.968,1.627,1.645],
  [411.361,11.842,1.754,1.441],[427.377,11.581,1.887,1.972],
  [113.843,-22.165,1.257,1.409],[122.718,-13.549,1.489,1.281],
  [680.264,-12.861,1.539,1.472],[710.837,3.654,1.601,1.513],
  [1159.16,4.086,1.431,1.951],[1171.2,-4.632,1.677,1.813],
  [1202.6,-4.213,1.808,1.741],[1211.589,4.024,2.124,1.825],
  [1226.393,4.04,1.807,1.869],[1233.829,-4.277,1.834,1.725],
  [1254.325,4.196,1.851,1.887],[1267.078,-4.016,1.823,1.684]
])rows.push({at:pt(...stroll(m,offset)),scale,height})
for(const [u,n,scale] of [
  [-162,-271,1.81],[-184,-254,1.457],[-196,-249,1.714],[-187,-289,1.916],
  [-189,19,1.33],[-197,7,1.747],[-163,30,1.362],[-151,-24,1.538],[-200,-9,1.839],
  [-174,283,1.739],[-171,310,1.917],[-155,315,1.489],
  [-123,559,1.658],[-117,573,1.918],[-96,572,1.392],[-85,531,1.407],
  [-11,773,1.533],[15,788,1.529],[21,783,1.129],[34,845,1.853],[27,855,1.548]
])rows.push({at:pt(u,n),scale,height:scale*(.783+.294*r())})

for(const side of [-1,1]){
  for(let m=6;m<westWalk.walkLength-26;m+=8.839){
    if(westClimbs.some(t=>Math.abs(t-m)<6.17)||westSpurs.some(t=>Math.abs(t-m)<9.71)||r()<.094)continue
    const p=westWalk.stroll(m+.567*r(),side*(3.429+.335*r()))
    if(mills.some(t=>dist(t.at,p)<18))continue
    rows.push({at:pt(...p),scale:1.332+r()*.789,height:1.713+r()*.645})
  }
}

// The bank visible over the bridge was more heavily planted on the
// city side. Three slender trees stand out in Lund’s view over the ditch.
for(const [x,n,scale,height] of [
  [-9.148,-16,1.531,1.658],[-13.477,-21.793,1.261,1.251],[-25.113,-17.565,1.584,1.792],
  [17.849,-14.876,1.734,1.956],[29.456,-17.419,1.998,1.793],[38.582,-18.484,1.761,2.041],
  [24.144,-5.347,1.591,1.218],[-35.729,-6.741,1.907,1.514],
  [8.244,74.77,.432,1.883],[13.213,74.486,.493,2.122],[17.987,74.796,.503,1.94]
])rows.push({at:pt(...nr(x,n)),scale,height})

// Break up the long horizon behind the mills, retaining a clear circle
// for the sails and leaving the outer artillery faces comparatively bare.
for(const [u,n,scale] of [
  [-155,-507,2.073],[-158,-510,1.636],[-188,-524,1.428],[-194,-514,1.629],
  [-201,-525,1.761],[-196,-531,1.042],[-193,-542,.93],[-193,-567,1.858],
  [-191,-572,1.71],[-197,-571,1.938],[-194,-579,1.547],[-174,-569,1.127],
  [-171,-573,1.41],[-157,-574,1.699],[-153,-491,1.701],[-164,-500,1.628],
  [-167,-782,1.882],[-173,-784,1.577],[-174,-790,1.396],[-190,-796,1.139],
  [-194,-802,1.512],[-189,-818,1.162],[-175,-845,1.256],[-183,-849,2.04],
  [-190,-845,1.601],[-169,-852,1.887],[-167,-857,1.591],[-138,-840,1.351],
  [-127,-1062,1.743],[-132,-1061,1.726],[-137,-1065,1.291],[-156,-1088,1.695],
  [-153,-1097,.963],[-162,-1096,1.53],[-151,-1112,1.297],[-134,-1116,1.916],
  [-129,-1114,1.293],[-126,-1119,1.422],[-112,-1113,1.839],[-104,-1119,1.477],
  [-89,-1106,1.497],[-88,-1111,1.78],[-23,-1108,1.416],[-19,-1104,1.62],
  [28,-1119,1.229],[33,-1124,1.643],[41,-1126,1.837]
])rows.push({at:pt(u,n),scale,height:scale*(.827+.37*r())})
