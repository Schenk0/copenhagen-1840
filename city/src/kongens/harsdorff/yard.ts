import {along,dist,type P} from '../../geometry'
import {pierce} from '../../holmen/stonework'
import {elevation,onDuty,rows} from '../../holmen/yard/exterior'
import {rectangle} from '../../holmen/yard/plan'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {dormer,pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {bend,eave,entry,front,offset,opening,returnWall,run,small,south,span,width} from './plan'

const p=front.point
const tile=0x594e43

function face(work:YardWork,a:P,b:P,frontage:boolean,clear=false){
  const w=dist(a,b),f=along(a,b)
  const bays=!clear?rows(w,Math.max(1,Math.round(w/2.344)),[[.967,1.976],[4.574,2.573],[9.037,1.867]],1.147):[]
  if(!clear&&w>4.621){
    const i=frontage?1:0
    bays[i]={...bays[i],type:'door',w:1.381,h:2.368,y:.322,tone:0x4c463a}
  }
  elevation(work,f,w,{paint:frontage?0xc6aa78:0xc2b291,eave,drain:!clear&&w>6,sash:0xbeb092},bays)
}

export function roofs(work:YardWork){
  const {body}=work
  const [big,little]=south
  const stack=pitched(body,rectangle(front,-bend,small,-offset,-13.183),eave,4.873,tile,.247)
  for(const u of [.029,.401,.638,.958])stack(u,0xb1a283,.871)
  for(let i=0;i<3;i++)dormer(body,front,width+2.886+i*4.011,eave+.146,-offset-.217,6821+i,true,tile)
  const hip=pitched(body,[big[7],big[8],big[9],big[6]],eave,3.911,0x84452e)
  hip(.06)
  const returnStack=pitched(body,rectangle(returnWall,0,span,0,-9.173),eave,4.584,tile,.313)
  returnStack(.327,0xbeaa91,.834)
  const side=pitched(body,[little[0],little[6],little[5],little[3]],eave,3.216,0x89482f,.195)
  side(.527)
  for(const i of [4,5,6,7,8,9])face(work,big[i],big[i+1],true,i===4||i===6||i===7)
  for(const i of [2,3,4,5,6,7])face(work,little[i],little[(i+1)%little.length],i<5,i===5)
  const back=along(entry[2],entry[3])
  pierce(body.get('render'),back,0,opening.w,opening.h,eave,[],0xc2aa7e)
  for(const u of [-bend+.14,small-.263,width+.243,-.137]){
    const f=front.pos
    const n=.107-offset
    rod(body.iron,0x685544,f(u,.216,n),f(u,eave-.412,n),.055,9)
    rod(body.iron,0x685544,f(u,eave-.412,n),f(u,eave-.177,n+.244),.059,9)
    for(let i=0;i<5;i++){
      const y=.937+2.564*i
      body.iron.box(0x413b32,front,u,y,n-.029,.134,.061,.137)
    }
  }
}

export function callers(){
  const q=returnWall.point
  onDuty(p(width+8.267,.925-offset),p(width+6.701,.064),6,'talk')
  onDuty(p(width+6.701,.064),p(width+8.267,.925-offset),5,'watch')
  onDuty(q(opening.x-1.947,1.764),q(opening.x-1.227,9.054),10,'wait')
  const put=dress(front)
  put('stool',13.938,0,-17.514,-.24)
  onDuty(p(13.938,-17.514),p(9.43,-19.12),3,'draw')
  onDuty(p(13.491,-16.172),p(13.938,-17.515),19,'watch')
  const wash=dress(returnWall)
  for(const s of sides)wash('cask',opening.x+s*2.347,.003,-run-2.611,.321,.891)
}
