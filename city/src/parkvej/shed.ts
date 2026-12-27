import {along,random} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {pierced,recess} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {floor,hub,water} from './motion'
import {at,shed,smithy as f} from './plan'

const {half,front,back,high}=shed
const rust=0x8c4c34,umber=0x51362a,iron=0x3e3730,oak=0x7d5534,tar=0x382820,ash=0x675a4b
const p=(x:number,y:number,z:number)=>f.pos(-x,y,z)

function frame({body,trim}:YardWork){
  const edge=half-.128,deep=front-back,m=(front+back)*.5
  const rear=along(at(-half,back),at(half,back))
  const holes=[1.824,4.816].map(x=>({x,y:1.518,w:1.214,h:1.347}))
  pierced(body.get('render'),rear,half*2,0xb79a71,high,holes)
  for(const light of holes){
    recess(body.wood,rear,light,umber,.182)
    for(let i=-2;i<=2;i++)
      trim.iron.box(iron,rear,light.x+i*.263,2.184,-.093,.025,light.h,.041)
    for(const s of sides)body.wood.box(umber,rear,light.x,2.188+s*.679,-.154,1.426,.089,.147)
  }
  body.get('graniteSetts').box(0xa58c75,f,0,floor-.059,m,half*2,.118,deep)
  body.wood.box(0x58402f,f,0,high+.022,m,half*2,.102,deep)
  for(const s of sides){
    const x=edge*s
    body.get('straw').box(0x937557,f,x,1.712,m-.135,.212,3.529,deep-.271)
    for(let i=0;i<4;i++){
      const n=front-.164-i*(deep-.312)/3
      body.wood.box(umber,f,x,n===front-.164?1.815:1.752,n,.262,3.55,.238)
      body.stone.box(ash,f,x,.231,n,.312,.504,.321)
      trim.iron.box(iron,f,x,.493,n,.273,.067,.256)
      if(s>0)body.wood.box(umber,f,0,3.369,n,half*2,.201,.217)
    }
    const n=front-.147
    beam(body.wood,umber,p(x,2.324,n),p(x*.682,3.331,n),.179,.191)
    beam(body.wood,umber,p(x,2.438,n-.411),p(x,3.356,n-1.72),.159,.168)
    for(const k of [.709,.902,.99]){
      const v=k>.8?2.397:3.294
      trim.iron.box(iron,f,k*x,v,n+.113,.069,.184,.025)
      rod(trim.iron,0x806454,p(k*x,v,n+.124),p(k*x,v,n+.156),.019,5)
    }
  }
  body.wood.box(umber,f,0,3.356,front,half*2,.328,.271)
  for(const s of sides)body.wood.box(oak,f,0,3.363+s*.131,front+.136,half*2,.044,.035)
  for(let i=-3;i<=3;i++)body.wood.box(umber,f,i*1.014,3.482,m,.118,.123,deep+.459)
  pitched(body,[at(half,front),at(-half,front),at(-half,back),at(half,back)],high,2.048,0x924936,.341)
}

function forge({body,trim}:YardWork){
  const brick=body.get('red')
  brick.box(0x864432,f,1.591,.431,-.651,.948,.878,1.669)
  brick.box(0x5d3628,f,1.591,1.274,-1.097,.924,1.492,.843)
  body.stone.box(0x5c4837,f,1.591,.844,-.234,.986,.117,.966)
  body.iron.box(0x453731,f,1.591,.936,.187,.978,.172,.095)
  for(const x of [1.113,2.069]){
    body.iron.box(iron,f,x,.947,-.229,.043,.15,.862)
    trim.iron.box(iron,f,x,.452,-.239,.031,.674,.091)
    for(const t of [-.614,.101])
      rod(trim.iron,iron,f.pos(x,1.023,t),f.pos(x,1.867,t),.022,6)
  }
  // Folded iron hood tapers into the masonry flue. The mouth is open
  // on the side where the tongs draw the hot strake from the fire.
  const ledge=[p(-2.187,1.912,.338),p(-1.027,1.912,.338),p(-1.027,1.912,-1.518),p(-2.187,1.912,-1.518)]
  const neck=[p(-1.903,2.989,-.528),p(-1.278,2.989,-.528),p(-1.278,2.989,-1.15),p(-1.903,2.989,-1.15)]
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    body.iron.quad(i===0?0x514139:0x49372d,ledge[i],neck[i],neck[j],ledge[j])
    beam(body.iron,iron,ledge[i],ledge[j],.059,.121)
    rod(trim.iron,0x302722,ledge[i],neck[i],.023,5)
  }
  for(const x of [1.175,1.376,1.592,1.776,2.001])
    rod(trim.iron,0x685143,f.pos(x,1.912,.374),f.pos(x,1.912,.389),.016,6)
  brick.box(rust,f,1.591,4.824,-.839,.627,3.794,.622)
  for(const h of [3.051,6.279,6.728])brick.box(0xa0563a,f,1.591,h,-.839,.738,.146,.748)
  body.stone.box(ash,f,1.591,6.814,-.839,.813,.073,.816)
  body.iron.box(0x201c1a,f,1.591,6.853,-.839,.465,.014,.457)
  // Blast pipe through the side of the hearth and fork for the rocking beam.
  rod(body.iron,iron,p(-2.762,1.073,-1.017),p(-1.836,.955,-.594),.076,10)
  for(const x of [-3.001,-2.324]){
    body.wood.box(umber,f,-x,1.131,-1.578,.099,2.254,.099)
    for(const z of [-2.662,-1.036])body.wood.box(umber,f,-x,.521,z,.094,.971,.133)
    body.wood.box(oak,f,-x,1.064,-1.814,.11,.146,1.765)
  }
  rod(body.iron,iron,p(-3.144,2.181,-1.578),p(-2.245,2.181,-1.578),.038,9)
}

function trough({body,trim}:YardWork){
  const y=water+floor
  const a=.719,b=.259
  for(const s of sides){
    for(let i=0;i<3;i++){
      body.wood.box(i===2?0x67452b:umber,f,0,.099+i*.123,s*b,a*2,.121,.043)
      body.wood.box(umber,f,s*a,.099+i*.123,0,.038,.122,b*2+.058)
    }
    body.wood.box(0x856041,f,0,y+.016,s*b,1.584,.052,.086)
    body.wood.box(oak,f,s*a,y+.016,0,.083,.051,.451)
    for(const u of sides){
      const x=u*.619
      trim.iron.box(iron,f,x,.231,b*s+s*.025,.058,.347,.026)
      for(const h of [.129,.324])
        rod(trim.iron,ash,p(x,h,s*.288),p(x,h,s*.313),.016,6)
    }
  }
  body.get('water').quad(0xffffff,p(-a,y,-b),p(a,y,-b),p(a,y,b),p(-a,y,b),.743,.657)
  const h=floor+hub
  // A forked trestle carries the iron pin. The wheel clears the
  // longitudinal beams by the full width of its projecting hub.
  for(const s of sides){
    const n=s*.217
    for(const u of sides)beam(body.wood,oak,p(u*.615,.083,n),p(u*.043,h-.064,n),.081,.089)
    body.wood.box(oak,f,0,h-.081,n,.283,.148,.085)
    trim.iron.box(iron,f,0,h-.009,n,.177,.071,.089)
    rod(body.iron,iron,p(0,h,0),p(0,h,s*.322),.034,9)
    rod(trim.iron,ash,p(0,h,s*.257),p(0,h,s*.281),.043,9)
  }
}

function stock({body,trim}:YardWork){
  const rnd=random(63457)
  // Each pair of pegs supports a different length of black bar stock.
  for(let k=0;k<4;k++){
    const y=.869+k*.449
    for(const s of sides){
      const x=s>0?1.76:.486
      rod(trim.iron,iron,p(x,y,-4.33),p(x,y+.06,-3.93),.037)
    }
    for(let i=0;i<4;i++){
      const x=-.848+rnd()*.689,z=-4.22+.068*i
      rod(body.iron,i%2?0x4c4943:iron,p(x,y+.067,z),p(2.694+rnd()*.382,y+.067,z),.033)
    }
  }
  for(let i=0;i<5;i++){
    const length=3.092+rnd()*.398
    const x=2.588+rnd()*.413
    beam(body.wood,i%2?oak:umber,p(x,.037,-2.083+rnd()*.346),p(x,2.435,-length),.154,.114)
  }
  const rack=along(at(3.128,0),at(3.128,-1))
  for(let j=0;j<3;j++){
    const r=.495+.026*j,n=.418+.394*j
    ring(trim.iron,iron,rack,n,2.218-r,.089,.009+r*.98,.017,0,22)
    rod(trim.iron,iron,rack.pos(n,2.177,-.089),rack.pos(n,2.177,.212),.029)
  }
  for(const x of [1.987,2.771]){
    body.wood.box(umber,f,-x,.474,-.247,.167,.814,.426)
    body.wood.box(umber,f,-x,.109,-.247,.212,.124,.789)
  }
  body.wood.box(oak,f,-2.396,.873,-.247,1.294,.129,.607)
  body.wood.box(tar,f,-2.379,.502,-.247,.854,.164,.099)
}

export function smithshed(work:YardWork){
  frame(work)
  forge(work)
  trough(work)
  stock(work)
}
