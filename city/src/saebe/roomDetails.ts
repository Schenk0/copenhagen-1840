import type {Group} from 'three'
import {along,type Batch,type Frame,type P} from '../geometry'
import {shifted,sides,type Work} from '../mason'
import {rod} from '../moulding'
import {Textiles} from '../nyhavn/lodging/textiles'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {depth,f,floor,pt,thickness} from './plan'
import {slab} from './soap'

const side=along(pt(thickness,0),pt(thickness,-depth)),p=side.pos
const oak=0xaa7144,umber=0x6a4328,brass=0xe7b364,copper=0xc37a49,blue=0x3f536e,ivory=0xffefcf
const y=floor+.803
const {cos,sin,PI}=Math

function table({wood}:Work){
  const l=2.674,r=5.378
  for(let i=0;i<3;i++){
    const z=.116+i*.231
    beam(wood,[0xb88454,0xc79967,0xd4a775][i],p(l,y-.024,z),p(r,y-.024,z),.23,.048,.005)
  }
  for(const x of [l+.128,r-.128]){
    for(const n of [.106,.578]){
      beam(wood,oak,p(x,floor,n),p(x,y-.048,n),.094,.088,.007,side)
      wood.post(umber,side.point(x,n),y-.006,y+.0008,.008)
    }
    for(const h of [.147,.688])wood.box(umber,side,x,floor+h,.342,.071,.089,.455)
  }
  const span=r-l-.246,m=(r+l)/2
  for(const n of [.113,.574])wood.box(oak,side,m,y-.115,n,span,.135,.071)
  wood.box(umber,side,m,floor+.158,.342,span+.103,.091,.073)
  // Low upstand to catch water against the limewash.
  wood.box(0x9d6943,side,m,y+.059,.024,r-l-.006,.119,.047)
  beam(wood,oak,p(l,y+.124,.029),p(r,y+.124,.029),.061,.019,.004)
}

function washSet({wood,iron}:Work){
  const x=3.68,z=.377
  const lift=(profile:P[]):P[]=>profile.map(([h,r])=>[y+h,r])
  turnings(iron,copper,side,x,z,lift([[0,.154],[.017,.175],[.049,.204],[.142,.241]]),24)
  turnings(iron,brass,side,x,z,lift([[.142,.241],[.145,.25],[.152,.249],[.154,.237],[.147,.233]]),24)
  turnings(iron,0xa6663e,side,x,z,lift([[.147,.233],[.088,.209]]),24)
  turnings(iron,0x65695a,side,x,z,lift([[.088,.209],[.088,0]]),24)
  for(const s of sides){
    const grip=(a:number)=>p(x+s*(.222+.077*sin(a)),y+.118+.028*sin(a),z+.066*cos(a))
    for(let i=0;i<7;i++)rod(iron,brass,grip(i*PI/7),grip((i+1)*PI/7),.009)
  }
  // The ewer has a pulled lip opposite its handle.
  const a=4.201,b=.321
  turnings(wood,ivory,side,a,b,lift([[0,.071],[.014,.078],[.023,.074],[.064,.111],
    [.121,.122],[.178,.114],[.226,.075],[.273,.055],[.307,.06]]),20)
  for(const [h,r,top] of [[.186,.108,.103],[.202,.095,.091],[.282,.058,.059]]){
    turnings(wood,blue,side,a,b,lift([[h,r],[h+.006,top]]),20)
  }
  const lip=(i:number,d:number)=>{
    const t=i*PI/10,v=Math.max(0,-cos(t))**18
    return p(a+(.081-d)*cos(t)-v*.037,y+.349+.021*v,b+(.081-d)*sin(t))
  }
  const neck=(i:number,r:number)=>p(a+r*cos(i*PI/10),y+.307,b+r*sin(i*PI/10))
  for(let i=0;i<20;i++){
    wood.quad(ivory,neck(i,.06),lip(i,0),lip(i+1,0),neck(i+1,.06))
    wood.quad(blue,lip(i,0),lip(i,.007),lip(i+1,.007),lip(i+1,0))
    wood.quad(0xdac6a6,lip(i,.007),neck(i,.053),neck(i+1,.053),lip(i+1,.007))
  }
  turnings(wood,0x7d6956,side,a,b,lift([[.307,.053],[.267,.046],[.267,0]]),20)
  const handle=(t:number)=>p(a+.075+.106*sin(t)-.022*cos(t),y+.221+.072*cos(t),b)
  for(let i=0;i<9;i++)rod(wood,ivory,handle(i*PI/9),handle((i+1)*PI/9),.014,8)
  const u=3.152,n=.491
  turnings(wood,ivory,side,u,n,lift([[0,.083],[.028,.116]]),16)
  turnings(wood,blue,side,u,n,lift([[.028,.116],[.033,.112]]),16)
  turnings(wood,ivory,side,u,n,lift([[.033,.112],[.013,.081],[.013,0]]),16)
  slab(wood,side,u,y+.013,n,.113,.039,.073,0xecc379,.215)
}

function peg(wood:Batch,frame:Frame,x:number,h:number){
  const at=(i:number,n:number,r:number)=>frame.pos(x+r*cos(i*PI/4),h+.22*(n-.036)+r*sin(i*PI/4),n)
  for(let i=0;i<8;i++){
    const a=at(i,.119,.013),b=at(i+1,.119,.013)
    const u=at(i,.143,.021),v=at(i+1,.143,.021)
    wood.quad(umber,at(i,.035,.014),a,b,at(i+1,.035,.014))
    wood.quad(oak,a,u,v,b)
    wood.tri(0xc89160,u,at(0,.149,0),v)
  }
}

// A long hand towel folded over a rail. The two tails end at different
// heights and the lower hem pulls the folds out of the hanging cloth.
function linen(group:Group,{wood}:Work){
  const cloth=new Textiles(),h=floor+1.689
  wood.box(umber,side,4.027,h,.023,2.31,.102,.049)
  for(const x of [2.979,3.713])wood.box(oak,side,x,h,.092,.057,.086,.146)
  rod(wood,oak,p(2.943,h,.128),p(3.746,h,.128),.022,10)
  const fold=(u:number,v:number,s:number)=>{
    const z=.128+s*(.026+.011*v)
    const twist=v*.046*sin(u*PI*7+.72*v)
    return p(3.338+(u-.5)*(.531+.039*v)+.023*v,
      h-v*((s>0?.619:.728)+.024*sin(u*7)+.031*u),z+twist)
  }
  cloth.patch(ivory,22,6,[.544,.083],(u,v)=>p(3.338+(u-.5)*.531,
    h+.026*sin(v*PI),.128-.026*cos(v*PI)),2)
  for(const s of sides)cloth.patch(ivory,22,7,[.544,.684],(u,v)=>fold(u,v,s),2)
  cloth.finish(group)
  // A small scrub brush hung up to dry.
  for(const x of [4.041,4.594,5.052])peg(wood,side,x,h)
  const x=4.594
  ring(wood,umber,side,x,h-.035,.106,.049,.004)
  beam(wood,oak,p(x,h-.078,.106),p(x+.017,h-.362,.106),.076,.054,.008,side)
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){
    const v=h-.194-.018*i,u=x+.011+.014*(j-1.5)
    const c=[0xbf8948,0xa8753f,0xdbab72,0xca9a64][(i+j)%4]
    const lower=(a:number,b:number)=>p(u+a*.006,v+b*.008,.126)
    const tip=(a:number,b:number)=>p(u+.005*(j-1.5)+a*.009,v-.003*(i-4)+b*.01,.188+.006*sin(3*i+j))
    for(const s of sides){
      wood.quad(c,lower(s,-1),lower(s,1),tip(s,1),tip(s,-1))
      wood.quad(c,lower(-1,s),lower(1,s),tip(1,s),tip(-1,s))
    }
    wood.quad(c,tip(-1,-1),tip(-1,1),tip(1,1),tip(1,-1))
  }
}

function paddles({wood,iron}:Work){
  const back=shifted(f,0,-depth),h=floor+1.784
  wood.box(oak,back,.984,h,.021,1.271,.105,.041)
  for(const x of [.467,.812,1.157,1.502])peg(wood,back,x,h)
  for(const [x,w,l] of [[.812,.147,.704],[1.157,.126,.543]]){
    const at=(u:number,y:number,n:number)=>back.pos(x+u-.08*y,h+y,n)
    ring(iron,0x4a3f32,back,x,h-.026,.086,.035,.005)
    beam(wood,oak,at(0,-.055,.084),at(0,-l+.031,.084),.043,.038,.007,back)
    const blade:P[]=[[-.023,-l+.076],[-w/2,-l+.031],[-w*.44,-l-.18],[-w*.29,-l-.201]]
    const edge=[...blade,...blade.map(([u,v]):P=>[-u,v]).reverse()]
    for(let i=0;i<edge.length;i++){
      const [u,v]=edge[i],[a,b]=edge[(i+1)%edge.length]
      wood.quad(umber,at(u,v,.066),at(a,b,.066),at(a,b,.106),at(u,v,.106))
      wood.tri(0xd6a164,at(u,v,.106),at(a,b,.106),at(0,-l-.076,.106))
    }
  }
}

export function washstand(group:Group,b:Work){
  table(b)
  washSet(b)
  linen(group,b)
  paddles(b)
}
