import {barrow} from '../../carts'
import {marketCart} from '../../farm'
import {along,random} from '../../geometry'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {stand} from '../../placement'
import {beam} from '../../timbers'
import type {YardWork} from '../../wing'
import {onDuty,pine,tar} from './exterior'
import {salvage,stables,wash} from './grounds'
import {face} from './plan'

// Mattress covers and hammock linen were dried on the upper floors as
// well as outside the walls. Pin each piece to the slope of its own line.
function linen({body,trim}:YardWork){
  const rng=random(675)
  const colour=[0xe8dbc4,0xfffcf6,0xffedcc,0xf7f0dc,0xacc2c1,0xefe9dc]
  for(const [side,y,items] of [[0,9.083,9],[0,6.259,8],[3,8.953,5],[1,6.137,4],[3,6.207,4]]){
    const {w,f}=face(wash,side)
    const span=w-1.323,at=dress(f)
    const out=.989+rng()*.292
    const posts=side===0?3:2
    const line=(t:number)=>{
      const v=t*(posts-1)%1
      return y-.121*t-.873*v*(1-v)
    }
    const p=(t:number)=>f.pos(.661+t*span,line(t),out)
    for(let i=0;i<posts;i++){
      const t=i/(posts-1),u=.661+span*t,h=line(t)
      beam(body.wood,tar,f.pos(u,h-.173,-.082),f.pos(u,h,out+.171),.101,.102)
      beam(trim.wood,pine,f.pos(u,h-.739,0),f.pos(u,h-.073,out-.202),.074,.095)
      trim.iron.box(0x413b32,f,u,h-.175,.064,.148,.246,.089)
    }
    for(let j=0;j<28;j++)rod(body.wood,0x674e39,p(j/28),p((j+1)/28),.011,5)
    for(let j=0;j<items;j++){
      if(side===0&&j===(y>8?2:6))continue
      const t=(j+.52+(rng()-.5)*.064)/items
      const cover=rng()<.796,width=(span/items)*(.688+.141*rng())
      const s=width/span*.5
      const h=line(t),tilt=Math.atan((line(t+s)-line(t-s))/width)
      const tone=colour[Math.floor(rng()*colour.length)]
      const x=.661+t*span
      at(cover?'sheet':'towel',x,h,out,0,[width/(cover?1.172:.769),1.241+rng()*.473,1.18],0,tilt,tone)
      for(const sign of sides){
        const u=x+sign*.461*width
        trim.wood.box(0x806344,f,u,line((u-.661)/span)-.016,out,.047,.154,.075)
      }
    }
  }
}

export function washDay(work:YardWork){
  linen(work)
  const{f}=face(wash,1)
  const load=stand(f),at=dress(f)
  load('washTub',2.52,1.667,.041,1.411)
  work.body.iron.post(0x484b3d,f.point(2.52,1.667),.426,.451,.431,.423,24)
  onDuty(f.point(3.027,2.498),f.point(2.52,1.667),8,'brew')
  load('waterPail',1.375,1.802,.358)
  at('bundle',2.059,.028,.548,.853,1.18)
  load('nested',4.955,.912,.712,1.137)
  load('case',5.49,1.768,-.28)
  at('pail',5.48,.354,1.719,.41)
  onDuty(f.point(4.796,2.113),f.point(5.522,1.691),19,'watch')
  marketCart([423.97,121.09],1.666,3,'tubs')
  const s=stand(stables.f)
  s('roundwood',4.532,1.164,.013)
  s('cask',7.23,1.06,2.61)
  s('cask',6.912,1.862)
  dress(stables.f)('pail',7.247,.887,1.071,.13)
  // Discarded canvas, rope and timber went to auction in the Spaanehave.
  const deck=stand(salvage.f)
  for(const [x,n] of [[2.98,3.54],[13.93,2.07],[11.68,6.14],[17.31,5.871]]){
    deck('deals',x,n,.055)
    dress(salvage.f)('hawser',x-.824,.768,n,-.144,1.131)
    dress(salvage.f)('bundle',x+.741,.762,n,.158,1.219)
    if(x>12)deck('cask',x-1.662,n-1.357,.071)
  }
  barrow([400.87,123.28],-.389,'cloth')
  onDuty([405.45,121.85],[402.67,121.47],3,'watch')
}

export function dockHands(){
  const bank=along([585.61,42.57],[580.67,41.08])
  const ashore=stand(bank),put=dress(bank)
  ashore('deals',0,0,.118,1.047)
  put('hawser',.849,.799,.068,.054,.813)
  put('saw',-.411,.823,-.069,-.641)
  ashore('case',1.853,1.092,.143)
  put('pail',1.831,.341,1.121,.176,.777)
  onDuty(bank.point(1.932,1.763),bank.point(1.82,1.109),3,'stoop')
  onDuty(bank.point(-1.687,-1.494),[573.4,42.11],4,'watch')
  barrow([573.7,30.686],.154,'cargo')
  onDuty([572.618,31.907],[571.415,32.19],2,'talk')
  onDuty([571.326,32.391],[572.618,31.907],3)
  const forge=along([553,50.34],[558.3,77.4])
  const goods=stand(forge)
  goods('cask',3.331,2.019,.887,1.091)
  goods('cask',2.441,1.499,.389)
  goods('case',2.283,2.693,.071)
  onDuty(forge.point(3.821,2.869),forge.point(3.243,2.023),3,'tend')
  goods('lumber',18.62,1.223,.049,1.04)
  dress(forge)('axe',18.113,1.002,1.221,.742)
  goods('roundwood',18.352,2.675,.019,.914)
  onDuty(forge.point(16.841,4.369),forge.point(17.842,4.477),4,'talk')
  onDuty(forge.point(18.113,4.638),forge.point(16.841,4.369),3,'watch')
}
