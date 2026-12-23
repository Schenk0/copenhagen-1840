import {type Batch,type Frame,type V,random} from '../geometry'
import {resident} from '../crowd'
import {barrow} from '../carts'
import {errands} from '../errands'
import {dress} from '../models'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {edge,end,frame,pt,trail} from './plan'

const {cos,sin,PI}=Math
const place=frame(0,0,1,0)
const put=dress(place)
const ash=0xbbad97,brick=[0x9d5d42,0xba7455,0xa76548,0xb3a188,0xc1896c,0x965132,0xbc8e66,0x8c7661]

function sawn({body,trim}:YardWork,f:Frame,length:number,width:number,rows:number){
  const rand=random(rows+3415)
  for(const s of [-1,1])body.wood.box(0x714f38,f,s*length*.299,.096,0,.187,.219,width+.1)
  const count=Math.floor(width/.267)
  for(let j=0;j<rows;j++){
    const y=.267+j*.089+Math.floor(j/3)*.06
    if(j&&j%3===0)for(const d of [-.311,.312])
      body.wood.box(0x8e643b,f,d*length,y-.077,.015,.066,.061,width+.079)
    for(let i=0;i<count;i++){
      if(j===rows-1&&rand()>.64)continue
      const x=rand()*.253-.123,n=(i+.5-count*.5)*.267
      const l=length-rand()*.464
      const colour=j%3===0?0xab7955:rand()<.48?0x997047:0xb99163
      body.wood.box(colour,f,x,y,n,l,.083,.253)
      for(const s of [-1,1])trim.wood.box(0xc69b6b,f,x+s*l*.5,y,n,.009,.08,.242)
    }
  }
}

function salvage(w:YardWork,x:number,n:number){
  const {body,trim}=w
  const f=frame(x,n,x+1,n)
  const rnd=random(7123)
  for(let j=0;j<12;j++){
    for(let k=0;k<6;k++){
      const count=j>7?3+Math.floor(rnd()*8):11
      for(let i=0;i<count;i++){
        const c=brick[Math.floor(rnd()*brick.length)]
        const u=(i-5)*.285+.021*(j%2),v=(k-2.5)*.146
        trim.stone.box(c,f,u,.05+j*.087,v,.279,.082,.14)
      }
    }
  }
  body.stone.box(0x94513b,f,0,.328,0,3.027,.69,.816)
  for(let i=0;i<4;i++)put('sack',x-1.153+i*.55,.008,n+.755,.37*i,.911,0,0,i===2?0xa2856e:0xf0dec3)
  put('pail',x+1.23,.019,n+.861,-1.02)
}

function fragments(b:Batch,x:number,d:number,r:number,n:number,h:number,seed:number){
  const rand=random(seed)
  const rings=7,segments=16
  const a=place.pos
  const surface=(t:number,i:number):V=>{
    const angle=i*2*PI/segments
    const scale=t*(1+.064*sin(4*angle+seed))
    const y=h*(1-t)*(.96+.053*cos(i*17))+h*.071*sin(t*PI)*sin(i*25)-.018
    return a(x+r*scale*cos(angle),y,d+n*scale*sin(angle))
  }
  for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){
    const t=j/rings,v=(j+1)/rings
    b.quad(0x92816d,surface(t,i),surface(v,i),surface(v,i+1),surface(t,i+1))
  }
  const count=52+r*n*29
  for(let i=0;i<count;i++){
    const t=Math.sqrt(rand())*1.092,angle=rand()*2*PI
    const u=x+r*t*cos(angle),v=d+n*t*sin(angle),y=h*Math.max(0,1-t)
    const q=frame(u,v,u+sin(i*2.176),v+cos(i*2.176))
    const size=.527+rand()*.571
    const length=.28*size,width=.135*size,height=.079*size
    const c=brick[Math.floor(rand()*brick.length)]
    const p=(s:number,z:number,up:number)=>q.pos(s*length*.5,y+height*(up+.012)+s*length*.35*(rand()-.423),z*width*.5)
    const corners=[p(-1,-1,0),p(1,-1,0),p(1,1,0),p(-1,1,0)]
    const cap=[p(-.911,-1,1),p(1,-1,1),p(.713,.88,1),p(-1,1,1)]
    b.quad(rand()<.427?ash:c,cap[0],cap[1],cap[2],cap[3])
    for(let j=0;j<4;j++)b.quad(c,corners[j],corners[(j+1)%4],cap[(j+1)%4],cap[j])
  }
}

function handcart(w:YardWork){
  const f=frame(-15.53,-13.02,-13.53,-12.969)
  barrow(f.point(0,0),Math.atan2(f.dz,f.dx),'empty')
  for(let i=0;i<3;i++){
    const height=.807+i*.18
    for(let j=0;j<4;j++)
      w.body.wood.box(j%2?0xa27756:0xb38756,f,.161+.113*j,height,(j-1.5)*.269,2.462,.177,.261)
  }
  for(const u of [-.48,.746]){
    for(const s of [-1,1])rod(w.trim.wood,0x76513a,f.pos(u,.691,s*.604),f.pos(u,1.253,s*.527),.021,5)
    rod(w.trim.wood,0xb69565,f.pos(u,1.253,-.53),f.pos(u,1.253,.53),.021,5)
  }
}

export function builders(w:YardWork){
  handcart(w)
  sawn(w,frame(-13.748,-8.496,-13,-8.483),5.961,2.473,10)
  sawn(w,frame(-13.748,-6.887,-13,-6.927),5.264,.681,5)
  salvage(w,6.874,-7.844)
  const b=w.trim.stone
  fragments(b,-5.649,38.388,1.774,1.733,.923,664)
  fragments(b,5.691,15.137,1.732,1.636,.642,231)
  fragments(b,-12.312,48.733,3.418,2.352,1.093,885)
  for(const s of [-1,1]){
    for(const v of [10.421,16.726]){
      fragments(b,s*v,end+.798,1.937,1.938,.981,603+v+s)
      fragments(b,s*(edge-1.518),v+23.418,1.618,3.338,1.039,238+v)
    }
  }
  for(const [x,n] of [[-5.67,28.164],[6.523,39.072],[-6.644,-.752],[6.104,-1.772]]){
    put('cask',x,.006,n,.052*x,.83)
    put('waterPail',x-.517,.037,n-.296,1.267,.973)
  }
  put('basket',-5.632,5.797,25.541,.817,1.151)
  put('pail',6.024,5.817,43.04,1.127)
  put('pail',-10.513,8.678,-1.607,.672)

  const look=(u:number,v:number,x:number,n:number)=>{
    const a=pt(u,v),b=pt(x,n)
    return Math.atan2(b[0]-a[0],b[1]-a[1])
  }
  resident(pt(-6.148,26.332),look(-6.148,26.332,-7,26.821),1,'tend',5.802)
  resident(pt(5.916,44.813),look(5.916,44.813,6.33,43.039),3,'stoop',5.807)
  resident(pt(15.819,-12.113),look(15.819,-12.113,15.063,-11.766),1,'tend')
  resident(pt(-13.174,-5.631),look(-13.174,-5.631,-14.36,-5.437),5,'talk')
  resident(pt(-14.36,-5.437),look(-14.36,-5.437,-13.174,-5.631),23,'wait')
  resident(pt(5.959,-8.658),look(5.959,-8.658,5.89,-7.889),4,'browse')
  resident(pt(-3.29,38.871),look(-3.29,38.871,-4.418,38.077),3,'stoop')

  errands(trail(
    [-8.112,-11.194],[-8.673,-8.776],[-7.079,-6.216],[-3.859,-5.471],[-.834,-2.496],
    [-.856,1.821],[-1.171,14.874],[-2.526,23.71],[-3.467,32.484],[-2.462,34.644],
    [.329,34.68],[2.491,29.011],[2.276,20.841],[1.339,11.043],[.959,3.453],
    [.98,-2.332],[.206,-6.273],[-2.632,-10.681],[-6.17,-11.437]
  ),[3,1,23,4,3],.973,[1,3])
}
