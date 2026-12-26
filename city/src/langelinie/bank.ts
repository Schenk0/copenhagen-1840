import * as T from 'three'
import {Batch,frame,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {rectangle} from '../holmen/yard/plan'
import {dress} from '../models'
import {rod} from '../moulding'
import {picturePlane} from '../nyhavn/academy/painter'
import {carriage} from '../orlog/christian'
import {texture} from '../surfaces'
import {beam} from '../timbers'
import {ensign} from '../toldbod/works'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import study from './KMS3481.jpg'
import {cannon,height,jetty,painter,seats,signs} from './site'

const pine=0x9b704d,oak=0x68452e,tar=0x453526,soot=0x443d37,green=0x405447

// Use the same rake as the Academy brush, with a wider landscape
// canvas and legs set individually on the sloping bank.
export function studyAtDitch({body,trim}:YardWork){
  const f=painter,a=f.point(0,0),base=height(a)
  const p=(u:number,y:number,d=0)=>f.pos(u-.057,base+y,-picturePlane(y)-d)
  const foot=(u:number,v:number)=>f.pos(u,height(f.point(u,v))-.048,v)
  beam(body.wood,oak,foot(-.061,-1.167),p(0,1.661,.107),.05,.068)
  beam(body.wood,pine,p(0,.337,.078),p(0,1.935,.078),.077,.058)
  for(const s of signs){
    beam(body.wood,pine,foot(.326*s,-.451),p(.081*s,1.62,.054),.057,.069)
    rod(trim.iron,soot,p(.213*s,.481,.072),p(0,.488,.495),.007,5)
  }
  const lo=1.056,hi=1.622,r=.428
  const canvas=new Batch()
  canvas.quad(0xffffff,p(r,lo),p(r,hi),p(-r,hi),p(-r,lo))
  const art=texture(study,true)
  canvas.mesh(trim.group,new T.MeshStandardMaterial({
    map:art,roughness:.874,side:T.DoubleSide,
    emissive:0xd9e6ff,emissiveMap:art,emissiveIntensity:.146
  }),false)
  body.wood.quad(oak,p(r,lo,.022),p(r,hi,.022),p(-r,hi,.022),p(-r,lo,.022))
  for(const s of signs)beam(body.wood,oak,p(s*r,lo,.012),p(s*r,hi,.012),.027,.023)
  for(const [w,y] of [[.498,lo-.031],[.121,hi+.033],[.311,.548]]){
    beam(body.wood,pine,p(-w,y,.044),p(w,y,.044),.131,.066)
  }
  groundContact(a,0,.814,.623,.366)
  onDuty(a,f.point(0,-2.777),5,'paint')
  const ask=f.point(-1.594,-.511)
  onDuty(ask,a,8,'watch')
  onDuty(f.point(-1.966,.82),ask,19,'watch')
  const put=dress(f)
  put('pail',-1.071,height(f.point(-1.071,-.711)),-.711,.16,.883)
  put('stool',1,height(f.point(1,-.369)),-.369,.154,.985)
  prop(rectangle(f,.78,1.22,-.59,-.149))
  prop(rectangle(f,-1.278,-.862,-.928,-.507))
}

// Small bowed seats at the intervals between trees and the view.
export function familySeats({body,trim}:YardWork){
  for(const f of seats){
    const y=height(f.point(0,0))+.051
    const curve=(x:number)=>.13*x*x-.215
    const p=(x:number,h:number,n:number)=>f.pos(x,y+h,curve(x)+n)
    for(const x of [-1.537,-.597,.597,1.537]){
      const e=height(f.point(x,curve(x)))
      beam(body.wood,green,f.pos(x,e-.046,curve(x)+.15),p(x,.48,.15),.106,.094)
      beam(body.wood,green,f.pos(x,e-.056,curve(x)-.194),p(x,.927,-.278),.088,.095)
      beam(body.wood,oak,p(x,.366,-.224),p(x,.371,.181),.073,.111)
    }
    for(let i=0;i<8;i++){
      const l=-1.674+.4185*i,r=l+.4185
      for(const n of [-.135,0,.135])beam(body.wood,pine,p(l,.446,n),p(r,.446,n),.132,.063)
      for(const h of [.724,.907])beam(body.wood,green,p(l,h,-.199),p(r,h,-.199),.062,.137)
      beam(trim.wood,green,p(l,.749,-.189),p(l,.91,-.191),.047,.063)
    }
    groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),3.124,.514,.473)
  }
}

function breastwork({body,trim}:YardWork,f:Frame,n:number){
  const at=f.point(1.002,n),h=height(at)+1.085
  body.wood.box(tar,f,1.036,h-.754,n,.831,1.583,1.943)
  for(const s of signs){
    const x=1.016+s*.431
    for(let j=0;j<7;j++){
      const v=n+(j-3)*.286
      body.wood.post(j%2?pine:oak,f.point(x,v),h-1.712,h+.058,.156,.14,8)
    }
    rod(trim.wood,oak,f.pos(x,h-.272,n-.986),f.pos(x,h-.272,n+.991),.069)
  }
  body.stone.box(0x655a44,f,1.018,h+.031,n,.926,.161,1.966)
  prop(rectangle(f,.432,1.572,n-.98,n+.98))
}

export function islandBattery(w:YardWork){
  for(const [i,f] of cannon.entries()){
    const pad=Math.max(...signs.flatMap(s=>signs.map(t=>height(f.point(s*1.831,t*1.375)))))+.195
    w.body.wood.box(tar,f,0,pad-.517,0,3.713,.913,2.795)
    for(let j=0;j<14;j++){
      const u=(j-6.5)*.268
      w.body.wood.box(j%3?oak:pine,f,u,pad-.042,0,.261,.084,2.812)
      for(const s of signs)w.trim.iron.box(soot,f,u,pad,s*1.252,.038,.016,.034)
    }
    carriage(w,f,pad)
    for(const s of signs){
      breastwork(w,f,s*2.589)
      rod(w.trim.wood,pine,f.pos(-1.722,pad+.084,s*1.226),f.pos(.606,pad+.069,s*1.11),.032)
    }
    if(i===2||i===4){
      dress(f)('hawser',-.621,pad,1.042,.351,.61)
      for(let j=0;j<3;j++)
        sphere(w.trim.iron,0x35312d,f,j*.229,pad+.11,-1.021,.11,8)
      onDuty(f.point(-2.528,1.234),f.point(-.6,.618),i===2?3:12,i===2?'stoop':'watch')
    }
  }
  const f=cannon[0],p=f.point(-2.615,-1.138)
  onDuty(p,f.point(.719,-1.39),12,'sentry')
  onDuty([1227.413,-1717.716],[1228.112,-1718.536],13,'talk')
  onDuty([1228.112,-1718.536],[1227.413,-1717.716],12,'watch')
}

// This spur is included in the world bridge list. Finish its outer end
// with a return rail, a flagstaff and a ladder down to the waiting boats.
export function signal(w:YardWork){
  const f=jetty,p=f.pos,b=w.body.wood
  const flag=frame(f.point(31.227,1.657),.626,.77982)
  ensign(w,flag)
  for(const s of signs){
    b.box(oak,f,32.581,-.194,s*1.731,.192,2.747,.192)
    w.trim.iron.box(soot,f,32.581,1.053,s*1.731,.202,.064,.209)
    b.box(tar,f,32.412,-.178,s*1.671,.697,.216,.288)
  }
  b.box(oak,f,32.401,.048,0,.561,.124,3.684)
  for(const h of [.282,.697,1.154])
    beam(b,pine,p(32.593,h,-1.772),p(32.593,h,1.772),.105,.121)
  for(const s of signs)
    beam(b,tar,p(32.696,.78,s*.477),p(33.64,-1.212,s*.477),.097,.112)
  for(let i=0;i<6;i++)b.box(pine,f,32.865+.127*i,.362-.262*i,0,.227,.072,1.04)
  rod(w.trim.wood,0x8e6e44,p(31.271,.721,1.701),p(31.206,11.233,1.694),.013,5)
  dress(f)('hawser',29.619,.113,1.173,.115,.811)
  onDuty(f.point(28.485,-1.179),f.point(27.632,-4.421),5,'watch')
  onDuty(f.point(14.187,1.074),f.point(15.588,1.862),3,'talk')
  onDuty(f.point(15.286,1.208),f.point(14.187,1.074),1,'watch')
}
