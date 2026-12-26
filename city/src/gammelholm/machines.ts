import {Group,Vector3} from 'three'
import {Batch,frame} from '../geometry'
import {metal,timber} from '../siding'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {flax,hoist,lineLength,signs,skids} from './layout'
import {contact,iron,oak,pine,rope,tar} from './timber'

const moving:((time:number)=>void)[]=[]
export function updateGammelholm(time:number){
  for(const advance of moving)advance(time)
}

// One purchase carries both slings. The fall shortens by exactly the
// displacement of the timber, with a pause while each load is steadied.
export function crane(w:YardWork){
  const {body,trim}=w
  const f=hoist,p=f.pos,b=body.wood
  const out=3.337,head=9.826
  contact(f,0,0,4.889,3.994)
  for(const s of signs){
    const x=s*2.013
    body.stone.box(0x887563,f,x,.226,0,.62,.508,3.752)
    b.box(tar,f,x,.537,0,.429,.373,3.44)
    for(const n of [-1.385,1.385])beam(b,oak,p(x,.537,n),p(0,5.918,0),.318,.291)
    b.box(tar,f,0,.791,s*1.371,4.389,.37,.391)
    const v=s*.306
    beam(b,0x966d42,p(v,2.273,0),p(v,head,out+.21),.302,.316)
    beam(b,tar,p(v,head+.627,-1.681),p(v,head,out+.493),.201,.266)
    rod(body.iron,iron,p(v,11.816,0),p(v,head,out+.281),.047)
    rod(body.iron,iron,p(v,11.816,0),p(x,.712,-1.541),.038)
  }
  b.post(0x66442d,f.point(0,0),.461,11.946,.474,.265,10)
  for(const y of [1.035,2.296,4.611,5.745,8.361,10.392,11.651]){
    const r=.516-.0177*y
    body.iron.post(iron,f.point(0,0),y-.113,y+.114,r,r,10)
  }
  rod(b,pine,p(-.521,head,out),p(.521,head,out),.281,12)
  rod(body.iron,iron,p(-.633,head,out),p(.633,head,out),.101,8)
  rod(b,rope,p(0,head+.253,out),p(0,10.751,-1.472),.042,7)
  rod(b,rope,p(0,10.751,-1.472),p(0,1.781,-1.472),.042,7)
  rod(b,oak,p(-1.718,1.79,-1.433),p(1.718,1.79,-1.433),.334,10)
  rod(b,rope,p(-.871,1.79,-1.433),p(.871,1.79,-1.433),.351,10)
  for(const s of signs){
    const x=s*1.119
    b.box(tar,f,x,1.318,-1.427,.317,1.723,.369)
    for(let i=0;i<6;i++)rod(trim.wood,pine,p(1.483*s,1.79,-1.433),
      p(1.483*s,1.79+.991*Math.cos(i*Math.PI/3),-1.433+.991*Math.sin(i*Math.PI/3)),.062,6)
  }
  const load=new Batch(),lines=new Batch()
  const bottom=3.171
  load.box(0x945f38,f,0,bottom,out,10.892,.456,.563)
  for(const s of signs){
    const x=s*3.543
    for(const n of [-.26,.26])rod(load,rope,p(x,bottom-.261,out+n),p(0,bottom+1.933,out),.046,6)
    rod(load,rope,p(x,bottom-.261,out-.301),p(x,bottom-.261,out+.301),.054,6)
    rod(lines,rope,p(0,0,out+s*.172),p(0,-1,out+s*.172),.041,6)
  }
  rod(load,tar,p(-.214,bottom+1.933,out),p(.214,bottom+1.933,out),.244,10)
  const timberLoad=load.mesh(body.group,timber)!
  const tackle=lines.mesh(body.group,timber)!
  tackle.position.y=head
  moving.push(t=>{
    if(!body.group.visible)return
    const lift=1.617*(1+Math.tanh(1.513*Math.sin(t*.357))/.907)
    timberLoad.position.y=lift
    tackle.scale.y=head-bottom-1.933-lift
  })
}

export function laying(w:YardWork){
  const {body,trim}=w
  const f=flax,p=f.pos,b=body.wood
  const axis=frame(f.point(0,0),f.dz,-f.dx)
  const radius=.964,h=1.191
  for(const x of skids){
    b.box(tar,f,x,.103,0,.469,.234,2.201)
    b.box(oak,f,x,.738,0,.17,.184,1.883)
    for(const s of signs)beam(b,oak,p(x,.16,s*.93),p(x,1.496,s*.641),.118,.126)
    contact(f,x,0,.682,2.41)
  }
  for(const s of signs){
    b.box(tar,f,lineLength/2,.132,s*.824,lineLength,.203,.224)
    for(let i=0;i<11;i++)trim.iron.post(iron,f.point(1+i*6.992,s*.825),.204,.257,.068,.068,7)
  }
  for(const x of [.242,2.042]){
    b.box(0x553826,f,x,.61,0,.25,1.222,.284)
    b.box(tar,f,x,.128,0,.43,.294,2.104)
    for(const s of signs)beam(b,oak,p(x,.192,s*.831),p(x,.968,0),.169,.151)
  }
  const wheel=new Batch(),band=new Batch()
  const pivot=new Group()
  pivot.position.set(...p(1,h,0))
  const spindle=new Vector3(f.dx,0,f.dz)
  rod(wheel,tar,p(-.043,h,0),p(2.412,h,0),.136,10)
  ring(wheel,oak,axis,0,h,-1.079,radius,.091,0,32)
  ring(band,iron,axis,0,h,-1.079,radius+.097,.037,0,32)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6
    const q=(r:number)=>p(1.079,h+Math.cos(a)*r,r*Math.sin(a))
    rod(wheel,pine,q(.036),q(radius),.057,6)
    if(j%3===0)rod(wheel,tar,q(.911),p(.744,h+.911*Math.cos(a),.911*Math.sin(a)),.053,6)
  }
  for(const part of [wheel.mesh(pivot,timber),band.mesh(pivot,metal)])part!.position.copy(pivot.position).negate()
  trim.group.add(pivot)
  moving.push(t=>{
    if(!trim.group.visible)return
    pivot.quaternion.setFromAxisAngle(spindle,t*1.614+.315*Math.sin(t*2.017))
  })
  // The travelling top separates the three strands ahead of the lay.
  const turn=51.241
  for(let j=0;j<3;j++){
    const a=j*2*Math.PI/3
    const hook=(x:number,r:number)=>p(x,h+r*Math.cos(a),r*Math.sin(a))
    rod(body.iron,iron,hook(2.014,0),hook(2.454,.44),.059,7)
    for(let i=0;i<7;i++){
      const at=(k:number)=>hook(2.467+(turn-2.467)*k/7,.441-.351*k/7)
      rod(b,j===1?0x9b7a56:rope,at(i),at(i+1),.048,6)
    }
  }
  b.box(0x62412d,f,turn,.457,0,1.371,.18,1.574)
  b.box(tar,f,turn,.846,0,.261,.803,.339)
  rod(b,pine,p(turn-.376,h,0),p(turn+.461,h,0),.217,10)
  rod(b,rope,p(turn,h,0),p(lineLength-.72,h,0),.087,8)
  b.box(tar,f,lineLength-.684,.856,0,.32,1.668,.423)
  for(const s of signs)
    rod(trim.iron,iron,p(turn+s*.269,h-.103,-.634),p(turn+s*.269,h-.103,.634),.044,6)
}
