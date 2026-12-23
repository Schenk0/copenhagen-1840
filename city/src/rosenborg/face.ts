import type {Frame,P} from '../geometry'
import {arch,archFace,sash,shifted,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {stateRoom} from '../windows'
import type {Castle} from './lead'
import {faces} from './site'

export const red=0x994937,stone=0xb69b77,light=0xcfba97,shadow=0x6a5543
export const eave=14.221,ridge=21.684
const plinth=0x917563
export const levels=[2.19,6.32,10.69,14.833,18.943,22.991]
const cornice:P[]=[[-.117,-.026],[-.117,.111],[-.062,.146],[-.062,.18],[.006,.18],[.015,.113],[.089,.061],[.105,-.027]]

export function belt(w:Castle,f:Frame,span:number,y:number,high=false){
  const half=span/2
  if(high){
    course(w.body.stone,stone,f,-half-.085,half+.085,y,cornice)
    w.detail.stone.box(light,f,0,y-.187,.044,span+.11,.057,.105)
  }else w.body.stone.box(0xc39676,f,0,y,.003,span+.028,.08,.026)
}

function diamond({body,detail,relief}:Castle,f:Frame,x:number,top:number,half:number){
  const rise=half*.386,base=top+.106
  const p=f.pos
  body.stone.tri(stone,p(x-half,base,.111),p(x,base+rise,.111),p(x+half,base,.111))
  for(const s of faces){
    const u=x+half*s
    body.stone.tri(shadow,p(u,base,0),p(u,base,.111),p(x,base+rise,.111))
    body.stone.tri(shadow,p(u,base,0),p(x,base+rise,.111),p(x,base+rise,0))
    rod(body.stone,light,p(u+.041*s,base,.155),p(x,base+rise,.155),.069,5)
    rod(detail.stone,shadow,p(u,base-.061,.159),p(x,base+rise-.064,.159),.023)
    rod(detail.stone,stone,p(u+.051*s,base+.047,.206),p(x,base+rise+.053,.206),.035)
  }
  if(half<.68)return
  const t=base+rise*.414
  sphere(detail.stone,light,f,x,t,.172,.098,7,.122)
  sphere(relief.stone,stone,f,x,t+.055,.172,.113,9,.087)
  for(const s of faces){
    rod(relief.stone,shadow,p(x+s*.033,t+.006,.265),p(x+s*.081,t+.019,.233),.018,5)
    sphere(relief.stone,stone,f,x+s*.108,t+.017,.181,.036,6,.069)
    rod(relief.stone,light,p(x+s*.134,t,.161),p(x+s*.264,t-.043,.122),.036,5)
  }
  rod(relief.stone,light,p(x,t+.032,.256),p(x,t-.039,.295),.026,5)
}

export function lightwell(w:Castle,f:Frame,x:number,y:number,id:number,width=1.521,h=2.295,hat=true){
  sash(w.body,w.detail,f,{x,y,width,h,id,frame:0xb8a789,room:stateRoom,small:true})
  const m=w.body.stone,mid=y+h/2
  for(const s of faces){
    const u=x+s*(width*.5+.054)
    m.box(stone,f,u,mid,.005,.111,h+.134,.139)
    w.detail.stone.box(light,f,u+s*.041,mid,.081,.038,h+.085,.042)
    w.relief.stone.box(shadow,f,u-s*.061,mid,-.041,.051,h,.106)
  }
  m.box(0xab9275,f,x,mid,-.043,.093,h,.181)
  m.box(stone,f,x,y+h*.659,-.045,width,.09,.19)
  m.box(stone,f,x,y+h+.056,.039,width+.286,.121,.148)
  w.detail.stone.box(light,f,x,y+h+.094,.09,width+.369,.061,.14)
  if(hat)diamond(w,f,x,y+h,width*.5+.17)
}

function cellar(w:Castle,f:Frame,u:number,width:number){
  const b=w.body.stone
  const span=Math.min(.57,width*.39)
  const p=f.pos
  b.box(0x302b26,f,u,.604,-.204,span*2,.636,.033)
  for(const side of faces){
    const x=u+span*side
    b.quad(plinth,p(x,.293,-.216),p(x,.933,-.216),p(x,.933,.084),p(x,.293,.084))
    w.detail.stone.box(stone,f,u,.601+side*.336,.018,span*2+.181,.083,.237)
  }
  for(let i=-3;i<=3;i++)w.detail.iron.box(0x40372c,f,u+i*span*.266,.602,.025,.031,.627,.041)
  w.detail.iron.box(0x362f27,f,u,.631,.058,span*2,.046,.048)
}

export function gate(w:Castle,f:Frame,y:number,span:number){
  const top=y+2.344,spring=top-.435
  const at=archFace(f,0,spring,span*.5,.435)
  const c=0x393631
  const {wood}=w.body
  const p=f.pos
  wood.box(c,f,0,(y+spring)*.5,.034,span,spring-y,.079)
  for(let i=0;i<24;i++)wood.tri(c,p(0,spring,.079),at(i*Math.PI/24,0,.079),at((i+1)*Math.PI/24,0,.079))
  arch(w.body.stone,stone,at,0,.174,-.005,.224,11)
  for(const s of faces){
    const x=s*(span*.5+.086)
    raised(w.body.stone,stone,f,x,(spring+y)*.5,0,.186,spring-y,.205,.011)
    for(const [h,width,depth] of [[y+.121,.23,.234],[spring-.112,.102,.291],[spring-.039,.062,.326]]){
      w.detail.stone.box(light,f,x,h,.108,depth,width,.273)
    }
    for(let i=0;i<15;i++){
      const left=y+i*.131
      const start=Math.max(y,left-.203)
      const right=Math.min(spring,left+.37)
      rod(w.detail.wood,0x51483e,p(.021*s,start,.078),p(s*(span/2-.035),right,.078),.019,4)
    }
    w.detail.wood.box(c,f,s*.025,y+.942,.089,.056,1.888,.053)
  }
  raised(w.detail.stone,light,f,0,top+.128,.174,.307,.276,.164,.044)
  w.relief.iron.box(0x282620,f,.154,y+.916,.119,.131,.246,.042)
  sphere(w.detail.iron,0xa47741,f,.154,y+.93,.181,.061)
  w.body.stone.box(0x95816d,f,0,y+.045,.144,span+.391,.102,.39)
}

type Section={bays:number[];sills?:number[];quoin?:boolean;hatless?:boolean;lights?:number;vent?:boolean;face?:number}
// Stair, oriel and main ranges share the same ruled courses. Openings
// cut the wall, so the sandstone surrounds cast on the actual reveals.
export function elevation(w:Castle,f:Frame,span:number,top:number,section:Section){
  const {bays,sills=levels,quoin=true,hatless=false,lights=1.521,vent=true,face=red}=section
  const l=-span*.5,r=-l,low=1.038
  const fill=(a:number,b:number,y:number,h:number,foot=false)=>
    wall(foot?w.body.stone:w.body.get('red'),foot?plinth:face,f,a,b,y,h,foot?.073:0)
  if(vent){
    fill(l,r,-.09,.301,true)
    let last=l
    for(const u of bays){
      const size=Math.min(.57,lights*.39)
      fill(last,u-size,.301,.927,true)
      cellar(w,f,u,lights)
      last=u+size
    }
    fill(last,r,.301,.927,true)
    fill(l,r,.927,low,true)
  }else fill(l,r,-.09,low,true)
  course(w.body.stone,stone,f,l-.085,r+.085,low,cornice)
  let bottom=low
  const key=Math.abs(Math.round(f.x*3.42+f.z*1.52))
  for(const [i,y] of sills.entries()){
    if(y>=top-.864)break
    const h=Math.min(2.295,top-y-.341)
    fill(l,r,bottom,y)
    let last=l
    for(const [k,u] of bays.entries()){
      fill(last,u-lights*.5,y,y+h)
      lightwell(w,f,u,y,key+k+31*i,lights,h,!(hatless&&y+4.32>top))
      last=u+lights*.5
    }
    fill(last,r,y,y+h)
    bottom=y+h
  }
  fill(l,r,bottom,top)
  for(const y of [2.002,3.682,4.517,5.493,6.136,7.805,8.665,9.801,10.538,12.224,13.07,14.155,16.337,17.114,18.234,20.481,21.253,22.301,24.557,25.342,26.721]){
    if(y>=top-.18)continue
    if(!bays.length||!sills.some(h=>y>=h-.124&&y<=h+2.406)){
      belt(w,f,span,y,[5.493,9.801,14.155,18.234,22.301,26.721].includes(y))
      continue
    }
    let from=l
    for(const to of [...bays.map(x=>x-lights*.5),r]){
      if(to>from)belt(w,shifted(f,(from+to)/2,0),to-from,y)
      from=to+lights
    }
  }
  belt(w,f,span,top,true)
  if(!quoin)return
  for(const s of faces){
    const count=Math.ceil((top-1.11)/.361)
    for(let i=0;i<count;i++){
      const z=1.112+(top-1.112)*(i+.5)/count,width=i%2?.198:.396
      const shade=i%3?stone:0xac8865
      w.detail.stone.box(shade,f,(r-width/2+.011)*s,z,.011,width,(top-1.112)/count-.019,.053)
    }
  }
}
