import {cycle,jolts,rattleAt,stirred,swarmAt,taps} from '../amagerbier/rhythm'
import {dist,random,type P} from '../geometry'
import {courses,courseTime,period as knitting} from '../holmensgade/motion'
import {worker as knitter} from '../holmensgade/plan'
import {period as weighing,settle} from '../teglgaard/balance'
import {point,scales} from '../teglgaard/plan'
import type {Hit} from './work'

const pans=point(scales.x,scales.d)
const tau=2*Math.PI

// Closely spaced wing beats drift in and out of phase. Integer cycles
// give a seamless loop, even when the branch moves and the pitch rises.
export function swarm(ctx:BaseAudioContext){
  const sr=16384,n=sr*2,clip=ctx.createBuffer(1,n,sr)
  const data=clip.getChannelData(0),rand=random(49235)
  for(let i=0;i<47;i++){
    const frequency=202+rand()*53
    const partial=i<22?1:i<37?2:3+i%3
    const w=tau*Math.round(2*frequency*partial)/n
    const phase=tau*rand(),gain=(.036+rand()*.035)/Math.sqrt(partial)
    const advance=2*Math.cos(w)
    let a=gain*Math.sin(phase-w),b=gain*Math.sin(phase)
    for(let j=0;j<n;j++){
      data[j]+=b
      const next=b*advance-a
      a=b;b=next
    }
  }
  return clip
}

// Each jack drops onto the stocking frame a little after its neighbour.
// Bake the run as one short sound so a single crossing uses one voice.
export function knittingJacks(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(215)
  const clip=ctx.createBuffer(1,Math.ceil(.61*sr),sr)
  const data=clip.getChannelData(0)
  for(let i=0;i<48;i++){
    const u=i/47,start=Math.floor(sr*.544*(.816*u+.184*u*u))
    const speed=tau*(1462+625*rng())/sr
    let level=.173+.128*rng(),last=0
    const decay=Math.exp(-(131+rng()*73)/sr)
    for(let k=0;k<.039*sr;k++){
      const n=rng()-.5
      const ring=Math.sin(k*speed)+.28*Math.sin(k*speed*2.347)
      data[start+k]+=level*(n-last+.491*ring)
      last=n
      level*=decay
    }
  }
  return clip
}

type Source=(p:P)=>number
type Buzz=(gain:number,pan:number,pitch:number)=>void

export function hearTrade(hit:Hit,jacks:number,buzz:Buzz,near:(p:P,r:number)=>number,bearing:Source){
  let active=false
  return (time:number,previous:number,p:P)=>{
    const orchard=dist(p,swarmAt)<28
    if(orchard){
      const shake=stirred(time%cycle)
      buzz(near(swarmAt,17)*(.189+.297*shake),bearing(swarmAt),.986+.077*shake+.016*Math.sin(time*1.76))
    }else if(active)buzz(0,0,1)
    active=orchard
    if(previous<0||time-previous>.19)return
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
        if(cue(knitting,start+.047))hit(jacks,level*.433,pan,1,0,knitter)
        if(cue(knitting,start+.782))hit('board',level*.201,pan,1.418,0,knitter)
        if(cue(knitting,start+1.566))hit('tap',level*.105,pan,1.167,0,knitter)
        if(cue(knitting,start+2.036))hit('tap',level*.137,pan,1.299,0,knitter)
        if(cue(knitting,start+2.089))hit('board',level*.329,pan,1.098,0,knitter)
        if(cue(knitting,start+2.505))hit('board',level*.134,pan,1.501,0,knitter)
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
