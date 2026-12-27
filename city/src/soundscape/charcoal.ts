import {dist,random,type P} from '../geometry'
import {bitAt,cycle,first,last,pourAt,scoopAt,scrape,tap} from '../kultorv/rhythm'
import type {Hit} from './work'

// Pieces rattle against one another at the lip of the wooden measure.
// Make this a single sound at the sack rather than spawning a source per chip.
export function charcoal(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(3301),span=last-first
  const clip=ctx.createBuffer(1,Math.ceil(sr*(span+.113)),sr)
  const data=clip.getChannelData(0)
  for(let i=0;i<76;i++){
    const u=i/75
    const start=Math.floor(sr*span*(.39*u+.61*u*u))
    const f0=587+rng()*2134,f1=1.986*f0
    const strength=(1-.641*u)*(.058+.192*rng())
    const decay=Math.exp(-(82+rng()*131)/sr)
    const phase=Math.PI*2/sr
    let level=strength,a=0,b=0
    for(let j=0;j<sr*.077;j++){
      const noise=rng()-.5
      a+=.64*(noise-a)
      b+=.137*(a-b)
      const wave=Math.sin(f0*j*phase)+.28*Math.sin(f1*j*phase)
      data[start+j]+=level*(1.421*(a-b)+wave*.523)
      level*=decay
    }
  }
  return clip
}

export function hearMeasure(hit:Hit,pieces:number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19||dist(p,pourAt)>21)return
    const crosses=(t:number)=>Math.floor((time-t)/cycle)!==Math.floor((previous-t)/cycle)
    if(crosses(scrape)){
      hit('grind',near(scoopAt,10)*.145,bearing(scoopAt),1.346,0,scoopAt)
      hit('board',near(scoopAt,9)*.097,bearing(scoopAt),1.367,.172,scoopAt)
    }
    if(crosses(first)){
      hit(pieces,near(pourAt,14)*.642,bearing(pourAt),1,0,pourAt)
      hit('cloth',near(pourAt,7)*.105,bearing(pourAt),.86,.284,pourAt)
    }
    if(crosses(tap))hit('tap',near(scoopAt,11)*.158,bearing(scoopAt),.861,0,scoopAt)
    if(crosses(1.206)&&Math.floor(time/cycle)%2===0){
      hit('buckle',near(bitAt,8)*.194,bearing(bitAt),.886,0,bitAt)
    }
  }
}
