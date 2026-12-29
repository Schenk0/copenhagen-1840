import {dist,random,type P} from '../geometry'
import {tackTap,turnLast} from '../skomager/worker'
import type {Hit} from './work'

const tacks=['tack0','tack1','tack2','tack3','tack4','tack5'] as const
const folds=['hide0','hide1','hide2','hide3'] as const

export function shoemaker(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const rng=random(120)
  let last=-1,turned=-1,lastAt=-1,soft=0,hard=0,fold=0
  return (q:P,time:number,listener:P)=>{
    if(dist(listener,q)>11)return
    const tap=tackTap(time)
    if(tap!==undefined&&tap!==last){
      // A light stroke to position the tack, firmer blows to drive it.
      const first=last<0||time-lastAt>1||time<lastAt
      last=tap
      lastAt=time
      if(first)soft=1-soft
      else hard=(hard+1+Math.floor(rng()*3))%4
      hit(tacks[first?soft:2+hard],near(q,11)*(first?.181:.286)*(.9+.21*rng()),bearing(q),.924+.156*rng(),0,q)
    }
    const turn=turnLast(time)
    if(turn!==undefined&&turn!==turned){
      turned=turn
      fold=(fold+1+Math.floor(3*rng()))%folds.length
      hit(folds[fold],near(q,5.3)*.131,bearing(q),.817+.133*rng(),0,q)
    }
  }
}
