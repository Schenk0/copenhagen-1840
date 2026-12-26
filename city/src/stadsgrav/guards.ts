import type {Group} from 'three'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {frame,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {project} from '../kastellet/buildings'
import {lettering} from '../latin/inscriptions'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {plantings} from '../nordervold/plants'
import {fascine,gabion} from '../patrouille/parapet'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {ash,block,boundary,cargo,iron,oak,rack,seat,tar} from './kit'
import {ground,guard,redoubt,toll} from './site'

function watch(w:YardWork,f:Frame,x:number,n:number){
  const at=f.point(x,n),h=ground(at)+5.617
  w.body.wood.post(ash,at,ground(at)-.29,h+.129,.11,.053)
  w.body.iron.post(iron,at,h-.209,h+.093,.074,.071)
  sphere(w.body.iron,0xa48b54,f,x,h+.19,n,.11)
  block(f,x,n,.225,.229)
  const cloth=new MarketCloth(),p=frame(at,.9451,-.3267).pos
  for(const [x0,l] of [[0,3],[3,1],[4,5]])for(const [v0,k] of [[0,3],[3,1],[4,3]]){
    const c=x0===3||v0===3?0xfff0d7:0x9b3024
    cloth.patch(l*3,k*2,2.13,{field:c,trim:c,braid:0},(u,v)=>{
      const s=(x0+l*u)/9,t=(v0+k*v)*.236
      return {p:p(.062+s*2.13,h-t-.338*s,.166*s*Math.sin(10*s+1.17*t)),
        grain:[s*2.13,t],hem:.223,slack:1.591*s}
    })
  }
  cloth.mesh(w.body.group)
}

function arms(w:YardWork,f:Frame,x:number,n:number){
  const {body,trim}=w
  const p=f.pos
  const h=ground(f.point(x,n))
  for(const s of sides){
    body.wood.box(tar,f,x+.883*s,h+.65,n,.093,1.52,.109)
    body.wood.box(oak,f,x,h+.128,n+.113*s,1.873,.14,.118)
  }
  body.wood.box(oak,f,x,h+1.162,n-.137,1.89,.123,.082)
  for(let i=0;i<6;i++){
    const u=x-.629+i*.253
    beam(body.wood,0x563222,p(u,h+.144,n),p(u,h+.813,n-.074),.067,.106,.019)
    rod(body.iron,iron,p(u,h+.657,n-.054),p(u,h+1.602,n-.183),.022,6)
    for(const dy of [.714,1.139,1.48])rod(trim.iron,0xb28b53,p(u,h+dy,n-.11*dy),p(u,h+dy+.046,n-.11*dy),.036,6)
    rod(trim.iron,0x8c877a,p(u+.012,h+1.592,n-.182),p(u+.012,h+1.939,n-.222),.012,4)
  }
  block(f,x,n,1.863,.376)
}

function posts(w:YardWork){
  const f=guard
  const {body}=w
  const p=f.point
  sentryBox(body,p(7.617,1.421),Math.atan2(-f.dx,-f.dz))
  watch(w,f,6.229,2.817)
  boundary(w,f,-9,3.073,7.777,.998)
  boundary(w,f,2.361,3.073,5.436,.998)
  boundary(w,f,9.483,2.77,3.857,1.103)
  arms(w,f,-4.447,1.937)
  seat(w,f,-6.84,1.823)
  cargo(f,'cask',-2.197,1.785,.21,.913)
  onDuty(p(6.418,.942),p(-1.332,-3.217),12,'sentry')
  onDuty(p(-4.146,.985),p(-4.287,1.985),12,'tend')
  onDuty(p(-1.09,-.367),p(6.93,2.237),13,'watch')
  promenade([p(-12,-2.61),p(-6,-2.088),p(4,-2.18),p(9.46,-2.662),
    p(9.644,-3.196),p(6.5,-4.111),p(-6.144,-4.031),p(-13.837,-3.183)],43,
    [{at:13,clothes:[12,12],pause:[19,5]}])
}

function sappers(w:YardWork){
  const f=redoubt,p=f.point,q=f.pos
  const {body,trim}=w
  const r=plantings(body.group)
  for(const un of [[-8.67,1.462],[-3.263,3.96],[-2.8,5.33],[8.712,1.866],[11.177,2.07],[15.821,-.372]]){
    const [x,n]=un
    r.plant(f,x,ground(p(x,n)),n,1.746,.889,true)
  }
  r.finish()
  for(let i=0;i<10;i++){
    const x=i*.923-4.653,n=3.12-.082*i
    gabion(w,f,x,ground(p(x,n))-.063,n,i,i<6)
  }
  for(const x of [-4.711,3.506]){
    const n=x<0?-1.146:1.149
    const base=ground(p(x,n))
    for(let j=0;j<3;j++){
      const v=n+(j-1)*.434
      fascine(w,f,x,base+.194,v,2.706,j)
      if(j<2)fascine(w,f,x+.113,base+.53,v+.21,2.531,j+3)
    }
    block(f,x,n,2.921,1.271)
  }
  rack(w,f,-2.421,7.536,8.094,ground(p(-2.41,7.436))+2.629,true)
  cargo(f,'roundwood',-2.368,7.289,.123)
  cargo(f,'lumber',-4.729,5.822,.122,.719)
  cargo(f,'hawser',.517,-.476,-.138)
  cargo(f,'axe',.772,-1.067)
  cargo(f,'cask',-5.708,2.036,.15)
  cargo(f,'case',-5.539,.921)
  for(let j=0;j<9;j++){
    const x=6.639+.193*j,n=-1+.119*Math.sin(j),h=ground(p(x,n))
    rod(body.wood,oak,q(x,h-.041,n),q(x+.04*j,h+2.036+.271*Math.sin(j),.731),.071,5)
    rod(trim.wood,ash,q(x,h+.041,n),q(x+.059*j,h+2.397,.776),.031)
  }
  body.wood.post(tar,p(7.354,.773),ground(p(7.354,.773))-.191,ground(p(7.354,.773))+2.755,.211,.161,9)
  block(f,7.464,-.063,2.136,1.806)
  onDuty(p(-1.796,1.991),p(-1.878,3.018),3,'stoop')
  onDuty(p(-.536,.113),p(.39,-.391),8,'tend')
  onDuty(p(-3.291,1.303),p(-1.456,.381),13,'talk')
  onDuty(p(4.449,-.511),p(3.488,.91),3,'watch')
  promenade([p(-9.449,-4.162),p(.229,-3.663),p(10.773,-3.619),p(14.728,-2.039),p(15.992,1.637),
    p(12.88,3.461),p(8,4.71),p(4.938,5.341),p(-.953,4.143),p(-5.455,4.219),p(-8.461,4.178),p(-9.56,.91)],54,
    [{at:18,clothes:[12],pause:[36,4]}])
}

function crossing(w:YardWork){
  const f=toll,p=f.point,put=dress(f)
  const {body,trim}=w
  const a=Math.atan2(f.dz,f.dx)
  marketCart(p(-8.176,2.966),a+Math.PI-.158,1,'tubs')
  marketCart(p(5.292,3.216),a+.034,2,'greens')
  sentryBox(body,p(9.578,-.73),Math.atan2(-f.dx,-f.dz))
  const leaf=0x304837
  const face=frame(p(1.992,1.668),-f.dx,-f.dz)
  for(const s of sides){
    const x=s*2.428
    body.wood.box(tar,face,x,1.438,0,.151,3.014,.158)
    block(face,x,0,.16,.173)
    for(let k=0;k<6;k++)trim.wood.box(k%2===0?0xab4231:0xddc69e,face,x,.473+k*.342,0,.155,.334,.172)
    beam(body.wood,oak,face.pos(x,1.954,0),face.pos(x-s*.691,2.663,0),.089,.117)
  }
  body.wood.box(leaf,face,0,2.671,0,5.242,.409,.194)
  lettering(trim.iron,0xd3be80,face,0,2.556,.103,'CONSUMTIONEN',.214,4.391)
  const shade=new MarketCloth()
  shade.patch(23,9,5.471,{field:0xe9d7af,trim:0x914832,braid:0},(u,v)=>{
    const slack=Math.sin(Math.PI*u)*Math.sin(Math.PI*v)
    return {p:face.pos(5.471*(u-.5),2.921-.42*v-.15*slack,-.316+2.151*v),
      grain:[u*5.471,v*2.151],slack:.365*slack,hem:v*2.151}
  })
  shade.mesh(body.group)
  const h=cargo(f,'table',1.827,.356,.008,1.194)
  put('ledger',1.574,h,.296,.071)
  put('ink',2.241,h,.512,.247)
  cargo(f,'cask',-.827,.509,.13,1.032)
  cargo(f,'sack',-.89,-.375,-.102)
  cargo(f,'case',3.371,.764)
  cargo(f,'tub',4.071,-.272,.436)
  const y=cargo(f,'case',-2.851,1.014,.228)
  put('greens',-2.814,y,1.018,.397,.846)
  cargo(f,'hamper',-1.963,.728)
  onDuty(p(1.669,1.267),p(1.575,.247),10,'write')
  onDuty(p(2.288,-.628),p(1.58,1.182),3,'talk')
  onDuty(p(.257,-.617),p(.834,1.134),13,'watch')
  onDuty(p(-2.872,.201),p(-2.810,1.244),7,'stoop')
  onDuty(p(8.151,-.865),p(1.337,-.413),12,'sentry')
  onDuty(p(-10.741,1.023),p(-10.879,3.131),11,'tend')
  onDuty(p(6.179,1.529),p(4.641,.837),5,'watch')
  promenade([p(-12,-2.37),p(2.73,-2.087),p(8.48,-2.683),p(11.329,-3.411),p(9.787,-4.573),p(-7.817,-4.747),p(-11.824,-4.341)],46,
    [{at:14,clothes:[11,5],pause:[21,5]},{at:37,clothes:[7]}])
}

export function duty(parent:Group){
  for(const [name,f,build] of [
    ['Vesterport · Glaciset',guard,posts],['Pileflet',redoubt,sappers],['Nørrebro · Told',toll,crossing]
  ] as const)project(parent,name,f.point(0,0),build,231)
}
