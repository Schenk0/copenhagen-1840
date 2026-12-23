import {along,dist} from '../../geometry'
import {elevation,mansard,rows,stacks,type Bay} from '../../holmen/yard/exterior'
import {face} from '../../holmen/yard/plan'
import {cornice,shifted,sides,wall} from '../../mason'
import {course,rod} from '../../moulding'
import {balustrade} from '../../order'
import {dormer,pitched} from '../../pitched'
import type {YardWork} from '../../wing'
import {foyer,hall,theatre as f,wings} from './plan'

export const ochre=0xe1b57c, lime=0xeedeb9, stone=0xd6c19a, tile=0x544538
const lights=0x907c62,door=0x59432e
const tall=12.272

// Sterm shows the broader audience and stage block between the
// carriage entrances and a lower, narrower wing against the canal.
function audience(work:YardWork){
  const {body,trim}=work
  const side={eave:tall,paint:ochre,sash:lights,cap:lime,drain:true}
  for(const id of [0,2]){
    const {w,f:a}=face(hall,id)
    const lights=rows(w,11,[[3.616,5.509],[9.795,1.572]],1.536)
    const bays=rows(w,11,[[.673,2.211]],1.491)
    for(const i of [1,3,7,9])bays[i]={...bays[i],type:'door',w:1.829,h:2.842,y:.148,tone:door}
    elevation(work,a,w,side,[...bays,...lights])
    body.stone.box(lime,a,w*.5,3.187,.059,w,.169,.146)
    for(const {x} of lights.slice(0,11)){
      for(const h of [5.477,7.239])trim.wood.box(0x95816a,a,x,h,-.149,1.478,.098,.127)
    }
    for(const x of [w/3,2*w/3]){
      body.stone.box(stone,a,x,6.113,.13,.43,12.227,.271)
      body.stone.box(lime,a,x,11.816,.153,.568,.307,.308)
      body.stone.box(stone,a,x,3.184,.152,.492,.243,.319)
    }
  }
  for(const id of [1,3]){
    const {f:a,w}=face(hall,id)
    const bays:Bay[]=id===3?[]:rows(w,11,[[10.083,1.411]],1.263)
    elevation(work,a,w,{...side,drain:false},bays)
  }
  mansard(work,hall,tall,4.858,10.038,tile,6.198)
  stacks(work,hall,tall+10.038,[.422,.58],stone)
  for(const id of [0,1,2,3]){
    const {f:a,w}=face(hall,id)
    const t=shifted(a,0,-6.198)
    course(body.stone,0x765d46,t,5.997,w-5.997,tall+4.858,[
      [-.161,.153],[-.086,.316],[.026,.321],[.062,.224],[.117,.154],[.178,-.019]
    ])
    if(id===1)continue
    for(const x of [7.481,w-7.481])dormer(body,a,x,tall,-1.769,681+id,true,tile)
  }
}

function backstage(work:YardWork){
  const {body}=work
  const eave=8.706
  for(let i=1;i<4;i++){
    const a=foyer[i],b=foyer[(i+1)%4]
    const g=along(a,b),w=dist(a,b)
    const count=Math.floor(w/2.769)
    const bays=rows(w,count,[[.82,1.827],[3.457,2.114],[6.341,1.426]],1.328)
    if(i===3)bays[1]={...bays[1],type:'door',y:.198,h:2.412,tone:0x544132}
    elevation(work,g,w,{eave,paint:0xcfa474,sash:lights,drain:i!==2},bays)
  }
  pitched(body,foyer,eave,4.798,0x724532)(.81,0xcfac87)
}

function antechamber(work:YardWork){
  const {body,trim}=work
  for(const id of [1,3]){
    const {w,f:a}=face(wings,id)
    const bays=rows(w,3,[[.688,1.76],[3.928,3.919],[9.277,1.74]],1.348)
    bays[1]={...bays[1],type:'door',y:.143,h:2.348,tone:door}
    elevation(work,a,w,{eave:tall,paint:ochre,sash:lights,cap:lime},bays)
    balustrade(body,trim,a,w*.5,w-.106,.065,tall+.099,lime)
  }
  for(const s of sides){
    const l=s<0?-8.617:5.914,r=s<0?-5.914:8.617
    wall(body.get('render'),ochre,f,l,r,8.118,tall,-.126)
    const a=shifted(f,l,-.126)
    cornice(body,a,r-l,tall-.024,lime,true)
    balustrade(body,trim,a,(r-l)*.5,r-l,.011,tall+.117,lime)
    const p=f.point(s*8.617,-.126),q=f.point(s*8.617,-2.974)
    const side=along(s===1?p:q,s===1?q:p),w=dist(p,q)
    wall(body.get('render'),ochre,side,0,w,8.119,tall)
    cornice(body,side,w,tall-.024,lime,true)
    balustrade(body,trim,side,w*.5,w,.012,tall+.105,lime)
    for(const x of [5.915*s,8.589*s])body.stone.box(lime,f,x,tall+.567,-.111,.373,1.089,.37)
  }
  body.stone.box(0x807568,f,0,tall-.045,-5.793,17.245,.122,11.448)
  rod(body.iron,0x76644e,f.pos(-8.715,tall,-.089),f.pos(8.715,tall,-.089),.078)
}

export function playhouse(work:YardWork){
  audience(work)
  backstage(work)
  antechamber(work)
}
