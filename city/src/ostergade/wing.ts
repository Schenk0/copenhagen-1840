import {panes} from '../broend/joinery'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf,oak} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import {front,type YardWork} from '../wing'
import {axis,ceiling,entry,floor,officePlan,point,pos,room,span,steps} from './plan'
import {green,iron,stone} from './parcel'

const paint=0x9aa998,white=0xe6dbbc,indigo=0x3e5962,ochre=0xd4a15b
const lights=[1.49,3.88,6.269,8.658].map(x=>({x,y:1.161,w:1.547,h:1.926}))
const door={x:entry.x,y:0,w:entry.w,h:entry.head}
const first=15.862
const high=7.599

function light(work:YardWork,o:Hole,open:boolean){
  const {body,trim}=work,{x,y,w,h}=o
  recess(body.get('whitewash'),axis,o,white,room.front)
  body.stone.box(stone,axis,x,y-.048,.033,w+.166,.118,.292)
  body.wood.box(white,axis,x,y-.06,-.34,w+.18,.118,.551)
  frame(work,axis,x,y,w,h,green)
  for(const s of sides)trim.wood.box(white,axis,x+s*(w*.5+.057),y+h*.5,-room.front,.113,h+.172,.062)
  trim.wood.box(white,axis,x,y+h+.063,-room.front,w+.242,.133,.067)
  if(!open){
    panes(work,axis,{x,y:y+.031,w:w-.067,h:h-.066},-.097,white,2,4)
    return
  }
  const rail=y+1.246
  panes(work,axis,{x,y:rail,w:w-.053,h:y+h-rail-.033},-.109,white,2,1)
  body.wood.box(green,axis,x,y+.613,-.071,.061,1.261,.09)
  for(const s of sides){
    const hinge=x+s*(w*.5-.032),u=w*.5-.083
    body.wood.box(white,axis,hinge,y+.613,-.107,.072,1.278,.147)
    const f=along(axis.point(hinge,.031),axis.point(hinge+s*.331,.634))
    panes(work,f,{x:u*.5,y:y+.029,w:u,h:1.167},0,white,1,3)
    trim.iron.box(brass,f,u-.034,y+.227,-s*.087,.028,.141,.032)
    rod(trim.iron,iron,pos(hinge-s*.202,y+.082,.012),f.pos(u-.151,y+.117,0),.011,6)
  }
  body.wood.box(green,axis,x,y+.026,-.058,w,.071,.148)
}

function entryway(work:YardWork){
  const {body,trim}=work
  const {x,w,head}=entry,l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  const h=floor*.5,t=(steps.end-steps.start)*.5
  for(let i=0;i<2;i++){
    const n=-steps.start-i*t
    body.stone.box(i?0xb5a78f:stone,axis,x,(i+.5)*h-.014,(n-steps.end)*.5,w+.128,h+.028,n+steps.end)
    course(trim.stone,0xb7a890,axis,l-.075,r+.075,h*(i+1),[
      [-.067,n-.019],[-.039,n+.016],[-.013,n+.016],[.003,n],[.002,n-t]
    ])
  }
  frame(work,axis,x,floor,w,head-floor,indigo)
  for(const s of sides){
    body.wood.box(indigo,axis,x+s*(w*.5-.033),(floor+head)*.5,-.156,.069,head-floor,.312)
    trim.wood.box(white,axis,x+s*(w*.5+.068),(floor+head)*.5,-.364,.152,head-floor,.054)
    raised(trim.stone,stone,axis,x+s*(w*.5+.106),.281,.001,.285,.586,.133,.014)
  }
  const rail=floor+2.151
  panes(work,axis,{x,y:rail,w:w-.102,h:head-rail},-.134,indigo,4,1)
  leaf(work,along(point(r-.045,.149),point(r-.045,1.34)),w-.117,floor+.019,rail-floor-.065,indigo)
  body.wood.box(oak,axis,x,floor-.012,-steps.end,w,.032,.069)
  frame(work,axis,first,.274,1.29,2.411,green)
  leaf(work,shifted(axis,first-.645,.043),1.29,.274,2.4,green)
  body.stone.box(stone,axis,first,.121,.189,1.445,.275,.492)
}

export function wing(work:YardWork){
  const {body,trim}=work
  const upper=Array.from({length:7},(_,i)=>({x:1.49+i*2.39,y:4.639,w:1.352,h:2.147}))
  const lower={x:13.417,y:1.154,w:1.334,h:1.945}
  pierced(body.get('render'),axis,span,ochre,high,[...lights,door,lower,...upper])
  for(const [i,o] of [...upper,lower].entries())sash(body,trim,axis,{...o,width:o.w,id:771+i,frame:chalk})
  for(const [i,o] of lights.entries())light(work,o,i===1||i===2)
  entryway(work)
  const oakBeam=0x735137
  for(let i=0;i<=7;i++){
    const x=i===0?.139:i===7?span-.213:.291+i*2.39
    body.wood.box(oakBeam,axis,x,3.74,.026,.148,7.53,.094)
    if(i===7)break
    for(const y of [3.891,7.278])beam(trim.wood,oakBeam,pos(x,y-.354,-.029),pos(x+.346,y,-.029),.083,.076)
  }
  for(const h of [3.942,7.284])body.wood.box(oakBeam,axis,span*.5,h,.033,span,.17,.104)
  for(const [a,b] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,first-.651],[first+.651,span]])
    body.stone.box(stone,axis,(a+b)*.5,.143,.029,b-a,.337,.121)
  cornice(body,axis,span,high,white)
  const [,,a,b]=officePlan
  front(work,along(a,b),dist(a,b),high,{family:'render',colour:0xb9844d,bays:7,rows:[[1.229,3.14],[4.727,6.814]],
    shutter:[1,5],wood:green},809)
  const stack=pitched(body,officePlan,high,2.965,0xa6573b,.175)
  for(const h of [.181,.783])stack(h,0xb8876c,.819)
  for(const u of [3.88,8.658,13.417])dormer(body,axis,u,high,-.323,805+Math.round(u),false,0x96432f)
}

function dado({body,trim}:YardWork,f:Frame,w:number){
  body.wood.box(0x9b9e86,f,w*.5,floor+.384,.018,w,.772,.049)
  const bays=Math.ceil(w/1.056),part=w/bays
  for(let i=0;i<bays;i++)raised(trim.wood,0xb5b39a,f,part*(i+.5),floor+.419,.037,part-.114,.531,.036,.014)
  body.wood.box(indigo,f,w*.5,floor+.074,.049,w,.146,.094)
  course(body.wood,white,f,0,w,floor+.753,[[-.067,.037],[-.018,.051],[-.009,.095],[.061,.115],[.084,.005]])
  course(body.wood,white,f,0,w,ceiling,[[-.158,.006],[-.144,.071],[-.101,.051],[-.03,.158],[.007,.161]])
}

function shade(cloth:Textiles,{x,y,h,w}:Hole){
  // The mesh bows slightly into the office at both open casements.
  cloth.patch(0xe5dcc3,24,8,[w,h],(u,v)=>{
    const curl=Math.sin(u*Math.PI),wave=Math.sin(11*u+v)
    return pos(x+(u-.5)*(w+.042),y+h+.039-v*(.38+.086*curl)+v*.026*wave,
      room.front+.072+v*v*(curl*.112+.021*wave))
  },0,.268)
}

export function interior(work:YardWork,cloth:Textiles){
  const {body,trim}=work
  const {left:l,right:r,front:a,back:b}=room,w=r-l,d=b-a
  const plaster=body.get('whitewash')
  plaster.box(0xece3cd,axis,(l+r)*.5,ceiling+.119,-(a+b)*.5,w+.196,.238,d+.192)
  for(const [x,z,u,v] of [[l,a,l,b],[l,b,r,b],[r,b,r,a]]){
    const f=along(point(x,z),point(u,v)),len=Math.hypot(u-x,v-z)
    plaster.box(paint,f,len*.5,(ceiling+floor)*.5,-.091,len+.003,ceiling-floor,.182)
    dado(work,f,len)
  }
  // The plaster return faces the opposite way to the yellow façade.
  const inside=along(point(r,a),point(l,a))
  pierced(plaster,inside,w,paint,ceiling,[door,...lights].map(o=>({...o,x:r-o.x})),floor)
  const edge=entry.x-entry.w*.5
  dado(work,along(point(edge,a),point(l,a)),edge-l)
  for(const [x,u,z] of [[l,edge,a],[edge,r,steps.end]]){
    body.get('floorboards').quad(0xc69b6b,pos(x,floor,z),pos(x,floor,b),pos(u,floor,b),pos(u,floor,z),
      (u-x)*.467,(b-z)*.441)
    body.wood.box(oak,axis,(x+u)*.5,floor-.061,-(b+z)*.5,u-x,.117,b-z)
  }
  for(const x of [1.961,4.632,7.292,9.979])beam(body.wood,0xc0ad89,pos(x,ceiling-.08,a),pos(x,ceiling-.08,b),.158,.191,.021)
  const f=shifted(axis,0,-b+.093)
  frame(work,f,8.226,floor,1.041,2.154,indigo)
  leaf(work,shifted(f,7.705,-.033),1.041,floor+.018,2.132,0x536d6f)
  for(const o of lights){
    trim.wood.box(oak,axis,o.x,o.y+o.h+.122,-a-.096,o.w+.216,.114,.117)
    shade(cloth,o)
  }
}
