import {along,frame,type Frame,type P,random} from '../geometry'
import type {Plan} from '../courts'
import {plots} from './site'

export const lake=along([-761,-1239],[-535,-1544])
export const point=lake.point
export const jetty=point(217,0)
export const jettyLength=7.92
export const jettyWidth=1.181
export const landingHeight=.093

export type Form='cottage'|'barn'|'inn'|'lodge'|'store'
export type Farm={
  f:Frame
  w:number
  d:number
  kind:Form
  p:Plan
  tone:number
}

export function homestead(f:Frame,x:number,n:number,w:number,d:number,angle:number,kind:Form,tone:number):Farm{
  const c=Math.cos(angle),s=Math.sin(angle)
  const front=frame(f.point(x,n),f.dx*c-f.dz*s,f.dx*s+f.dz*c)
  const a=front.point
  return {f:front,w,d,kind,tone,p:[a(-w*.5,d*.5),a(w*.5,d*.5),a(w*.5,-d*.5),a(-w*.5,-d*.5)]}
}

const r=random(1838)
const bleaching=[
  [-339,58],[-271,72],[-204,54],[-152,45],[-93,67],[-28,55],
  [41,71],[109,61],[168,52],[222,49],[281,61],[340,52],[398,56],[465,70],
  [532,54],[603,77],[681,69],[753,70],[831,72],[906,68]
]
export const strips=bleaching.map(([u,width],i)=>{
  const left=u-width/2,deep=198+r()*15
  const gap=r()*.643-.3
  const farm=homestead(lake,u-6.1,deep,13.4+r()*8.084,7.248, gap*.083,'cottage',i)
  const shed=homestead(lake,u+width*(i===7?.197:.29),deep-14.3,15.2+r()*9,6.127,Math.PI*.5+gap*.095,'barn',i)
  const buildings=i===4||i===11||i===16?[]:i%3===0?[farm]:[farm,shed]
  const waterside=i===3||i===8||i===13||i===18
  if(waterside)buildings.push(homestead(lake,u+7,36,13.663,6.66,Math.PI+gap*.217,'lodge',i))
  return {u,width,left,deep,buildings,i}
})

export const plotsAt=[
  -.341,0,.224,.414,.416,-.605,-.73,.491,.742,.887,.733,-1.341,.385,
  -.77,.181,.456,-.66,-.49,-.77,.554,.061,.24,-.7
]
export function estate(i:number){
  const [x,z]=plots[i]
  return frame([x,z],Math.cos(plotsAt[i]),Math.sin(plotsAt[i]))
}
export type Holding={name:string;id:number;frame:Frame;farms:Farm[]}
function group(id:number,name:string,...houses:[number,number,number,number,number,Form][]):Holding{
  const f=estate(id)
  return {id,name,frame:f,farms:houses.map(([x,n,w,d,a,form],i)=>
    homestead(f,x,n,w,d,a,form,id+i*2))}
}

// On the military side of the lakes very little could be built. Keep
// permanent houses on the far side of the causeway or on Amager.
export const properties=[
  group(5,'Nørrebroes Accisebod',[-4,8,11.44,6.41,Math.PI,'lodge'],[10,1,7.3,4.27,1.574,'store']),
  group(6,'Blegmandens Redskaber',[5,8,8.51,4.92,Math.PI,'store']),
  group(7,'Ved Peblingesøen',[18,24,16.3,7.56,Math.PI,'inn'],[-4,15,12.37,5.91,-1.63,'barn']),
  group(12,'Ved Sortedamssøen',[-8,20,14.313,7.17,Math.PI,'cottage'],[11,20,7.261,4.61,1.497,'store']),
  group(13,'Garnisonens Have',[5,17,14.121,7.612,Math.PI,'lodge'],[-16,4,13.33,6.37,-1.591,'barn']),
  group(16,'Udenfor Amagerport',[-17,18,19.65,7.567,Math.PI,'cottage'],
    [10,17.716,20.788,7.773,Math.PI,'cottage'],[30,6,16.94,8,1.472,'barn'],
    [-28,-6,16.805,6.347,-1.58,'store'],[13,-21,18.424,8.181,-.091,'barn']),
  group(17,'Ved Amager Landevei',[-12,6,14.2,7,-1.518,'cottage'],[14,6,18,7.337,1.522,'barn']),
  group(18,'Amagerhaverne',[4,10,19.374,6.941,Math.PI,'cottage'],[19,1,14.46,6.51,1.49,'store']),
  group(19,'Markskjulet',[0,0,9.273,4.841,.08,'store']),
  group(20,'Høladen',[14,0,16.641,7.784,.18,'barn']),
]

export function lakeCoordinates([x,z]:P):P{
  x-=lake.x
  z-=lake.z
  return [x*lake.dx+z*lake.dz,x*lake.dz-z*lake.dx]
}
