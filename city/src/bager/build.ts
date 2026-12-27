import {fittings} from './walls'
import {bench} from './knead'
import type {Group} from 'three'
import {Work} from '../mason'
import {dress} from '../models'
import {resident} from '../crowd'
import {random} from '../geometry'
import {faber} from '../shopfront'
import {bread,finishBread} from './bread'
import {counter,rack,windowShelf} from './plan'
import {bakeryRoom,displayHeight,rackHeights} from './shop'

const {f,pt,floor}=faber
const put=dress(f)
const oak=0xb78452,walnut=0x613e28

function fillShelves(work:Work){
  const rng=random(24712)
  let seed=762
  const loaf=(kind:Parameters<typeof bread>[2],u:number,y:number,n:number,size=1,angle=0)=>
    bread(work,f,kind,u,y,n,seed++,angle+(rng()-.5)*.212,size*(.972+rng()*.046))
  for(const [i,u] of windowShelf.entries()){
    for(const j of [-1,0,1]){
      const x=u+j*.421
      loaf(i===1?'rye':'sifted',x,displayHeight,.105)
      loaf(j?'rye':'sifted',x+.019,displayHeight,-.182)
      if(i===1){
        loaf('kringle',x-.089,displayHeight+.442,.104,.98)
        loaf('kringle',x+.098,displayHeight+.442,.117,.952)
        loaf('sifted',x,displayHeight+.442,-.172)
      }else{
        loaf('sifted',x,displayHeight+.442,.087,.982)
        loaf('sifted',x+.028,displayHeight+.442,-.167)
      }
    }
  }
  const span=(rack.r-rack.l)/3
  for(let i=0;i<3;i++)for(let j=0;j<rackHeights.length;j++){
    const u=rack.l+(i+.5)*span,y=rackHeights[j]
    if(j===4||!i&&j===0||i===2&&j===2)continue
    for(let k=0;k<4;k++){
      if(j===3&&k>1&&i===0||i===1&&j===2&&k===1)continue
      const x=u+(k-1.5)*.383
      const rye=(i*2+j)%3===1
      loaf(rye?'rye':'sifted',x,y,rack.front-.137+rng()*.028,rye?.924:1)
      if(j===1&&i===2&&k>0)loaf('rye',x+.018,y+.138,rack.front-.129,.848)
    }
  }
  for(const [i,name] of (['wicker','basket','wicker','basket'] as const).entries()){
    const x=rack.l+.544+1.285*i
    put(name,x,rackHeights[4],rack.front-.134,.087*i,.824+rng()*.125)
  }
  put('ewer',8.123,rackHeights[2],rack.front-.091,.32)
  put('bowl',7.756,rackHeights[2],rack.front-.106,.03,.888)
  put('pitcher',7.272,rackHeights[2],rack.front-.143,.237)
  put('candles',3.856,rackHeights[0],rack.front-.166)
  put('inkstand',4.324,rackHeights[0],rack.front-.126,.29)
  const {n,top}=counter
  put('balance',4.759,top,n-.004,-.043,.949)
  put('ledger',3.785,top,n,-.328,.97)
  put('inkstand',3.466,top,n-.201,.131,.931)
  put('board',5.784,top,n,.046,1.391)
  loaf('rye',5.823,top+.057,n,1.019,.051)
  put('knife',5.638,top,n+.231,-.12)
  for(const [dx,dn] of [[0,0],[.14,.122],[.26,.109],[.391,.136],[.456,0],[.137,-.117],[.258,-.124]]){
    loaf('roll',6.412+dx,top,n+dn,.969)
  }
  put('basket',7.648,top,n,-.237,1.391)
  for(let i=0;i<5;i++)loaf('roll',7.648+.152*Math.cos(i*1.257),top+.112,n+.087*Math.sin(i*1.257),1.158)
  loaf('roll',7.689,top+.169,n-.026)
  loaf('sifted',8.197,top,n+.113)
  loaf('sifted',8.327,top,n-.148)
  for(let i=0;i<3;i++)loaf('kringle',6.631+.174*i,top,n-.224,.91)
  finishBread(work)
}

function workroom(work:Work){
  const {wood}=work
  const top=floor+bench.table
  wood.box(oak,f,6.239,top-.041,-7.664,4.817,.082,.942)
  for(const x of [3.927,6.456,8.52])for(const n of [-7.293,-8.015]){
    wood.box(walnut,f,x,floor+.391,n,.129,.842,.133)
  }
  wood.box(walnut,f,6.239,top-.117,-7.24,4.793,.113,.083)
  put('sack',.41,floor,-3.62,.34,1.267)
  put('sack',.505,floor,-3.076,.623,1.161)
  put('sack',.413,floor,-2.681,.215,1.03)
  put('stool',.518,floor,-2.093,.326)
  put('pail',.645,floor,-6.69,.176)
  put('pot',3.091,floor,-6.703,.553)
  put('sack',4.299,floor,-7.527,.043,1.262)
  put('basket',7.426,top,-7.558,.223,1.316)
  put('ewer',7.88,top,-7.811,.071)
  put('bowl',5.02,top,-7.624,-.214,1.748)
  put('board',bench.u,top,bench.n-bench.depth,0,1.881)
  put('pitcher',4.299,top,-7.448,.691,1.327)
  put('broom',8.627,floor,-5.911,.42,1.024,-.181,.072)
  put('sack',8.356,floor,-6.214,.424,.924)
  put('sack',8.492,floor,-6.711,-.846,1.34)
  put('tub',8.332,floor,-5.55,.032)
  put('broom',8.694,floor,-1.23,1.58,1.031,.137)
  put('stool',8.535,floor,-2.429,-.643)
  put('wicker',8.534,floor+.439,-2.427,.059,.91)
}

export function buildBakery(group:Group){
  bakeryRoom(group)
  const goods=new Work()
  workroom(goods)
  fittings(goods)
  fillShelves(goods)
  goods.finish(group,'Friskbagt brød',faber.centre,28)
  const face=Math.atan2(f.dz,-f.dx)
  resident(pt(5.346,-4.034),face-.153,6,'talk',floor)
  resident(pt(6.883,-2.313),face+3.353,11,'browse',floor)
  resident(pt(bench.u,bench.n),face+Math.PI,1,'knead',floor)
}
