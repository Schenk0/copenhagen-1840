import {resident} from './crowd'
import {sentryBox} from './sentry'
import * as T from 'three'
import {along,dist,Batch,type Frame,type P} from './geometry'
import {bank} from './bankPlan'
import {Work,archFace,bead,sash,plankDoor,shifted,sides,wall,cornice} from './mason'
import {bond} from './ashlar'
import {course,raised,rod} from './moulding'
import {mansard} from './mansard'
import {paint} from './materials'
import {overheadGate,prop} from './world'
import type {YardWork} from './wing'

const limestone=0xd7ccb1,capping=0xe0d4b8
const cream=0xddcfad
const ash=0xaa9b86
const browns=[0x9b8a73,0xa69682,0x928572,0x9e8d77]
const tool=0x5c4a36
const ledge:P[]=[[-.163,-.053],[-.162,.121],[-.124,.126],[-.074,.159],[-.038,.232],[.041,.239],[.087,-.026]]
const eaves=12.451

// The first two words are legible in Holm's view. The rest of the
// inscription cannot be read with confidence at that resolution.
function name(b:Work,f:Frame,x:number,h:number){
  const letters=paint(2048,128,c=>{
    c.font='bold 83px Georgia, serif'
    c.textAlign='center'
    c.textBaseline='middle'
    const line='CHRISTIANUS  SEPTIMUS'
    for(const [i,t] of Array.from(line).entries()){
      const u=1024+76*(i-(line.length-1)/2)
      c.fillStyle='#775f40'
      c.fillText(t,u+3,68)
      c.fillStyle='#bd914c'
      c.fillText(t,u,65)
      c.fillStyle='#d5b479'
      c.fillText(t,u-1,62)
    }
  })
  const sign=new Batch()
  const at=(u:number,y:number)=>f.pos(x-u,h+y,.197)
  sign.quad(0xffffff,at(-4.547,-.217),at(-4.547,.217),at(4.547,.217),at(4.547,-.217))
  sign.mesh(b.group,new T.MeshStandardMaterial({map:letters,alphaTest:.437,side:T.DoubleSide,
    metalness:.438,roughness:.541}),false)
  b.stone.box(0xd7c9a9,f,x,h,.11,9.214,.437,.145)
  for(const s of sides)b.stone.box(0xb7a388,f,x+4.606*s,h,.132,.049,.485,.163)
}

function face({body,trim}:YardWork,f:Frame,width:number,centres:number[],side:number){
  const end=side%2===0
  const front=side===0
  const half=width*.5
  const base=2.994,stair=.23
  const lower=base+.089
  const upper=8.049
  const lights=centres.filter((_,i)=>!(side===1&&i===2))
  const render=body.get('render')
  wall(body.stone,0x847968,f,0,width,-.084,.239)
  body.stone.box(0x807461,f,half,.123,.051,width+.244,.261,.152)
  wall(body.stone,0x71624e,f,0,width,stair,base,-.211)
  const holes=end?[]:lights.map(x=>({x,w:1.482,y:.661,top:2.31}))
  if(front)holes.push({x:half,w:1.687,y:.233,top:2.291})
  bond(trim.stone,f,-.041,width+.041,stair,base,8,browns,holes)
  if(front){
    plankDoor(body,shifted(f,0,-.139),half,1.492,.193,2.073,0x63533f)
    body.stone.box(ash,f,half,.092,.183,2.066,.207,.506)
    body.stone.box(0x867b6c,f,half,.047,.489,2.187,.125,.253)
    raised(trim.stone,0xc0ad89,f,half,3.257,.003,2.448,.354,.108,.028)
    for(let i=-1;i<=1;i++){
      const at=(v:number,top:boolean)=>f.pos(half+v*(top?.698:.488),top?2.846:2.279,.127)
      const l=i-.5,r=i+.5
      trim.stone.quad(ash,at(l,false),at(l,true),at(r,true),at(r,false))
      rod(trim.stone,0x726655,at(l,false),at(l,true),.014)
    }
  }
  for(const {x} of holes){
    if(front)continue
    sash(body,trim,f,{x,width:1.48,y:.61,h:1.698,id:Math.floor(70*x),frame:0x676151,small:true})
    for(let j=-4;j<=4;j++)rod(trim.iron,0x413b32,f.pos(x+j*.15,.584,.016),f.pos(x+j*.15,2.364,.016),.021)
    for(const y of [.738,1.463,2.136])trim.iron.box(0x584d3c,f,x,y,.017,1.552,.037,.048)
  }
  course(body.stone,limestone,f,-.139,width+.139,base,ledge)
  for(const [row,y,top,lo,hi] of [[0,3.902,7.293,lower,upper],[1,9.06,11.148,upper,11.538]]){
    const w=1.547
    wall(render,cream,f,0,width,lo,y)
    wall(render,cream,f,0,width,top,hi)
    let left=0
    for(const [i,x] of lights.entries()){
      wall(render,cream,f,left,x-w/2,y,top)
      left=x+w/2
      sash(body,trim,f,{x,width:w,y,h:top-y,id:1057+side*51+row*14+i,
        frame:0xbbb69d,room:row===0?2:6})
      if(row===0||end)for(const k of [-.375,.375]){
        trim.wood.box(0xdbd1b3,f,x+k,(y+top)/2,-.098,.023,top-y,.052)
      }
    }
    wall(render,cream,f,left,width,y,top)
  }
  if(!end){
    for(const l of [0,width-7.625]){
      const openings=lights.filter(x=>x>l&&x<l+7.625).flatMap(x=>[
        {x,w:1.572,y:3.913,top:7.291},{x,w:1.581,y:9.073,top:11.144}
      ])
      bond(trim.stone,f,l,l+7.625,3.082,11.551,17,[0xcbbfa7,0xd4c9ac,0xd2c7af],openings,.051)
    }
  }
  body.stone.box(limestone,f,half,upper,.049,width+.17,.51,.116)
  for(const t of [-1,1])body.stone.box(capping,f,half,upper+t*.24,.084,width+.299,.063,.151)
  if(front)name(body,f,half,upper)
  wall(body.stone,0xc9bd9f,f,0,width,11.531,eaves)
  body.stone.box(limestone,f,half,11.385,.034,width+.192,.111,.177)
  // Paired grooved modillions below the cornice.
  const count=Math.round(width/.77)
  for(let i=0;i<count;i++){
    const u=width*(i+.5)/count
    trim.stone.box(limestone,f,u,11.756,.078,.304,.603,.137)
    for(const j of sides)trim.stone.box(capping,f,u+.092*j,11.764,.143,.062,.58,.087)
  }
  cornice(body,f,width,eaves,limestone,true)
  if(end){
    const num=14
    for(let i=0;i<num;i++)trim.stone.box(i%2?0xb7aa8d:0xc2b498,f,(i+.5)*width/num,12.834,.032,width/num-.024,.57,.316)
    trim.stone.box(ash,f,half,13.139,.034,width+.114,.084,.359)
  }
}

function gallery({body,trim}:YardWork){
  const {p:[a,b,c,d],gate:[x,,width]}=bank.passage
  const f=along(a,b),span=dist(a,b),depth=dist(a,d)
  const left=x-width/2,right=x+width/2
  const spring=2.982,rise=1.244,peak=spring+rise
  const outline=archFace(f,x,spring,width/2,rise)
  overheadGate([f.point(left,.089),f.point(right,.089),f.point(right,-depth-.089),f.point(left,-depth-.089)],spring-.036)
  // Barrel soffit, with two narrow rebates around the arch.
  for(let i=0;i<40;i++){
    const start=Math.PI*i/40,end=Math.PI*(i+1)/40
    body.stone.quad(0xab997b,outline(start,0,0),outline(end,0,0),outline(end,0,-depth),outline(start,0,-depth))
  }
  for(const s of sides){
    const u=x+s*width*.5
    const t=s<0?along(f.point(u,0),f.point(u,-depth)):along(f.point(u,-depth),f.point(u,0))
    wall(body.stone,0xb8a789,t,0,depth,-.096,spring)
    body.stone.box(0x877661,t,depth*.5,.249,.036,depth,.518,.107)
    course(body.stone,limestone,t,0,depth,spring,ledge)
  }
  for(const outside of [true,false]){
    const face=outside?f:along(c,d)
    const u=outside?x:span-x
    const arch=archFace(face,u,spring,width/2,rise)
    const l=u-width/2,r=u+width/2
    const render=body.get('render')
    for(const [start,end] of [[0,l],[r,span]]){
      wall(render,cream,face,start,end,-.053,peak)
      course(body.stone,capping,face,start-.057,end+.048,spring,ledge)
      body.stone.box(ash,face,(start+end)/2,.23,.041,end-start,.467,.116)
      const s=start===0?-1:1
      const center=u+(width*.5-.072)*s
      const foot=face.point(center,.161)
      body.stone.post(0x7d7468,foot,-.09,.446,.223,.171,12)
      body.stone.post(0x87786a,foot,.446,.661,.171,.067,12)
      prop([face.point(center-.119,.039),face.point(center+.119,.039),
        face.point(center+.119,.252),face.point(center-.119,.252)])
    }
    for(let j=0;j<40;j++){
      const a=arch(Math.PI*j/40,0,.0),b=arch(Math.PI*(j+1)/40,0,.0)
      render.quad(cream,a,b,[b[0],peak,b[2]],[a[0],peak,a[2]])
    }
    bead(body.stone,limestone,arch,.0,-.011,.168,36)
    bead(trim.stone,0xb5a389,arch,.154,.055,.041,36)
    const key=(s:number,high:boolean)=>face.pos(u+s*(high?.291:.164),high?peak+.524:peak-.059,high?.219:.196)
    body.stone.quad(limestone,key(-1,false),key(-1,true),key(1,true),key(1,false))
    for(const s of sides)rod(trim.stone,0x938265,key(s,false),key(s,true),.013)
    const y=5.577,h=1.842,w=1.892
    wall(render,cream,face,0,span,peak,y)
    wall(render,cream,face,0,u-w*.5,y,y+h)
    wall(render,cream,face,u+w*.5,span,y,y+h)
    wall(render,cream,face,0,span,y+h,8.086)
    sash(body,trim,face,{x:u,y,width:w,h,frame:0x907959,id:outside?144:146})
    for(let j=-5;j<=5;j++)rod(trim.iron,0x4d483e,face.pos(u+j*.162,y,.014),face.pos(u+j*.162,y+h,.014),.018)
    for(const t of [.379,.93,1.471])trim.iron.box(0x464030,face,u,y+t,.019,w,.034,.039)
    cornice(body,face,span,8.102,limestone)
    body.get('sheet').quad(0x666566,face.pos(0,8.119,.292),face.pos(0,8.969,-depth*.5),
        face.pos(span,8.969,-depth*.5),face.pos(span,8.119,.292),span,2.151)
  }
}

export function nationalBank(){
  const group=new T.Group()
  const work={body:new Work(),trim:new Work()}
  const p=bank.house.p
  const w=dist(p[0],p[1]),d=dist(p[1],p[2])
  const ends=[w*.222,w*.5,w*.778]
  const side=[2.157,5.196,10.367,d*.5,d-10.367,d-5.196,d-2.157]
  const bays=[ends,side,ends,side]
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4]
    const f=along(a,b)
    face(work,f,dist(a,b),bays[i],i)
    if(i!==1)work.trim.drain(f,dist(a,b),dist(a,b)*.5,72+i)
  }
  mansard(work.body,work.trim,p,eaves,6.177,0x544d46,bays,[.14,.5,.86])
  gallery(work)
  const front=along(p[0],p[1])
  sentryBox(work.body,front.point(w-1.092,.716),Math.atan2(front.dz,-front.dx))
  const gaze=Math.atan2(front.dz,-front.dx)
  resident(front.point(w-2.317,.792),gaze-.178,12,'sentry')
  const rear=along(p[2],p[3])
  resident(rear.point(1.513,.998),Math.atan2(rear.dz,-rear.dx)-.272,13,'sentry')
  const at=front.point(w/2,-d/2)
  work.body.finish(group,'Nationalbanken',at,542)
  work.trim.finish(group,'Nationalbankens stenhuggerarbejde',at,93)
  return group
}
