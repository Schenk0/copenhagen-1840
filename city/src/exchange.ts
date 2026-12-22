import {bazaar} from "./arcade"
import {meeting} from "./meeting"
import {auction} from './saleroom'
import {tradingFloor} from './bourseInside'
import * as T from 'three'
import { frame,type Frame } from './geometry'
import { Work,wall,sides,shifted,archFace,bead } from './mason'
import {course,rod,raised} from './moulding'
import {light,cargoDoor,herm,shield,curl,ashlar,cream,umber,red,sill} from './renaissance'
import {pediment} from './order'
import {dress} from './models'
import {type YardWork} from './wing'
import {bay as spacing,bourse,exchangeAxis,westEnd,eastEnd} from './boursePlan'
import {lantern} from './bourseTower'
import {endWall} from './bourseEnds'
import {approach} from './ramp'

const metal=0x75797c
const eave=10.034, ridge=18.855


function warehouse(work:YardWork,f:Frame,door:boolean,index:number){
  const {body,trim}=work
  const side=body.get('red')
  const core=body.stone
  const w=spacing*.5
  const x=.675
  const higher=door?2.819:.629
  const header=4.022
  for(const s of sides){
    const l=s<0?-w:x,r=s<0?-x:w
    wall(core,umber,f,l,r,-.09,.458)
    wall(core,ashlar,f,l,r,.458,1.781)
    wall(side,red,f,l,r,1.781,4.812)
    wall(side,red,f,l,r,4.812,9.713)
    course(core,cream,f,l,r,1.681,sill)
    for(const y of [.271,.96,1.481])wall(trim.stone,0x897666,f,l,r,y,y+.014,.008)
    for(const y of [2.651,3.463,6.426,8.107]){
      wall(trim.stone,ashlar,f,l,r,y,y+.13,.009)
    }
  }
  wall(side,red,f,-x,x,header,5.334)
  wall(side,red,f,-x,x,9.269,9.713)
  if(door){
    cargoDoor(work,f,0,1.337,1.917,index%3===0?0x514132:0x544d3c)
    wall(core,ashlar,f,-x,x,2.58,higher,.006)
  }else{
    wall(core,umber,f,-x,x,-.095,higher)
  }
  light(work,f,0,higher,2*x,header-higher,773+index*5,door?1:2)
  light(work,f,0,5.334,2*x,9.269-5.334,1678+index*5,3,Math.abs(index%40-19)<=18)
  // Below the triangular cap is a small sandstone mask.
  pediment(trim,f,0,header+.093,.078,.953,.362,cream)
  raised(trim.stone,ashlar,f,0,4.256,.11,.203,.212,.12,.038)
  trim.stone.post(cream,f.point(0,.229),4.193,4.294,.037,.056)
  for(const t of [-1,1])trim.stone.box(umber,f,t*.048,4.297,.231,.032,.011,.029)
  herm(work,f,-w,5.101,4.511,index)
  herm(work,f,-w,1.787,2.731,index+1)
  trim.stone.box(cream,f,-w,4.935,.105,.549,.219,.248)
  for(const q of [-1,1]) {
    const x=q*.99
    rod(trim.stone,cream,f.pos(x,4.928,.037),f.pos(x,4.928,.173),.112,9)
  }
}

function louvres(work:YardWork,f:Frame,x:number,h:number,w:number,rise:number){
  const {body,trim}=work
  const r=w*.5,core=body.stone
  const top=archFace(f,x,h+rise-r,r,r)
  wall(body.wood,0x302a23,f,x-r,x+r,h,h+rise-r,.062)
  for(let i=0;i<12;i++){
    body.wood.tri(0x302a23,f.pos(x,h+rise-r,.064),top(i*Math.PI/12,0,.064),top((i+1)*Math.PI/12,0,.064))
  }
  bead(core,ashlar,top,0,.047,.124,11)
  for(const s of sides){
    core.box(ashlar,f,x+s*(r+.048),h+(rise-r)*.5,.053,.138,rise-r,.172)
    trim.stone.box(cream,f,x+s*(r+.048),h+rise-r,.127,.225,.161,.189)
  }
  course(core,cream,f,x-r-.172,x+r+.172,h,sill)
  for(let j=0;j<10;j++){
    trim.wood.box(0x453526,f,x,h+(rise-r)*(j+.53)/10,.092,w,.079,.081)
  }
}

function dormer(work:YardWork,f:Frame,big:boolean,high:number,index:number){
  const {body,trim}=work
  const w=big?4.493:1.591
  const p=f.pos
  const brick=body.get('red')
  const courses=big?[w,3.117,2.074,1.24]:[w,1.167,.879,.514]
  const e=high+3.474
  wall(brick,red,f,-w,w,high,e)
  if(big){
    for(const x of [-2.782,2.782]){
      // Square side lights sit to each side of the arched hoist.
      const surface=shifted(f,x,.134)
      light(work,surface,0,high+.794,1.203,1.876,3218+index+Math.round(x),2)
    }
  }
  louvres(work,f,0,high+.728,1.108,2.201)
  louvres(work,f,0,e+.336,.912,1.971)
  for(const s of sides){
    const x=w*s
    brick.tri(red,p(x,high-.066,.011),p(x,e,.011),p(x,e,-3.913))
    // Valley running into the main lead roof.
    for(const [a,b] of [[0,3.715],[3.715,9.63]]){
      const base=(n:number)=>Math.max(e,eave+(ridge-eave)*(n/9.5))
      const half=(n:number)=>Math.max(.018,(ridge-base(n))*w/(ridge-e))
      const z=big?0:.428
      body.get('sheet').quad(metal,p(s*half(a),base(a),-a+.095),p(0,ridge-z,-a+.095),
        p(0,ridge-z,-b+.095),p(s*half(b),base(b),-b+.095),b-a,Math.hypot(w,ridge-e))
    }
    for(let i=0;i<6;i++)body.stone.box(ashlar,f,x-s*.106,high+(i+.5)*.568,.04,
       i%2?.269:.442,.559,.183)
  }
  const peak=ridge+.627
  const heights=[e,e+2.298,e+3.727,e+4.758,peak]
  for(let i=0;i<4;i++){
    const a=heights[i],b=heights[i+1],half=courses[i]
    body.get('red').box(red,f,0,(a+b)*.5,-.177,half*2,b-a+.011,.395)
    course(body.stone,cream,f,-half-.079,half+.079,a,sill)
    for(const s of sides){
      const x=s*half
      body.stone.box(ashlar,f,x,(a+b)*.5,.008,.154,b-a,.509)
      if(i){
        const r=(courses[i-1]-half)*.438
        const u=(half+r)*s
        rod(body.stone,ashlar,p(u,a+r,-.177),p(u,a+r,.077),r,10)
        curl(trim,f,u,a+r,.101,s,r)
      }
    }
  }
  shield(trim,f,0,e+2.986,.046,1.391,.859)
  const stone=body.stone
  stone.post(ashlar,f.point(0,-.076),peak-.154,peak+.096,.591,.294,9)
  stone.post(cream,f.point(0,-.076),peak+.027,peak+.409,.161,.287,9)
  stone.post(cream,f.point(0,-.076),peak+.409,peak+.71,.287,.021,9)
  dress(f)('urn',0,peak+.012,-.071,0,1.307)
}

function avenue(parent:T.Group,body:Work,north:boolean){
  const a=exchangeAxis
  const s=north?1:-1
  const f=frame(a.point(0,9.5*s),a.dx*s,a.dz*s)
  const face=north?'Børsgade':'Slotsholmsgade'
  const low=body.get('red')
  const edge=spacing*19.5
  for(const side of sides){
    const l=side>0?edge:-63,r=side>0?63:-edge
    wall(low,red,f,l,r,-.079,eave)
    body.stone.box(ashlar,f,side*62.866,5.002,.016,.271,10.122,.317)
    for(let i=0;i<9;i++){
      body.stone.box(cream,f,62.749*side,.59+i*1.097,.045,.528,.152,.246)
    }
  }
  body.stone.box(ashlar,f,0,4.855,.063,126.257,.458,.274)
  for(const h of [4.746,5.209,eave-.407,eave-.114]){
    course(body.stone,cream,f,-63.181,63.181,h,sill)
  }
  body.stone.box(umber,f,0,eave-.221,.033,126.059,.489,.194)
  const {pos}=f
  const roof=body.get('sheet')
  roof.quad(metal,pos(-63,eave,.187),pos(-63,ridge,-9.5),pos(63,ridge,-9.5),pos(63,eave,.187),
    126,Math.hypot(9.687,ridge-eave))
  for(let j=0;j<5;j++){
    const trim=new Work()
    for(let i=j*8;i<Math.min(39,j*8+8);i++){
      const x=(i-19)*spacing
      const facade=shifted(f,x,0)
      warehouse({body,trim},facade,i%2===0,i+40*(north?0:1))
    }
    trim.finish(parent,face+' bays '+j,f.point(spacing*(j-2)*8,0),47)
  }
  const trim=new Work()
  // The repeated little south gables were added with the later copper roof.
  const positions=north?[-17,-13,-9,-5,0,5,9,13,17]:[0]
  for(const i of positions){
    const x=i*spacing
    dormer({body,trim},shifted(f,x,.041),north&&i===0,eave,i+41)
  }
  if(north)for(let i=-16;i<=16;i+=4){
    const x=i*spacing+.52
    if(Math.abs(x)<4.51)continue
    body.iron.quad(0x514739,pos(x-.497,12,-1.876),pos(x-.497,12.911,-2.899),
      pos(x+.497,12.911,-2.899),pos(x+.497,12,-1.876))
  }
  trim.finish(parent,face+' roof carving',f.point(0,0),139)
}

export function exchange(){
  const parent=new T.Group()
  const body=new Work()
  avenue(parent,body,true)
  avenue(parent,body,false)
  for(const f of [westEnd,eastEnd]){
    const trim=new Work()
    endWall({body,trim},f,f===westEnd,eave)
    trim.finish(parent,'Børsen gable',f.point(0,0),102)
  }
  const crown=new Work()
  lantern(body,crown)
  crown.finish(parent,'Børsen lantern',bourse,245)
  body.finish(parent,'Børsen 1840',bourse,691)
  approach(parent)
  const rooms=new T.Group()
  tradingFloor(rooms)
  auction(rooms)
  meeting(rooms)
  bazaar(rooms)
  parent.add(rooms)
  // Populate the depth buffer from the room around the eye before
  // lighting the city behind it. The exterior wins outside the doors.
  return {
    group:parent,
    enter(inside:boolean){
      for(const fixture of rooms.children)fixture.renderOrder=inside?-2:1
    }
  }
}
