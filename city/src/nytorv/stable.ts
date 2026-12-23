import type {Group} from 'three'
import {resident} from '../crowd'
import {along,dist,type Frame,random} from '../geometry'
import {type Chapel,iron} from '../latin/craft'
import {sides,wall} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {groundContact,runoff} from '../traffic'
import {outline} from '../trinity/carving'
import {buildWing} from '../wing'
import {harness,sheds,stable,store} from './innPlan'
import {yard} from './north'
import {frontage} from './parcel'
import {axis,pt} from './site'

const wood=0x5c4230,newer=0x876349,brown=0x695343,rope=0xb88a59
const wallTone=0xc9a46c

function straw(w:Chapel,f:Frame,x:number,depth:number,seed:number){
  const r=random(223+seed)
  const tones=[0xcd965b,0x956b32,0xd7b571,0x917349,0xdbb379]
  const p=f.pos
  groundContact(f.point(x,depth),Math.atan2(f.dz,f.dx),2.453,1.562,.339)
  for(let i=0;i<273;i++){
    const u=x+(r()-.5)*2.823,n=depth+(r()-.446)*1.381
    const a=6.28*r(),v=(.064+.105*r())*Math.cos(a),q=(.066+.133*r())*Math.sin(a)
    const h=.063-.022*Math.abs(u-x)-.02*Math.abs(n-depth)
    const c=tones[i%tones.length]
    w.fine.wood.quad(c,p(u-v,h,n-q),p(u-v+.013,h,n-q+.014),p(u+v,h+.008,n+q),
      p(u+v-.021,h+.013,n+q-.018))
  }
}

function horse(parent:Group,f:Frame,x:number,n:number,s:number,id:number){
  const p=f.point(x,n),q=f.point(x+s,n+1)
  stableHorse(parent,p,.044,Math.atan2(p[1]-q[1],q[0]-p[0]),id)
}

function stall(w:Chapel,f:Frame,x:number,i:number){
  const b=w.body,a=w.trim,p=f.pos
  const gap=.957,door=.917
  for(const s of sides){
    const u=x+s*(gap+.094)
    b.wood.box(wood,f,u,1.428,0,.199,2.875,.193)
    b.stone.box(0x95836f,f,u,.172,.037,.295,.391,.286)
    rod(a.wood,newer,p(u,2.354,.029),p(u-.378*s,2.766,.019),.073,5)
    b.wood.box(0x53402d,f,u,1.37,-2.682,.16,2.804,5.327)
    b.wood.box(wood,f,u,2.675,-2.665,.18,.364,5.366)
    for(const y of [.178,.734]){
      a.iron.box(iron,f,u-s*.353,y,.212,.849,.077,.029)
      for(let j=0;j<3;j++)a.iron.post(0x6d5943,f.point(u-s*(.244+j*.211),.225),y-.027,y+.026,.019)
    }
    const end=x+s*1.52
    a.iron.box(iron,f,end,1.486,.134,.149,.246,.063)
    outline(w.fine.iron,iron,f,end,1.436,.202,.084,.093,.017)
  }
  b.wood.box(wood,f,x,2.761,.033,2.211,.218,.153)
  b.wood.box(0x373127,f,x,door*.5,.072,2*gap,door,.113)
  for(let j=0;j<13;j++){
    const a=x+gap*((2*j+1)/13-1)
    b.wood.box(j%5===1?0x65503a:brown,f,a,door*.5,.129,gap*2/13-.008,door,.082)
  }
  for(const h of [.121,door-.056])a.wood.box(wood,f,x,h,.173,2*gap,.118,.049)
  if(i===2){
    b.wood.box(0x4d3924,f,x,1.592,-.647,1.987,3.051,.131)
    for(let j=0;j<8;j++){
      const n=.017+j*.292
      rod(a.wood,newer,p(x-gap+n,1.089,.041),p(x-gap+n,2.707,.023),.067,5)
    }
    for(const s of sides)for(const y of [.872,1.857,2.047]){
      const height=.187+y*.421
      a.wood.box(rope,f,x+s*.432,height,-.266,.844,.392,.481)
    }
  }
  straw(w,f,x,.357,i)
}

function hayloft(w:Chapel){
  const {f,l}=frontage(stable),p=f.pos
  let left=0
  for(let i=0;i<3;i++){
    const x=(i+.5)*l/3
    wall(w.body.get('render'),wallTone,f,left,x-.964,-.138,2.965)
    stall(w,f,x,i)
    left=x+.964
  }
  wall(w.body.get('render'),wallTone,f,left,l,-.138,2.965)
  const high=4.301
  w.body.wood.box(wood,f,l*.5,2.966,0,l,.264,.217)
  w.body.wood.box(brown,f,l*.5,3.041,-2.618,l,.112,5.322)
  w.body.wood.box(0x32281f,f,l*.5,3.654,-.104,l,1.304,.106)
  const bays=Math.round(l/.167)
  for(let i=0;i<bays;i++){
    const u=l*(i+.5)/bays
    if(Math.abs(l*.5-u)<.667)continue
    w.trim.wood.box(i%3?wood:brown,f,u,3.657,-.047,l/bays-.008,1.294,.096)
  }
  for(const s of sides){
    const u=l*.5+s*.676
    w.body.wood.box(newer,f,u,3.633,.019,.106,1.307,.137)
    w.trim.wood.box(0x54432e,f,u+s*.353,3.642,.101,.621,1.078,.087)
    for(const h of [3.323,3.937])w.trim.iron.box(iron,f,u+s*.185,h,.172,.557,.061,.041)
  }
  w.body.wood.box(wood,f,l*.5,4.173,.578,.133,.161,1.574)
  rod(w.trim.wood,newer,p(l*.5,3.521,.072),p(l*.5,4.141,.963),.072,4)
  rod(w.trim.iron,iron,p(l*.5,4.217,1.217),p(l*.5,3.919,1.217),.021,7)
  outline(w.trim.wood,newer,f,l*.5,3.893,1.217,.092,.102,.037)
  rod(w.trim.wood,rope,p(l*.5-.101,3.893,1.217),p(l*.5-.091,3.134,1.217),.013,5)
  rod(w.trim.wood,rope,p(l*.5+.101,3.893,1.217),p(l*.5+.647,3.153,.221),.013,5)
  outline(w.trim.iron,iron,f,l*.5-.102,3.097,1.217,.061,.074,.013)
  for(let i=1;i<=3;i++){
    const a=stable.p[i],b=stable.p[(i+1)%4]
    wall(w.body.get('render'),0xb3986c,along(a,b),0,dist(a,b),-.046,high)
  }
  pitched(w.body,stable.p,high,2.932,0x994535,.118)
}

export function stables(w:Chapel,parent:Group){
  hayloft(w)
  const {f,l}=frontage(stable),put=dress(f)
  for(const [i,s] of [[0,.081],[1,-.093]]){
    const x=(i+.5)*l/3
    horse(parent,f,x,-1.139,s,i===1?3:2)
  }
  const trough=stand(f)
  trough('waterPail',3.73,2.035,.584)
  trough('tub',.703,1.124,.277,1.171)
  put('pail',.731,.179,1.082,.127)
  const m=f.point(2.713,1.391),q=f.point(1.727,0)
  resident(m,Math.atan2(q[0]-m[0],q[1]-m[1]),3,'tend')
  const near=frontage(harness).f
  buildWing(w,harness,{
    front:{family:'render',colour:0xbda16b,bays:7,wood:0x594532,rows:[[.883,2.889],[4.319,5.976]],
      shutter:[2,4,6],door:[1,5],sash:0xd9ccb0},
    roof:{tile:0x964a36,high:6.96,rise:3.553,stacks:[.161,.695],hip:.149},
  },801)
  horse(parent,near,5.246,2.952,.27,1)
  const groom=near.point(6.513,3.875),y=near.point(5.543,4.422)
  resident(groom,Math.atan2(y[0]-groom[0],y[1]-groom[1]),4,'tend')
  const yardGoods=stand(axis)
  yardGoods('waterPail',-188.788,-51.238,.268)
  yardGoods('ladder',-190.991,-57.664,.553,.879)
  yardGoods('sack',-183.652,-59.044,.143)
  yardGoods('cask',-184.72,-58.793,.517)
  yardGoods('case',-182.72,-58.913,.934)
  yardGoods('pail',-185.104,-59.801,.159)
  yardGoods('case',-186.782,-59.914,.397)
  runoff([pt(-184.814,-59.439),pt(-184.647,-58.598),pt(-184.041,-58.231),pt(-184.163,-56.959)])
  yard(w,sheds,7,2,7.223,113,0xc0ad8e,2)
  yard(w,store,2,2,7.271,114,0xc8ab79,0)
}
