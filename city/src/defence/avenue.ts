import {dist,random,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import {type Grove} from '../rosenborg/walks'
import {avenue,stroll,walkLength} from './site'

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
  {name:'Lille Kongens Mølle',at:[16.682,836.53],start:.536,period:0,post:true}
]

export const climbs=[78,209,420,593,724,861,1008,1179]
const tributary=(m:number)=>[stroll(m,-2),stroll(m,4.2),stroll(m-2.7,8.3),stroll(m-6.1,17.1),stroll(m-8.5,23.8)]
export const paths:{points:P[];width:number}[]=[
  {points:avenue,width:5.173},
  ...climbs.map(m=>({points:tributary(m),width:m===420?2.387:3.34}))
]
export const spurs=[161,403,694,948,1193,1244]
for(const [i,{at:[u,n]}] of mills.entries()){
  const m=spurs[i]
  paths.push({points:[stroll(m-2),stroll(m,-6.183),[u+13.97,n-2.379],[u+1.516,n-.914]],width:3.276})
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
