import {resident} from '../crowd'
import type {Batch,Frame,P,V} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {brow,covers,height,length,posts,railGap,run,sheer,ship} from './gangway'
import {at,brad} from './site'

const brown=0x5d4832,tar=0x342b23,black=0x292724,rope=0x9b7d55,red=0x894637,oak=0x755337
const fir=0xb08a58,gold=0xd5a557,ivory=0xe6d6ad

function endCaps({body,trim}:YardWork,g:Frame,h:number){
  const {sin,cos,PI}=Math,iron=0x3e3830,dark=0x43352a
  const p=(u:number,y:number,n:number)=>g.pos(u,y+h,n)
  function disk(b:Batch,c:number,o:V,at:(a:number)=>V,steps:number){
    for(let i=0;i<steps;i++)b.tri(c,o,at(2*PI*i/steps),at(2*PI*(i+1)/steps))
  }
  for(const s of sides)for(const x of [-.584,.667]){
    for(const n of [.522,.743]){
      disk(body.wood,0x765034,p(x,.261,s*n),a=>p(x+.258*(n>.6?-s:s)*cos(a),.261+.258*sin(a),s*n),10)
    }
    disk(trim.iron,iron,p(x,.261,s*.8),a=>p(x-.101*s*cos(a),.261+.101*sin(a),s*.8),8)
    rod(body.wood,dark,p(x,.261,0),p(x,.261,s*.6),.089,7)
  }
  disk(body.iron,iron,p(-1.203,.955,0),a=>p(-1.203,.955+.291*sin(a),-.291*cos(a)),12)
  disk(body.iron,iron,p(1.663,1.097,0),a=>p(1.663,1.097+.237*sin(a),.237*cos(a)),12)
  disk(trim.iron,0x141313,p(1.681,1.097,0),a=>p(1.681,1.097+.147*sin(a),.147*cos(a)),10)
}

// The barrel is turned along the carriage's fore-and-aft axis.
export function carriage({body,trim}:YardWork,f:Frame,h=0){
  endCaps({body,trim},f,h)
  const p=(u:number,y:number,n:number)=>f.pos(u,y+h,n)
  const b=body.iron
  for(const s of sides){
    body.wood.box(red,f,.061,h+.576,.473*s,1.763,.358,.173)
    body.wood.box(red,f,-.21,h+.803,.473*s,1.22,.241,.179)
    trim.iron.box(black,f,-.28,h+.938,.473*s,.196,.047,.22)
    for(const x of [-.584,.667]){
      rod(body.wood,oak,p(x,.261,s*.522),p(x,.261,s*.743),.258,10)
      rod(trim.iron,black,p(x,.261,s*.718),p(x,.261,s*.799),.101,8)
    }
  }
  body.wood.box(0x965039,f,0,h+.467,0,1.6,.184,1.01)
  rod(b,black,p(-1.144,.961,0),p(1.663,1.097,0),.237,12)
  rod(b,black,p(-1.203,.955,0),p(-.135,1.012,0),.291,12)
  for(const x of [-1.128,-.717,-.121,.954,1.602]){
    const y=1.018+.046*x
    rod(trim.iron,0x443b34,p(x-.055,y,0),p(x+.064,y,0),x<0?.305:.264,12)
  }
  rod(trim.iron,0x161310,p(1.661,1.094,0),p(1.68,1.094,0),.181,10)
  sphere(trim.iron,black,f,-1.298,h+.963,0,.151)
}

function hull({body,trim}:YardWork){
  const p=ship.pos
  const side=(u:number,y:number,d:number,off=0):V=>{
    const station=u/length
    const lift=.82*(1-station)**7+.831*station**6
    const w=sheer(u)-Math.min(.911,sheer(u)*.096)*Math.max(0,1-y/height)**2
    const x=u+Math.min(1,y/height)*(-1.19*(1-station)**6+.56*station**4)
    return p(x,y+lift,d*(w+off))
  }
  const planks=body.get('floorboards')
  const rows:P[]=[
    [-2.749,0x725441],[-.256,black],[.146,ivory],[1.41,black],[2.217,ivory],
    [3.719,black],[4.037,0x564633],[4.142,black],[height,tar]
  ]
  for(let i=0;i<48;i++){
    const a=length*i/48,b=length*(i+1)/48
    const top=(u:number,s:number)=>p(u,height,s*sheer(u))
    planks.quad(0xd5b483,top(a,-1),top(b,-1),top(b,1),top(a,1),1.964,1.032)
    for(const s of sides){
      const at=(u:number,h:number,n=0)=>side(u,h,s,n)
      for(let j=1;j<rows.length;j++){
        const [y,c]=rows[j-1],[z]=rows[j]
        body.wood.quad(c,at(a,y),at(a,z),at(b,z),at(b,y),.776,(z-y)*.582)
      }
      body.wood.quad(oak,at(a,height),top(a,s),top(b,s),at(b,height))
      for(const y of [1.451,3.766,5.132])rod(trim.wood,black,at(a,y),at(b,y),.091,5)
      if(s<0&&a<railGap[1]&&b>railGap[0])continue
      body.wood.quad(black,at(a,height),at(a,height+.726),at(b,height+.726),at(b,height))
      beam(body.wood,oak,at(a,height+.723),at(b,height+.723),.217,.157)
      beam(trim.wood,red,top(a,s),at(a,height+.731,-.082),.102,.157)
      rod(trim.wood,gold,at(a,height+.622,.021),at(b,height+.622,.021),.041,5)
    }
  }
  for(const s of sides){
    for(let i=0;i<14;i++){
      for(const y of [.374,2.533]){
        const u=4.83+i*3.59+(y>1?.843:0)
        const q=(t:number,d:number,z:number)=>side(u+t,y+d,s,z)
        body.wood.quad(0x211d1a,q(-.475,0,.068),q(-.475,.883,.068),q(.475,.883,.068),q(.475,0,.068))
        trim.wood.quad(tar,q(-.435,.068,.075),q(-.435,.842,.075),q(.435,.842,.075),q(.435,.068,.075))
        for(const t of [-.31,.31])rod(trim.iron,black,q(t,.61,.087),q(t,.858,.087),.047,4)
      }
    }
  }
  const stern=at(ship,length+.412,0,Math.PI/2)
  body.wood.box(black,stern,0,2.262,0,10.211,9.112,.747)
  for(const y of [2.361,4.492]){
    for(let i=-5;i<=5;i++){
      const u=i*.853
      body.wood.box(gold,stern,u,y,0,.817,1.316,.842)
      body.wood.box(0x383c3a,stern,u,y,.441,.686,1.184,.068)
      for(const h of [-.233,.231])trim.wood.box(ivory,stern,u,y+h,.483,.676,.038,.045)
      trim.wood.box(ivory,stern,u,y,.485,.041,1.204,.043)
    }
    for(const s of sides)body.wood.box(gold,stern,0,y+.757*s,.42,10.457,.113,.124)
  }
  for(const x of [3.911,11.124,43.17,55.84]){
    const pt=brad.point(x<30?x+1:x+17,-.476)
    const eye=side(x,4.84,-1,-.143)
    body.wood.post(tar,pt,-1.774,.522,.222)
    rod(body.wood,rope,eye,[pt[0],.327,pt[1]],.053)
  }
}

function spars({body,trim}:YardWork){
  const p=ship.pos
  const put=dress(ship)
  for(const [i,u] of posts.entries()){
    const top=[26.147,30.798,21.63][i]
    const profile:P[]=[[height,.57],[height+.107,.661],[height+.26,.651],[height+.26,.461],
      [height+.718,.451],[top-1.11,.29],[top,.316],[top+.031,0]]
    turnings(body.wood,fir,ship,u,0,profile,14)
    for(let y=height+1.663;y<top-1.1;y+=2.83){
      const r=.488-(y-height)/(top-height)*.17
      body.iron.post(tar,ship.point(u,0),y,y+.176,r,r,10)
    }
    body.wood.box(black,ship,u,top-.438,0,1.912,.332,1.399)
    if(i>0)rod(body.wood,tar,p(u,top-1,0),p(posts[i-1],height+1.646,0),.062)
    for(const s of sides){
      const n=(sheer(u)-.319)*s
      for(const d of [-1.563,-.715,.167,1.042]){
        const a=p(u+d,6.077,n),b=p(u,top-.913,s*.183)
        rod(body.wood,tar,a,b,.039,5)
        sphere(trim.wood,brown,ship,u+d,6.488,n*.976,.144)
        trim.iron.box(black,ship,u+d,6.022,n,.165,.286,.232)
      }
      for(let j=1;j<28;j++){
        const t=j/29,y=6.077+(top-6.99)*t,v=n*(1-t)+s*.183*t
        rod(trim.wood,rope,p(u-1.563*(1-t),y,v),p(u+1.042*(1-t),y,v),.018,4)
      }
      put('hawser',u+1.68,height+.018,4.712*s,.173)
    }
  }
  rod(body.wood,fir,p(-12.98,10.329,0),p(5.75,height+.072,0),.314,12)
  rod(body.wood,tar,p(-11.516,10.046,0),p(posts[0],24.82,0),.063)
  for(const [u,r] of covers){
    body.wood.box(0x332619,ship,u,height+.132,0,r*2,.211,3.021)
    for(const d of sides)body.wood.box(oak,ship,u,height+.243,d*1.467,r*2,.266,.143)
    for(let x=u-r;x<u+r;x+=.227)trim.wood.box(fir,ship,x,height+.241,0,.122,.136,2.796)
    for(let i=-4;i<=4;i++)trim.wood.box(oak,ship,u,height+.242,.306*i,r*2,.079,.089)
  }
}

function plank(w:YardWork){
  const {body,trim}=w
  const point=(u:number,n:number,y=0)=>brow.pos(u,height*u/run+y,n)
  for(const s of sides){
    beam(body.wood,oak,point(0,s,-.18),point(run,s,-.18),.18,.238)
    beam(body.wood,tar,point(0,s,1),point(run,s,1),.093,.103)
    for(let j=0;j<=8;j++){
      const u=j*run/8
      beam(body.wood,oak,point(u,s,-.104),point(u,s,1.073),.114,.105)
    }
  }
  const count=Math.ceil(run/.354)
  for(let i=0;i<count;i++){
    const a=i*run/count,b=(i+1)*run/count
    body.wood.quad(i%3?fir:0x9b7042,point(a,-1.12,.025),point(a,1.12,.025),point(b,1.12,.025),point(b,-1.12,.025),.23,1.47)
    beam(trim.wood,oak,point(a,-1.12,.032),point(a,1.12,.032),.057,.05)
  }
}

export function fitOut(w:YardWork){
  hull(w)
  spars(w)
  plank(w)
  for(const s of sides){
    for(const x of [14.43,18.43,22.43,26.43,31.43,35.42,39.43,43.43]){
      carriage(w,at(ship,x,s*(sheer(x)-1.594),-s*Math.PI*.5),height)
    }
  }
  const yaw=Math.atan2(ship.dx,ship.dz)
  for(const [x,n,id,angle] of [[11.3,-1.13,3,0],[22.537,3.63,3,0],[23.812,3.68,4,Math.PI],
    [29.713,-1.681,3,2.77],[45.53,3.762,13,-1.9]]){
    resident(ship.point(x,n),yaw+angle,id,id===4?'talk':id===3?'stoop':'watch',height+.022)
  }
}
