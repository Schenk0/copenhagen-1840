import {along,dist,type Frame,random} from '../geometry'
import type {Chapel} from '../latin/craft'
import {sides} from '../mason'
import {rod} from '../moulding'
import {groundContact} from '../traffic'
import {outline,sphere,turnings} from '../trinity/carving'
import {tau} from './site'
import {chainRadius,ironRadius,octagon,radial} from './well'

const wrought=0x423e32,wire=0x413b32,tip=0x94743e
const lamps=0x4c4940

function flagging(w:Chapel){
  const {body,trim}=w
  const colours=[0xa3937e,0x998b78,0xaa9a81,0xa4957d,0x928879,0xad9b80]
  const rnd=random(1645)
  for(let i=0;i<8;i++){
    const f=radial(i*tau/8,0),p=f.pos
    // Continuous level edge with the vertical joints broken between courses.
    const inset=Math.tan(tau/16)
    const row=(inside:number,outside:number,y:number,high:number,k:number)=>{
      for(let j=0;j<k;j++){
        const a=inset*(2*(j+.005)/k-1),d=inset*(2*(j+.992)/k-1)
        const colour=colours[Math.floor(rnd()*colours.length)]
        const t=high+.003*rnd()
        const at=(u:number,z:number,r:number)=>p(u*r,z,r)
        body.stone.quad(colour,at(a,t,inside),at(d,t,inside),at(d,t,outside),at(a,t,outside))
        body.stone.quad(colour,at(a,t,inside),at(a,y,inside),at(d,y,inside),at(d,t,inside))
        body.stone.quad(colour,at(a,t,outside),at(d,t,outside),at(d,y,outside),at(a,y,outside))
        trim.stone.quad(colour,at(a,t+.018,inside+.021),at(d,t+.018,inside+.021),
          at(d,t+.018,outside-.021),at(a,t+.018,outside-.021))
        trim.stone.quad(colour,at(a,t+.018,outside-.021),at(d,t+.018,outside-.021),
          at(d,t,outside),at(a,t,outside))
      }
    }
    row(4.567,5.012,-.021,.239,9)
    row(5.021,5.677,-.046,.083,7)
    row(5.693,6.323,-.052,.057,8)
    row(6.339,6.822,-.054,.031,7)
    trim.stone.box(0x6f6556,f,0,.146,4.841,4.051,.15,.289)
  }
}

function grille(w:Chapel,f:Frame,length:number){
  const {body,trim,fine}=w
  const k=26,h=.263,t=1.478
  for(const [y,z] of [[h+.022,.057],[t,.053]]){
    body.iron.box(wrought,f,length*.5,y,0,length+.023,z,.071)
  }
  for(let i=0;i<k;i++){
    const x=length*i/k,p=f.point(x,0)
    const r=i===0?.033:.014
    body.iron.box(wrought,f,x,(h+t)*.5,0,r*2,t-h,r*2)
    trim.iron.post(wire,p,t,t+.073,r+.003,r,6)
    trim.iron.post(wire,p,t+.065,t+.191,r+.023,0,4)
    for(const s of sides){
      const a=s*.037
      rod(trim.iron,wire,f.pos(x,t+.05,0),f.pos(x+a,t+.089,0),.009,5)
      rod(fine.iron,wire,f.pos(x+a,t+.089,0),f.pos(x+a*1.153,t+.142,0),.01,5)
    }
    if(i%13===0){
      body.iron.box(wrought,f,x,h+.031,0,.108,.126,.121)
      trim.iron.box(wire,f,x,1.396,0,.091,.112,.094)
      trim.iron.post(wire,p,t+.119,t+.277,.046,.006,6)
    }
  }
}

function streetLamp(w:Chapel,f:Frame){
  const {body,trim,fine}=w
  const p=f.pos
  turnings(body.iron,lamps,f,0,0,[[.878,.089],[.941,.108],[.996,.083],[1.032,.067],[1.104,.056]],9)
  for(let i=0;i<4;i++){
    const a=i*tau/4
    let x=.032,last=.997
    for(const [r,y] of [[.102,1.059],[.149,1.189],[.138,1.312],[.046,1.691],[.022,1.82],[.052,1.974],[.13,2.073]]){
      const point=(u:number,h:number)=>p(u*Math.cos(a),h,u*Math.sin(a))
      rod(body.iron,wire,point(x,last),point(r,y),.018,5)
      x=r
      last=y
    }
  }
  turnings(trim.iron,tip,f,0,0,[[1.754,.044],[1.786,.069],[1.849,.057],[1.871,.037]],9)
  const sides=6
  body.iron.post(lamps,f.point(0,0),2.041,2.108,.163,.173,sides)
  body.iron.post(lamps,f.point(0,0),2.452,2.503,.201,.226,sides)
  body.iron.post(lamps,f.point(0,0),2.503,2.601,.234,.046,sides)
  body.iron.post(tip,f.point(0,0),2.597,2.631,.044,.036,sides)
  const at=(k:number,r:number,h:number)=>p(r*Math.cos(k*tau/sides),h,r*Math.sin(k*tau/sides))
  for(let i=0;i<sides;i++){
    const a=at(i,.157,2.088),b=at(i,.197,2.476)
    body.get('crownGlass').quad(0xc5c8bb,a,b,at(i+1,.197,2.476),at(i+1,.157,2.088))
    rod(trim.iron,wire,a,b,.012,5)
  }
  turnings(trim.iron,0x7d6233,f,0,0,[[2.09,.043],[2.12,.081],[2.17,.071],[2.191,.031],[2.236,.017]],12)
  outline(fine.iron,wire,f,0,2.676,0,.045,.052,.011,11)
}

function chains(w:Chapel){
  const {body,trim,fine}=w
  const posts=octagon(chainRadius)
  const c=[0x887765,0x897a67,0x9b8973,0x897b6d,0x95816c]
  for(let i=0;i<8;i++){
    const a=posts[i],b=posts[(i+1)%8]
    const f=along(a,b),d=dist(a,b)*.5
    for(const k of [0,1]){
      const x=k*d,base=f.point(x,0)
      const colour=c[(i*2+k)%c.length]
      const lamp=k===0&&i%2===0
      turnings(body.stone,colour,f,x,0,[[-.067,.212],[.172,.208],[.747,.196],[.841,.186],
        [.917,.137],[.963,.067],[.975,0]],10)
      groundContact(base,0,.582,.583,.821)
      if(lamp)streetLamp(w,along(base,b))
      else outline(trim.iron,wire,f,x,.978,0,.039,.061,.014,9)
      const y=(t:number)=>.849-.51*4*t*(1-t)
      const length=d-.318
      const u=(t:number)=>x+.159+length*t
      // Elliptical links rotate as they follow the sagging chain.
      for(let j=0;j<17;j++){
        const l=j/17,m=(j+1)/17,t=(j+.5)/17
        rod(trim.iron,0x342f28,f.pos(u(l),y(l),0),f.pos(u(m),y(m),0),.012,4)
        const a=Math.atan2(y(m)-y(l),u(m)-u(l)),angle=j%2===0?.134:1.381
        const at=(index:number)=>{
          const phase=tau*index/8
          const v=.095*Math.cos(phase)/Math.cos(a),z=.045*Math.sin(phase)
          const b=Math.cos(angle)*z
          return f.pos(u(t)+v*Math.cos(a)-b*Math.sin(a),y(t)+v*Math.sin(a)+b*Math.cos(a),z*Math.sin(angle))
        }
        for(let l=0;l<8;l++)rod(fine.iron,wrought,at(l),at(l+1),.012,4)
      }
      sphere(trim.iron,wire,f,x+.192,.852,0,.046,6)
    }
  }
}

export function railings(w:Chapel){
  flagging(w)
  const ring=octagon(ironRadius)
  for(let i=0;i<8;i++){
    const a=ring[i],b=ring[(i+1)%8]
    grille(w,along(a,b),dist(a,b))
  }
  chains(w)
}
