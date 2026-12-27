import {dist,random,type P} from '../geometry'
import {axle,pump} from '../parkvej/plan'
import {blow,cycle,hammer,quench} from '../parkvej/motion'
import type {Hit} from './work'

// Steel meets water along the curve of the tyre, first a rush of
// steam, then progressively fewer bubbles as the shoe cools.
export function steam(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(3085)
  const clip=ctx.createBuffer(1,Math.ceil(sr*1.286),sr)
  const wave=clip.getChannelData(0)
  const cutoff=(f:number)=>1-Math.exp(-2*Math.PI*f/sr)
  const treble=cutoff(6710),middle=cutoff(1622),low=cutoff(382)
  const tail=Math.exp(-4.81/sr),decay=Math.exp(-269/sr)
  let a=0,b=0,c=0,spray=0,pressure=1
  for(let i=0;i<wave.length;i++){
    const t=i/sr
    if(t>.21)pressure*=tail
    const noise=rng()-.5
    a+=treble*(noise-a)
    b+=middle*(a-b)
    c+=low*(b-c)
    spray=rng()<(.15+pressure)*188/sr?.51+.48*rng():spray*decay
    const burst=.297*pressure+.41*spray
    wave[i]=Math.min(1,t*33)*pressure*((a-b)*(burst+.29)+(b-c)*(.408+spray)*1.29)
  }
  return clip
}

export function forge(hit:Hit,hiss:number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19||dist(p,axle)>28)return
    const crossed=(t:number,period=cycle)=>Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    for(const [i,t] of hammer.entries()){
      if(!crossed(t))continue
      const strength=near(axle,28),pan=bearing(axle),delay=dist(p,axle)/343
      hit('ring',strength*.469,pan,.889+i*.073,delay,axle)
      hit('maul',strength*.239,pan,1.176-i*.047,delay+.006,axle)
    }
    if(crossed(quench)){
      const strength=near(axle,16),pan=bearing(axle)
      hit('swirl',strength*.162,pan,1.172,0,axle)
      hit(hiss,strength*.682,pan,.958,.012,axle)
    }
    if(crossed(0,blow))hit('sail',near(pump,12)*.236,bearing(pump),.623*4/blow,0,pump)
  }
}
