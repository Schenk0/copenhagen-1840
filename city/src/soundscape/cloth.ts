import {blows,cycle,sheetAt,snaps,strikeAt} from '../blegdamme/rhythm'
import {dist,random,type P} from '../geometry'
import {paperPeriod,rustleAt} from '../ostergade/motion'
import {clerk} from '../ostergade/plan'
import type {Hit} from './work'

// Both start with air moving past a loose edge. On the sheet the short
// creases run into one another. The linen pulls taut in one low snap.
export function rustling(ctx:BaseAudioContext,linen:boolean){
  const sr=ctx.sampleRate,rng=random(linen?619:133)
  const clip=ctx.createBuffer(1,Math.ceil(sr*(linen?.461:.568)),sr)
  const samples=clip.getChannelData(0)
  const ripples=linen?5:21
  for(let i=0;i<ripples;i++){
    const start=Math.floor(sr*(linen?i*.039:rng()*.468))
    const speed=linen?10+10*rng():58+122*rng()
    const strength=linen?.657-.107*i:.21+.183*rng()
    const fall=Math.exp(-speed/sr),cut=Math.min(.181,(linen?873:5847)/sr)
    let low=0,mid=0,high=0,level=strength
    for(let j=start;j<samples.length&&level>.001;j++){
      high+=.864*(rng()*2-1-high)
      mid+=cut*5*(high-mid)
      low+=cut*(mid-low)
      const attack=Math.min(1,(j-start)*speed*7/sr)
      samples[j]+=attack*level*(mid-low+(linen?.043:.39)*(high-mid))
      level*=fall
    }
  }
  return clip
}

export function hearLinenAndPaper(hit:Hit,paper:number,linen:number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19)return
    function cue(period:number,t:number){
      return Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    }
    if(dist(p,clerk)<10){
      for(const [i,t] of rustleAt.entries()){
        if(!cue(paperPeriod,t))continue
        const level=near(clerk,8)
        hit(paper,level*[.401,.314,.204,.463,.121][i],bearing(clerk),[.819,.95,1.119,.733,1.067][i],0,clerk)
        if(i===4)hit('tap',level*.084,bearing(clerk),.782,0,clerk)
      }
    }
    if(dist(p,sheetAt)>27)return
    for(const [i,t] of snaps.entries()){
      if(cue(cycle,t))hit(linen,near(sheetAt,17)*.583,bearing(sheetAt),.882+i*.097,0,sheetAt)
    }
    for(const [i,t] of blows.entries()){
      if(!cue(cycle,t))continue
      const gain=near(strikeAt,17),pan=bearing(strikeAt)
      hit('board',gain*.362,pan,.985+.093*Math.sin(i*3.51),0,strikeAt)
      hit('swirl',gain*.126,pan,1.521+.077*Math.cos(i*4.14),.037,strikeAt)
    }
  }
}
