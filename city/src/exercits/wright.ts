import {barrow} from '../carts'
import {marketCart} from '../farm'
import {pile,box} from '../gammelholm/layout'
import {contact,iron,oak,pine,store,tar} from '../gammelholm/timber'
import {type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {wheel} from './coach'
import {wheelwright as f,yard} from './site'

const {PI,sin,cos}=Math
const paint=0x9a4830

// A wheel lies on its nave over the mounting spindle, its last three
// spokes still loose on the bench. A broken felloe hangs on the end.
function nave({trim}:YardWork,f:Frame,x:number,h:number,n:number){
  turnings(trim.wood,pine,f,x,n,[[h,.086],[h+.047,.096],[h+.098,.134],
    [h+.228,.134],[h+.251,.108],[h+.332,.096],[h+.332,.029]],10)
  for(const z of [.041,.291])trim.iron.post(iron,f.point(x,n),h+z,h+z+.019,.107)
}
function bench(w:YardWork){
  const {body,trim}=w
  const p=f.pos,place=dress(f)
  contact(f,0,0,5.547,1.687)
  for(const s of sides){
    for(const t of sides)body.wood.box(tar,f,s*2.186,.451,t*.362,.171,.926,.161)
    body.wood.box(oak,f,0,.733,s*.347,4.474,.167,.123)
    body.wood.box(oak,f,2.184*s,.293,0,.122,.177,.858)
  }
  for(const i of [-1,0,1])body.wood.box(i?oak:pine,f,0,.884,i*.321,5.247,.127,.317)
  nave(w,f,.896,.949,0)
  const at=(a:number,r:number)=>p(.896+r*cos(a),1.119,r*sin(a))
  for(let i=0;i<9;i++){
    const a=PI*i/6
    rod(trim.wood,pine,at(a,.071),at(a,.669),.034)
    beam(trim.wood,oak,at(a-.258,.643),at(a+.258,.643),.077,.106)
  }
  for(let i=0;i<3;i++)rod(trim.wood,pine,p(1.904,.975,.112*i-.051),p(2.491,.975,.116*i+.026),.029)
  rod(trim.iron,iron,p(.896,.575,0),p(.896,1.368,0),.033)
  place('saw',-.261,.954,-.109,.364)
  place('axe',-1.339,.951,.038,-.172)
  place('flagon',-1.774,.952,-.326)
  for(let i=0;i<3;i++)nave(w,f,-2.163-.119*(i%2),.95,-.309+.302*i)
  body.wood.box(oak,f,-1.681,1.598,-.737,.084,1.415,.126)
  rod(trim.iron,iron,p(-1.681,2.03,-.781),p(-1.681,2.03,-.404),.036)
  for(const [x,r] of [[-1.713,.576],[-1.668,.482]])ring(trim.iron,iron,f,x,1.584,-.55,r,.028,.113)
  onDuty(f.point(.867,.974),f.point(.741,-.061),3,'tend')
  onDuty(f.point(-1.627,.931),f.point(-.891,.811),1,'talk')
  onDuty(f.point(-.692,1.287),f.point(-1.604,.821),4,'watch')
}

function shade(w:YardWork){
  const {body,trim}=w,p=f.pos
  const cloth=new MarketCloth()
  const back=-3.74,front=.331
  for(const s of sides){
    const x=3.79*s
    for(const n of [back,front]){
      const h=n===back?2.718:3.383
      body.wood.post(oak,f.point(x,n),0,h+.264,.098,.077)
      trim.iron.post(iron,f.point(x,n),h+.107,h+.189,.094)
      prop(box(f,x,n,.236,.236))
      beam(body.wood,tar,p(x,h-.731,n),p(x-s*.798,h-.054,n),.103,.099)
    }
    beam(body.wood,pine,p(x,2.613,back),p(x,3.319,front),.166,.133)
    rod(trim.wood,0xb19062,p(3.811*s,3.516,front),p(3.79*s,.271,back),.024)
  }
  const clothPaint={field:0xd9c298,trim:0x824233,braid:0}
  for(const n of [back,front])body.wood.box(oak,f,0,n===back?2.678:3.314,n,7.898,.123,.131)
  cloth.patch(30,18,8.059,clothPaint,(u,v)=>{
    const wave=sin(v*PI)*sin(u*PI)
    const sag=wave*(.31+.041*sin(u*47))
    return {p:p(8.059*(u-.5),2.781+v*.637-sag,back+v*(front-back+.13)),
      grain:[u*8.059,v*4.227],slack:.351*wave,hem:(1-v)*4.226}
  })
  cloth.patch(38,3,8.059,clothPaint,(u,v)=>({
    p:p(8.059*(u-.5),3.431-v*(.353+.044*cos(u*21*PI)),front+.109+.029*sin(u*54)*v),
    grain:[u*8.059,v*.335],slack:.197*v,hem:(1-v)*.352
  }))
  cloth.mesh(body.group)
  body.wood.box(tar,f,0,.203,-3.058,7.24,.188,.169)
  body.wood.box(oak,f,0,.462,-3.599,7.516,.134,.101)
  prop(box(f,0,-3.247,7.366,.871))
  for(const [i,x] of [-2.801,-1.452,-.19,1.167,2.603].entries()){
    const r=[.677,.534,.601,.681,.749][i]
    wheel(w,f,x,r+.123,-3.287,r,i%2?pine:paint)
  }
  contact(f,0,-2.016,8.21,4.948)
}

export function workshop(w:YardWork){
  shade(w)
  bench(w)
  const place=stand(f)
  place('stool',-2.973,-.424,-.131)
  place('tub',-3.031,1.413,.63)
  place('case',3.015,-2.546,.164)
  place('wheel',-4.431,-2.547,.231)
  place('case',-5.216,-2.191,-.194)
  const angle=Math.atan2(f.dz,f.dx)
  marketCart(f.point(-10.863,2.164),angle+.38,1,'bundles')
  onDuty(f.point(-8.204,-.081),f.point(-7.496,.855),4,'tend')
  barrow(f.point(-7.361,-6.127),angle+.19,'empty')
  for(const [i,p] of [
    pile(f,-9.912,6.291,8.039,1.968,1.84),
    pile(yard(-128.169,35.618,1.541),0,0,9.061,2.041,1.282,true),
    pile(yard(-72.02,25.421),0,0,14.163,2.486,2.814),
    pile(yard(-70.33,30.117),0,0,12.148,2.03,1.748),
    pile(yard(-66.413,38.711,1.416),0,0,8.123,2.176,2.023,true),
    pile(yard(-68.233,56.82,1.641),0,0,11.531,2.164,1.882)
  ].entries()){
    store(w,p)
    prop(p.bounds)
    if(i===2||i===5){
      const t=p.f.point(-.364,1.54)
      onDuty(t,p.f.point(.098,.814),i===2?3:4,'tend')
      stand(p.f)('cask',-1.527,1.742)
    }
  }
  const far=yard(-84.278,52.377,-.271)
  marketCart(far.point(0,0),Math.atan2(far.dz,far.dx),0,'tubs')
  onDuty(far.point(-.282,1.419),far.point(-.016,.516),4,'stoop')
}
