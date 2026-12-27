import {along,dist,type Frame,type P} from '../geometry'
import {cornice,legend,sash,shutters,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {dress} from '../models'
import {morning} from '../nyhavn/academy/casements'
import {pierced,recess,type Hole} from '../palace/masonry'
import {glass,mezzanine} from '../windows'
import type {YardWork} from '../wing'
import {ash,base,chalk,eave,ledge,plaster,portico,rustication} from './order'
import {bend,front,length,plan,side,span} from './plan'

const ivory=0xdedbc3,wood=0x465147,panel=0x3e463a
const tiers=[[3.792,2.104],[7.914,2.663],[12.042,1.103]]
export const pier=3.741
const belt:P[]=[[-.169,-.067],[-.154,.093],[-.098,.177],[.023,.202],[.05,-.06]]

function door({body,trim}:YardWork,f:Frame,o:Hole){
  const {x,y,w,h}=o
  recess(body.stone,f,o,0x897663,.254)
  body.stone.box(ash,f,x,y*.5,-.041,w+.176,y,.409)
  for(const s of sides){
    const u=x+w*.247*s
    body.wood.box(panel,f,u,y+h*.5,-.203,w*.496,h,.078)
    for(const [dy,height] of [[.458,.572],[1.435,1.122]])
      raised(trim.wood,wood,f,u,y+dy,-.166,w*.389,height,.045,.02)
    trim.wood.box(wood,f,x+s*w*.5,y+h/2,-.164,.093,h,.168)
  }
  trim.wood.box(wood,f,x,y+1.169,-.135,.059,2.338,.065)
  const p=f.pos
  rod(trim.iron,0xbd8b44,p(x+.103,1.125,-.164),p(x+.103,1.125,-.038),.041,9)
  const top=y+h,bar=y+2.181
  glass(body.panes,ivory,21,p(x-w/2,bar,-.139),p(x-w/2,top,-.139),
    p(x+w/2,top,-.139),p(x+w/2,bar,-.139),mezzanine)
  for(const row of [bar,top])trim.wood.box(wood,f,x,row,-.092,w+.09,.117,.141)
  for(const a of [-1,0,1])trim.wood.box(wood,f,x+a*w*.257,(bar+top)*.5,-.1,.041,top-bar,.049)
}

function face(work:YardWork,f:Frame,w:number,id:number,bays:number,entrance=-1){
  const {body,trim}=work
  const ordered=bays>0,turn=bays<0
  const upper:Hole[]=[],lower:Hole[]=[]
  const count=Math.max(1,bays)
  for(let i=0;i<count;i++){
    const x=ordered?.568+(w-1.136)*(i+.5)/count:w*.5
    for(const [j,[y,h]] of tiers.entries()){
      const o={x,y,h,w:j===2?1.189:1.291}
      upper.push(o)
      const key=id+7*i+j
      if(j!==2&&ordered&&key%9===1){
        recess(body.stone,f,o,ash,.203)
        morning(work,f,o,key,wood)
      }else sash(body,trim,f,{x,y,h,width:o.w,frame:j===2?wood:ivory,small:false,id:key})
    }
    const entry=i===entrance||turn
    const width=entry?1.279:ordered?1.298:1.774
    const o={x,y:entry?.132:.947,h:entry?2.611:1.589,w:width}
    lower.push(o)
    if(entry)door(work,f,o)
    else{
      sash(body,trim,f,{x,y:o.y,width,h:o.h,frame:wood,id:id+121+i,small:false})
      if(!ordered)shutters(trim,f,x,o.y,width,o.h,0x726952)
    }
  }
  pierced(body.get('render'),f,w,ordered?base:plaster,ledge,lower)
  pierced(body.get('render'),f,w,plaster,eave,upper,ledge)
  course(body.stone,chalk,f,-.047,w+.047,ledge,belt)
  if(ordered){
    portico(work,f,w,bays)
    rustication(work,f,w,lower)
  }else cornice(body,f,w,eave,chalk)
  body.stone.box(0x918270,f,w/2,.117,-.006,w,.228,.045)
}

export function elevations(work:YardWork){
  const {body,trim}=work
  const {b,c,d,e,f,h,r,l}=plan
  face(work,front,length,135,6,3)
  const sideWing=along(side.point(pier,0),h)
  face(work,sideWing,span-pier,211,1,0)
  face(work,side,pier,231,0)
  face(work,along(c,d),dist(c,d),244,0)
  const joints=[b,c,d,e,f,...bend.slice(1)]
  for(let j=0;j<joints.length-1;j++){
    if(j===1)continue
    const a=joints[j],z=joints[j+1]
    const axis=along(a,z),w=dist(a,z)
    if(a===bend[5]){
      face(work,axis,w,263,-1)
      legend(trim,axis,w*.5,2.976,.115,1.566,.313,['Nº 135'],true)
    }else{
      wall(body.get('render'),plaster,axis,0,w,-.062,eave)
      course(body.stone,chalk,axis,-.037,w+.037,ledge,belt)
      cornice(body,axis,w,eave,chalk)
      body.stone.box(0x918270,axis,w/2,.117,-.006,w,.228,.045)
    }
  }
  // The return projects beyond the two lower coach gates.
  for(const [a,z] of [[h,r],[r,l]]){
    const u=along(a,z),w=dist(a,z)
    wall(body.get('render'),plaster,u,0,w,-.109,6.53)
    cornice(body,u,w,6.53,chalk)
  }
  const shop=along(c,d)
  legend(trim,front,.568+(length-1.136)*3.5/6,2.96,.102,2.229,.394,['Fr. TUTEIN & COMP.'])
  dress(shop)('sconce',.131,2.284,.069,0,.874)
  for(const [wall,x] of [[front,.204],[side,span-.177]] as const){
    rod(trim.iron,0x675a4b,wall.pos(x,.081,.345),wall.pos(x,eave,.345),.062,9)
    for(let i=0;i<8;i++)trim.iron.box(0x564738,wall,x,.394+1.95*i,.293,.156,.041,.217)
  }
}
