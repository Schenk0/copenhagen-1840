import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,floor,theatre,wheel} from './plan'
import {cherry,oxblood,table,walnut} from './room'
import {brass,green,ink,ivory} from './street'

const {sin,cos,PI}=Math
export const gilding=0xe6b659
export const stage=shifted(axis,theatre.x,-theatre.d)
const half=theatre.w/2,deep=theatre.back-theatre.d
export const sky={h:.836,w:theatre.w-.093,y:table+.484,n:.032-deep}

// Three swags just below the cornice. The edge of the painted board
// follows the scallops, with a bright line of passementerie below.
function curtain({body,trim}:YardWork){
  const p=stage.pos
  for(const s of [-1,0,1]){
    const fold=(i:number,top:boolean)=>{
      const u=i/16
      const x=.469*(s+u-.5),h=top?.993:.922-(s?.093:.081)*sin(u*PI)
      return p(x,table+h,.045+.012*sin(6*PI*u))
    }
    for(let i=0;i<16;i++){
      const colour=[0x752324,0xb03d2e,0x9b2b26,0x822327][i%4]
      body.wood.quad(colour,fold(i,false),fold(i,true),fold(i+1,true),fold(i+1,false))
      rod(trim.iron,gilding,fold(i,false),fold(i+1,false),.006,4)
    }
  }
  for(const s of sides){
    const u=s*.237
    rod(trim.iron,brass,p(u,table+.913,.063),p(u,table+.847,.063),.004,4)
    turnings(trim.iron,gilding,stage,u,.061,[[table+.811,.013],[table+.842,.006],[table+.852,.011],[table+.861,0]],6)
  }
}

// The backdrop stands free of the proscenium. Daylight enters through
// the open top between the fixed ranks and the sliding ship.
export function proscenium(work:YardWork){
  const {body,trim}=work,p=stage.pos
  body.wood.box(walnut,stage,0,table+.044,-deep/2,theatre.w,.084,deep)
  body.wood.box(ink,stage,0,sky.y,-deep+.018,theatre.w-.062,sky.h,.018)
  for(const h of [.058,.934]){
    body.wood.box(oxblood,stage,0,table+h,.015,theatre.w+.027,.124,.097)
    for(const s of sides)trim.iron.box(brass,stage,0,table+h+.047*s,.069,theatre.w+.036,.007,.012)
  }
  course(body.wood,ink,stage,-half-.039,half+.039,table+.983,[[-.017,.061],[-.003,.094],[.009,.095],[.016,.082],[.04,.088],[.044,-.046]])
  for(const s of sides){
    const x=(half-.074)*s
    body.wood.box(oxblood,stage,x,table+.49,-.003,.154,.912,.085)
    body.wood.box(green,stage,s*(half-.021),table+.491,-deep/2,.035,.831,deep)
    body.wood.box(walnut,stage,x,table+.874,-deep/2,.033,.052,deep)
    turnings(trim.wood,ivory,stage,x,.049,[
      [table+.114,.061],[table+.147,.061],[table+.18,.042],[table+.77,.036],
      [table+.806,.048],[table+.835,.054],[table+.854,.069]
    ],10)
    for(const h of [.142,.182,.788,.841]){
      trim.iron.post(gilding,stage.point(x,.049),table+h,table+h+.013,.055)
    }
    for(const h of [.075,.903]){
      raised(trim.wood,green,stage,x,table+h,.063,.149,.124,.058,.009)
      sphere(trim.iron,gilding,stage,x,table+h,.126,.026,7)
    }
    for(const u of [.291,.566,.766]){
      const high=u>.6?.086:.052
      turnings(trim.iron,brass,stage,s*u,.019,[
        [table+1.024,.026],[table+1.055,.019],[table+1.061,.026],[table+1.054+high,0]
      ],7)
    }
  }
  const crest=table+1.062
  sphere(trim.iron,brass,stage,0,crest,.029,.064,12)
  for(let i=0;i<=18;i++){
    const a=PI*i/18
    const radius=i%2?.131:.174
    const at=(t:number,d:number)=>p(cos(t)*d,crest+sin(t)*d,.045)
    trim.iron.tri(gilding,at(a-.057,.051),at(a,radius),at(a+.057,.051))
  }
  for(let j=0;j<5;j++){
    const n=-.065-.068*j
    body.wood.box(cherry,stage,0,table+.102,n,1.601,.062,.025)
  }
  // Bearing block and the shaft carrying the small eccentric wheel.
  const x=wheel.x,y=wheel.y+floor,n=-wheel.d
  body.wood.box(walnut,axis,x,table+.121,n-.05,.144,.239,.134)
  rod(body.iron,brass,axis.pos(x,y,n-.154),axis.pos(x,y,n+.068),.035,9)
  body.wood.box(cherry,axis,x+.194,table+.093,n-.049,.537,.069,.154)
  curtain(work)
}
