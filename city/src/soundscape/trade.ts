import {cycle,jolts,rattleAt,stirred,swarmAt,taps} from '../amagerbier/rhythm'
import {dist,type P} from '../geometry'
import {caulkingHits,caulkingCycle,caulkingAt} from '../dokplads/signals'
import {courses,courseTime,period as knitting} from '../holmensgade/motion'
import {worker as knitter} from '../holmensgade/plan'
import {axle,reel,windingAt} from '../husargaard/site'
import {period as weighing,settle} from '../teglgaard/balance'
import {point,scales} from '../teglgaard/plan'
import {scaleAt,weighPeriod,weightHits} from '../torvekod/signals'
import {chains,weights} from './quay'
import type {Hit} from './work'

const pans=point(scales.x,scales.d)
const handle=reel.point(axle.x,-axle.z)
type Source=(p:P)=>number
type Buzz=(gain:number,pan:number,pitch:number)=>void

export function hearTrade(hit:Hit,buzz:Buzz,near:(p:P,r:number)=>number,bearing:Source){
  let active=false
  return (time:number,previous:number,p:P)=>{
    const orchard=dist(p,swarmAt)<28
    if(orchard){
      const shake=stirred(time%cycle)
      buzz(near(swarmAt,17)*(.189+.297*shake),bearing(swarmAt),.986+.077*shake+.016*Math.sin(time*1.76))
    }else if(active)buzz(0,0,1)
    active=orchard
    if(previous<0||time-previous>.19)return
    // The operator takes the weight of the reel as the crank comes up.
    if(dist(p,handle)<9){
      const {angle,phase}=windingAt(time)
      const turns=(a:number)=>Math.floor(a/(2*Math.PI)+.25)
      const beat=turns(angle)
      if(beat!==turns(windingAt(previous).angle)){
        const weight=near(handle,9)*(.72-.28*Math.cos(phase)),pan=bearing(handle)
        hit('board',weight*.107,pan,1.353+.118*Math.sin(beat*2.52),0,handle)
        hit('squeal',weight*.034,pan,1.434-.292*Math.cos(phase),.063,handle)
      }
    }
    function cue(span:number,t:number){
      return Math.floor((time-t)/span)!==Math.floor((previous-t)/span)
    }
    if(orchard){
      for(const [i,t] of taps.entries())if(cue(cycle,t)){
        const gain=near(rattleAt,22),pan=bearing(rattleAt)
        hit('tap',gain*.214,pan,1.237,0,rattleAt)
        hit('ring',gain*.115,pan,1.728+i%2*.149,.003,rattleAt)
      }
      for(const t of jolts)if(cue(cycle,t)){
        hit('swirl',near(swarmAt,14)*.147,bearing(swarmAt),1.473,0,swarmAt)
        hit('board',near(swarmAt,13)*.116,bearing(swarmAt),1.282,.046,swarmAt)
      }
    }
    if(dist(p,knitter)<12){
      const pan=bearing(knitter),level=near(knitter,10)
      for(let i=0;i<courses;i++){
        const start=i*courseTime
        if(cue(knitting,start+.047))hit('jacks',level*.433,pan,1,0,knitter)
        if(cue(knitting,start+.782))hit('board',level*.201,pan,1.418,0,knitter)
        if(cue(knitting,start+1.566))hit('tap',level*.105,pan,1.167,0,knitter)
        if(cue(knitting,start+2.036))hit('tap',level*.137,pan,1.299,0,knitter)
        if(cue(knitting,start+2.089))hit('board',level*.329,pan,1.098,0,knitter)
        if(cue(knitting,start+2.505))hit('board',level*.134,pan,1.501,0,knitter)
      }
    }
    if(dist(p,caulkingAt)<27){
      for(const [i,t] of caulkingHits.entries())if(cue(caulkingCycle,t)){
        const gain=near(caulkingAt,27),pan=bearing(caulkingAt)
        const delay=dist(p,caulkingAt)/343
        const force=.86+.14*Math.cos(i*2.33)
        hit('maul',gain*.323*force,pan,.902+.122*force,delay,caulkingAt)
        hit('board',gain*.158*force,pan,.719+.05*Math.sin(i*1.72),delay+.009,caulkingAt)
      }
    }
    if(dist(p,scaleAt)<10){
      const [down,back]=weightHits
      const gain=near(scaleAt,10),pan=bearing(scaleAt)
      const turn=Math.floor(time/weighPeriod)
      if(cue(weighPeriod,down)){
        hit(weights[turn%weights.length],gain*.234,pan,1.08,0,scaleAt)
        hit(chains[turn%chains.length],gain*.072,pan,.889,.115,scaleAt)
      }
      if(cue(weighPeriod,back)){
        hit('board',gain*.179,pan,1.138,0,scaleAt)
        hit(weights[(turn+1)%weights.length],gain*.042,pan,1.19,.011,scaleAt)
      }
    }
    if(dist(p,pans)<9){
      if(cue(weighing,.706))hit('buckle',near(pans,7)*.208,bearing(pans),1.147,0,pans)
      if(cue(weighing,settle)){
        const pan=bearing(pans),gain=near(pans,9)
        hit('tap',gain*.133,pan,1.214,0,pans)
        hit('buckle',gain*.195,pan,1.235,.037,pans)
      }
    }
  }
}
