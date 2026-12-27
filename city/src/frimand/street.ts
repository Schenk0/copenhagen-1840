import {joinery,surround} from '../entrances'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {glass} from '../windows'
import type {YardWork} from '../wing'
import {a,axis,b,bay,c,ceiling,common,e,entry,f,floor,notch,point,room,shopWindows,step,width} from './plan'

export const green=0x284539,brass=0xc98e39,ivory=0xf1dfbe,ink=0x2d2726
const jade=0x416456,ochre=0xc69966,eave=13.689,band=3.967
const upper=[{y:4.472,h:2.409},{y:7.791,h:2.138},{y:10.952,h:1.757}]
const door={x:entry.x,w:entry.w,y:0,h:entry.top}

// Two leaves folded back inside the jambs. The upper panes and fan of
// gilded spokes catch sunlight above the fascia of the little theatre.
function portal({body,trim}:YardWork){
  const {x,w,top,bar}=entry,tread=(step.end-step.start)/step.count
  recess(body.get('whitewash'),axis,door,ivory,room.front)
  for(let i=0;i<step.count;i++){
    const d=step.start+i*tread,h=floor*(i+1)/step.count
    body.stone.box(i?0x9a8d75:0x857663,axis,x,h/2-.022,-d-tread/2,w+.119,h+.044,tread+.004)
    course(trim.stone,0xb7a58d,axis,x-w/2-.057,x+w/2+.057,h,[
      [-.056,-d],[-.037,-d+.012],[-.008,-d+.011],[.002,-d-.008],[.002,-d-.157]
    ])
  }
  for(const s of sides){
    const u=x+s*(w/2-.049)
    body.wood.box(green,axis,u,(top+floor)/2,-.134,.099,top-floor,.373)
    trim.wood.box(ivory,axis,u+s*.077,(top+floor)/2,-room.front,.113,top-floor,.073)
    const open=along(point(u,.206),point(u-s*.02,1.116))
    leaf({body,trim},open,w/2-.063,floor+.015,bar-floor-.073,jade)
    for(const span of [.309,.587,.837])
      rod(trim.iron,brass,axis.pos(x,bar+.024,-.081),axis.pos(x+span*s,top-.021,-.081),.011,5)
  }
  body.wood.box(green,axis,x,bar,-.129,w,.099,.272)
  body.wood.box(green,axis,x,top-.034,-.121,w,.081,.254)
  body.get('crownGlass').quad(0xc8d7c8,axis.pos(x-w/2,bar,-.113),axis.pos(x-w/2,top,-.113),
    axis.pos(x+w/2,top,-.113),axis.pos(x+w/2,bar,-.113),4,1)
  body.wood.box(ink,axis,x,floor-.033,-.256,w,.066,.401)
  trim.iron.box(brass,axis,x,floor+.004,-.11,w,.009,.061)
}

// A projecting case is only as deep as the old shop bays. Keep its
// front lights clear of the picture sheets and the toys on their stands.
function window({body,trim}:YardWork,o:Hole){
  const {x,w,y,h}=o,p=axis.pos,l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,o,ivory,room.front)
  body.wood.box(green,axis,x,y-.112,.028,w+.114,.239,.539)
  body.wood.box(jade,axis,x,y+h+.035,.026,w+.153,.129,.564)
  for(const s of sides){
    const u=x+s*(w*.5-.038)
    body.wood.box(green,axis,u,y+h*.5,.221,.079,h,.132)
    body.wood.box(jade,axis,u,y+h*.5,-.102,.073,h,.075)
    body.get('crownGlass').quad(0xc8dbcd,p(u,y,-.101),p(u,y+h,-.101),p(u,y+h,.247),p(u,y,.247),1,4)
    for(let i=1;i<=3;i++)trim.wood.box(jade,axis,u,y+h*i/4,.061,.053,.027,.311)
  }
  const sill=y+h*.737
  for(const a of [y+.031,sill,y+h-.032])body.wood.box(green,axis,x,a,.221,w,.066,.131)
  for(let i=1;i<5;i++){
    const u=l+w*i/5
    trim.wood.box(jade,axis,u,y+h*.5,.241,.027,h,.041)
    if(i===2||i===3)trim.iron.box(brass,axis,u,y+h*.5,.266,.009,h,.012)
  }
  for(const z of [y+.787,y+1.179])trim.wood.box(green,axis,x,z,.23,w,.019,.033)
  body.get('crownGlass').quad(0xdde4db,p(l,y,.235),p(l,y+h,.235),p(r,y+h,.235),p(r,y,.235),5,4)
  course(trim.wood,jade,axis,l-.083,r+.083,y,[[-.102,.291],[-.081,.32],[-.067,.298],[-.034,.336],[.012,.331]])
  body.wood.box(ink,axis,x,.481,.024,1.26,.372,.042)
  for(let i=-5;i<=5;i++)trim.iron.box(0x584d39,axis,x+i*.112,.483,.064,.023,.383,.039)
  body.stone.box(0xbda280,axis,x,.705,.032,1.464,.093,.194)
}

function face(work:YardWork){
  const {body,trim}=work,render=body.get('render')
  const commonDoor={x:common.x,w:common.half*2,y:0,h:common.top}
  const roomOpenings=[...shopWindows,door]
  pierced(render,axis,width,ochre,band,[...roomOpenings,commonDoor])
  pierced(body.get('whitewash'),shifted(axis,room.left,-room.front),room.right-room.left,
    ivory,ceiling+.017,roomOpenings.map(o=>({...o,x:o.x-room.left})),floor-.058)
  portal(work)
  for(const o of shopWindows)window(work,o)
  const portalFrame={face:axis,entry:common,join:green,edge:ivory,seed:372}
  surround(body.wood,body.stone,portalFrame)
  joinery(trim.wood,trim.stone,trim.iron,portalFrame)
  for(const x of [0,bay,2*bay,3*bay,4*bay]){
    const u=x+.19*(x===0?1:0)
    body.wood.box(green,axis,u,2.093,.078,.181,2.613,.188)
    trim.wood.box(jade,axis,u,2.034,.182,.123,2.078,.041)
    for(const v of [.837,3.126])trim.iron.box(brass,axis,u,v,.111,.251,.039,.249)
    for(const v of [.977,3.071])body.wood.box(green,axis,u,v,.097,.247,.123,.209)
  }
  raised(body.wood,green,axis,2*bay+.066,3.524,.007,4*bay+.259,.57,.239,.024)
  for(const s of sides)
    trim.iron.box(brass,axis,2*bay+.066,3.524+s*.223,.255,4*bay+.117,.019,.019)
  course(body.stone,ivory,axis,0,width,band,[
    [-.14,0],[-.119,.182],[-.062,.224],[-.033,.191],[.016,.356],[.081,.368],[.081,-.022]
  ])
  const lights=Array.from({length:5},(_,i)=>(i+.5)*bay).flatMap(x=>upper.map(o=>({...o,x,w:1.407})))
  pierced(render,axis,width,0xe4cfab,eave,lights,band)
  for(const [i,o] of lights.entries()){
    sash(body,trim,axis,{x:o.x,y:o.y,width:o.w,h:o.h,id:6800+i,frame:0x44332a})
  }
  cornice(body,axis,width,eave,ivory,true)
  const post=width-.149
  rod(body.iron,0x645c4f,axis.pos(post,eave-.219,.123),axis.pos(post,.26,.123),.054,8)
  rod(trim.iron,0x796f63,axis.pos(post,.274,.123),axis.pos(post,.092,.408),.058,7)
  for(let i=0;i<7;i++)trim.iron.box(0x463d32,axis,post,.779+i*1.903,.117,.141,.051,.157)
}

function yard(body:YardWork['body'],frame:Frame,span:number,bays:number,seed:number){
  const openings=Array.from({length:bays},(_,i)=>span*(i+.5)/bays).flatMap(x=>
    [{y:1.295,h:1.849},...upper].map(({y,h})=>({x,y,h:h*.95,w:1.105})))
  pierced(body.get('render'),frame,span,0xc4a16d,eave,openings)
  for(const [i,o] of openings.entries()){
    const p=frame.pos,x=o.x-o.w/2,u=x+o.w,y=o.y,v=y+o.h
    recess(body.stone,frame,o,0xbfa48a,.154)
    glass(body.panes,ivory,seed+i,p(x,y,-.135),p(x,v,-.135),p(u,v,-.135),p(u,y,-.135))
  }
  cornice(body,frame,span,eave,ivory)
}

export function street(work:YardWork){
  const {body}=work
  face(work)
  yard(body,along(c,notch),dist(c,notch),1,6838)
  yard(body,along(e,f),dist(e,f),3,6842)
  for(const [u,v] of [[b,c],[notch,e],[f,a]])wall(body.get('render'),0xbdab8a,along(u,v),0,dist(u,v),-.09,eave)
  const corner=point(-.601,6.677),tile=0x5c5148
  const flue=pitched(body,[a,b,c,corner],eave,4.026,tile,.046)
  flue(.143,0x985e45,.644)
  flue(.864,0x985e45,.644)
  pitched(body,[corner,notch,e,f],eave,3.414,0x93492e,.06)(.65,0x9e5941,.612)
  for(let i=0;i<5;i++)dormer(body,axis,(i+.5)*bay,eave,-.109,6854+i,true,tile)
}
