import {dist,random,type P} from '../geometry'
import {keeper,pt} from '../saebe/plan'
import {soapDrop,soapLift,soapTap} from '../saebe/trader'
import type {Clip,Hit} from './work'

// Place the sound on the counter, in front of the shopkeeper.
const tub=pt(keeper.u-.637,keeper.n+.203),pot=pt(keeper.u-.538,keeper.n-.136)
export function portions(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const rng=random(110)
  function cue(q:P,mark:typeof soapTap,clips:Clip[],level:number,rate:number){
    let last=0,i=0
    return (time:number)=>{
      const stroke=mark(time)
      if(stroke===undefined||stroke===last)return
      last=stroke
      i=(i+1+Math.floor(rng()*(clips.length-1)))%clips.length
      hit(clips[i],near(q,5.89)*level,bearing(q),rate+.116*rng(),0,q)
    }
  }
  const draw=cue(tub,soapLift,['draw0','draw1','draw2'],.136,.611)
  const fill=cue(pot,soapDrop,['dollop0','dollop1','dollop2'],.098,.757)
  const tap=cue(pot,soapTap,['crock0','crock1','crock2'],.134,.756)
  return (time:number,pos:P)=>{
    if(dist(pos,pot)>6.4)return
    draw(time)
    fill(time)
    tap(time)
  }
}
