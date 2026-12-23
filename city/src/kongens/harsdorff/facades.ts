import {through} from '../../archway'
import {along,type Frame} from '../../geometry'
import {doorLeaf,pierce} from '../../holmen/stonework'
import {archFace,bead,cornice,sash,shifted,sides,wall} from '../../mason'
import {dress} from '../../models'
import {course,raised,rod} from '../../moulding'
import {pediment} from '../../order'
import {morning} from '../../nyhavn/academy/casements'
import {recess,type Hole} from '../../palace/masonry'
import {mezzanine,stateRoom} from '../../windows'
import type {YardWork} from '../../wing'
import {bend,eave,entry,front,middle,offset,opening,returnWall,rise,small,span,width} from './plan'

const chalk=0xf2dab0
const corn=0xf0dfbb,plaster=0xe2c393,stone=0xc6b290,wood=0xcbbea4
const tiers=[[1.426,1.787],[4.756,2.731],[8.982,2.074]]
const {sin,cos,PI}=Math

// On the central façade the Ionic bolsters face the street side-on.
// Five grooves end at round heads immediately under each bolster.
function order({body,trim}:YardWork,x:number){
  const f=front,p=f.pos,b=trim.stone
  const wheel=.484,neck=10.981
  body.stone.box(chalk,f,x,2.618,.132,1.049,4.786,.319)
  body.stone.box(corn,f,x,7.785,.073,.966,7.187,.221)
  body.stone.box(chalk,f,x,neck+.451,.141,1.321,.119,.598)
  body.stone.box(corn,f,x,neck+.089,.143,1.002,.379,.189)
  for(let i=-2;i<=2;i++){
    const u=x+i*.18
    const at=(j:number,t:number)=>{
      const h=sin(PI*j/7)
      return p(u+(j/7-.5)*.148,t<0?4.756:10.796+.079*h,.279-.066*h)
    }
    for(let j=0;j<7;j++){
      b.quad(corn,at(j,-1),at(j,1),at(j+1,1),at(j+1,-1))
      b.quad(chalk,at(j,1),p(u+(j/7-.5)*.148,10.951,.279),
        p(u+((j+1)/7-.5)*.148,10.951,.279),at(j+1,1))
    }
    for(const s of sides)b.box(corn,f,u+s*.081,7.852,.221,.016,6.212,.118)
  }
  for(const s of sides){
    b.box(chalk,f,x+s*.47,7.89,.187,.055,6.241,.196)
    for(let i=0;i<36;i++){
      const ang=i*PI/18
      const pt=(t:number,a:number)=>{
        const d=.137+.057*t**3
        return p(x+s*t*.548,neck+.221+d*sin(a),.259+d*cos(a))
      }
      b.quad(corn,pt(.07,ang),pt(1,ang),pt(1,ang+PI/18),pt(.07,ang+PI/18))
      if(i%2===0)rod(b,corn,pt(.075,ang),pt(.921,ang-.143),.012,5)
    }
    rod(b,chalk,p(x+s*.531,neck+.22,.259),p(x+s*.576,neck+.22,.259),.212,19)
    const curl=(i:number)=>{
      const a=i/32*PI*3.5,r=.179-.149*i/32
      return p(x+s*.592,neck+.218+r*sin(a),.256+r*cos(a))
    }
    for(let i=1;i<=32;i++)rod(b,corn,curl(i-1),curl(i),.028,6)
    for(let i=0;i<20;i++)b.tri(chalk,p(x+s*.578,neck+.219,.257),
      p(x+s*.578,neck+.219+.212*sin(i*.1*PI),.257+.212*cos(i*.1*PI)),
      p(x+s*.578,neck+.219+.212*sin((i+1)*.1*PI),.257+.212*cos((i+1)*.1*PI)))
  }
  for(const u of [-.118,-.031,.031,.118])rod(b,corn,p(x+u-.026,neck+.219,.259),p(x+u+.026,neck+.219,.259),.158,18)
  course(b,chalk,f,x-wheel,x+wheel,neck,[[-.114,.061],[-.103,.303],[-.032,.324],[-.012,.347],[.026,.344],[.027,-.03]])
}

function shallowArch({body,trim}:YardWork,f:Frame,x:number){
  const at=archFace(f,x,7.794,1.014,.463)
  for(let i=0;i<20;i++)body.stone.tri(chalk,f.pos(x,7.783,.127),at(i*PI/20,0,.127),at((i+1)*PI/20,0,.127))
  bead(body.stone,corn,at,0,.122,.098,23)
  bead(trim.stone,stone,at,.031,.209,.039,23)
  course(body.stone,chalk,f,x-1.153,x+1.153,7.763,[
    [-.117,-.038],[-.094,.109],[-.067,.181],[.02,.246],[.083,.252],[.094,-.032]
  ])
}

type Style='middle'|'outer'|'end'|'return'
function bays(work:YardWork,f:Frame,w:number,n:number,style:Style,seed:number){
  const {body,trim}=work
  const main=style==='middle',outer=style==='outer',wing=style==='return'
  const columns=Array.from({length:n},(_,i)=>main?middle+(i-1)*3.322:w*(i+.5)/n)
  const gate=wing&&f===returnWall
  const door={x:w*.5,y:.321,h:3.119,w:1.324}
  const windows=columns.flatMap((x,i)=>tiers.map(([y,h],j)=>({x,y,h,w:main?1.336:1.281,i,j})))
    .filter(({i,j})=>j||!(outer&&i===2||gate&&i===n-1))
  const holes:Hole[]=[...windows]
  if(outer)holes.push(door)
  if(gate)holes.push(opening)
  pierce(body.get(main?'whitewash':'render'),f,0,w,-.07,eave,holes,main?0xdec7a4:plaster)
  const edge=outer?[0,n-1]:style==='end'?[0]:[]
  for(const [i,{x,y,w,h,j,i:bay}] of windows.entries()){
    if(main&&j===1&&bay===0||outer&&j===2&&bay===3||gate&&j===1&&bay===2){
      const o={x,y,w,h}
      recess(body.stone,f,o,stone,.238)
      morning(work,f,o,seed+i,wood)
      body.stone.box(chalk,f,x,y-.066,-.017,w+.188,.136,.363)
      for(const s of sides)trim.stone.box(chalk,f,x+s*(w*.5+.068),y+h*.5,.014,.136,h+.133,.118)
      trim.stone.box(chalk,f,x,y+h+.044,.013,w+.258,.107,.116)
    }else sash(body,trim,f,{x,y,h,width:w,id:seed+i,room:j===1?stateRoom:mezzanine,frame:wood,trim:j===1||main?chalk:undefined})
  }
  for(const i of edge)shallowArch(work,f,columns[i])
  for(const [l,r] of gate?[[0,opening.x-opening.w/2]]:outer?[[0,door.x-.731],[door.x+.731,w]]:[[0,w]]){
    body.stone.box(0x9d8a71,f,(l+r)*.5,.294,.017,r-l,.656,.077)
    trim.stone.box(stone,f,(l+r)*.5,.619,.049,r-l,.091,.119)
  }
  for(const [i,x] of columns.entries()){
    if(outer&&i===2||gate&&i===n-1)continue
    body.stone.box(stone,f,x,.337,.061,1.339,.509,.073)
    body.wood.box(0x36312c,f,x,.322,.111,1.181,.383,.024)
    for(let j=-3;j<=3;j++)trim.iron.box(0x746c5d,f,x+j*.165,.321,.135,.021,.384,.024)
    if(main)continue
    const l=i*w/n,r=(i+1)*w/n
    if(!wing&&edge.includes(i)){
      for(const s of sides){
        body.stone.box(chalk,f,x+s*(w/n*.5-.141),7.798,.046,.276,7.61,.135)
      }
    }
    for(let j=0;j<8;j++){
      const h=.809+.412*j
      const skip=outer&&i===2||gate&&i===n-1||h>1.283&&h<3.343
      const side=gate&&i===n-1?1.251:.816
      for(const [u,v] of skip?[[l,x-side],[x+side,r]]:[[l,r]]){
        if(v>u)trim.stone.box(plaster,f,(u+v)*.5,h,.008,v-u,.377,.053)
      }
    }
  }
  if(outer){
    doorLeaf(work,f,door,.194,0x44483f)
    dress(f)('latch',door.x+.091,1.332,-.06)
    raised(body.stone,stone,f,door.x,3.669,.038,1.681,.396,.118,.032)
    course(body.stone,chalk,f,door.x-.982,door.x+.982,3.821,[[-.117,.01],[-.086,.16],[-.034,.23],[.091,.275],[.14,.278],[.142,-.033]])
    for(let j=0;j<2;j++)body.stone.box(0x9a8673,f,door.x,.081*(2-j),.093+.29*j,1.899+.13*j,.16*(2-j),.424)
  }
  if(gate)through(body,trim,{p:entry,gate:[opening.w/2,opening.w/2,opening.w]},opening.h-opening.rise,opening.rise,false,0x3e4b46)
  for(const h of [3.847,8.12]){
    body.stone.box(chalk,f,w*.5,h,.031,w,.177,.169)
    trim.stone.box(corn,f,w*.5,h+.081,.116,w,.053,.064)
  }
  cornice(body,f,w,eave-.066,corn,true)
}

export function portico(work:YardWork){
  const {body,trim}=work
  bays(work,front,width,3,'middle',6343)
  for(const s of [-1.5,-.5,.5,1.5])order(work,middle+s*3.322)
  const y=eave+.065
  pediment(body,front,middle,y,.212,middle+.157,rise,corn)
  for(const s of sides){
    const x=middle+(middle+.157)*s,p=front.pos
    for(let i=0;i<=15;i++)trim.stone.box(chalk,front,middle+i*.358*s,y+rise-i*.149-.084,.282,.112,.156,.198)
    body.stone.quad(0x6a5949,p(x,y+.079,.328),p(middle,y+rise+.191,.328),p(middle,y+rise+.191,-5.572),p(x,y+.079,-5.572))
    const left=s<0
    const f=along(front.point(left?0:width,left?-offset:0),front.point(left?0:width,left?0:-offset))
    wall(body.get('render'),plaster,f,0,offset,0,y+.024)
    cornice(body,f,offset,eave-.021,chalk)
  }
  bays(work,shifted(front,width,-offset),small-width,5,'outer',6358)
  bays(work,shifted(front,-bend,-offset),bend,1,'end',6422)
  bays(work,along(front.point(-bend,-8.529),front.point(-bend,-offset)),8.529-offset,2,'return',6467)
  bays(work,returnWall,span,4,'return',6481)
}
