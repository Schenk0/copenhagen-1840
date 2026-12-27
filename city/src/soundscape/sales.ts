import {dist,random,type P} from '../geometry'
import {cycle,muzzle,nibbles} from '../rodhoppe/rhythm'
import {wagon} from '../silkegade/plan'
import {period,release} from '../silkegade/seat'
import {drop,seatX} from '../silkegade/wagon'
import type {Hit} from './work'

// A low scrape as the muzzle pushes into the measure, with small dry
// impacts clustered around each bite. Render once when sound is enabled.
export function oats(ctx:BaseAudioContext){
  const sr=ctx.sampleRate,rng=random(73)
  const clip=ctx.createBuffer(1,Math.ceil(.36*sr),sr)
  const data=clip.getChannelData(0)
  for(let i=0;i<81;i++){
    const u=rng()
    const onset=Math.floor((.021*u+.222*u*u)*sr)
    const cutoff=1-Math.exp(-2*Math.PI*(800+2800*rng())/sr)
    const fall=Math.exp(-(64+191*rng())/sr)
    let grain=.118+.334*rng(),body=0
    for(let j=onset;j<data.length&&grain>.001;j++){
      body+=cutoff*(2*rng()-1-body)
      data[j]+=grain*body
      grain*=fall
    }
  }
  return clip
}

const seat=wagon.point(seatX,0)
const quarter=Math.PI*.5*Math.sqrt(drop/9.81)
const creaks=[release-.445,release+quarter,release+3*quarter]

export function hearSales(hit:Hit,grain:number,leather:number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19)return
    function passed(period:number,t:number){
      return Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    }
    if(dist(p,muzzle)<7){
      for(const [i,t] of nibbles.entries()){
        if(!passed(cycle,t))continue
        const level=near(muzzle,7),pan=bearing(muzzle)
        hit(grain,level*.413,pan,.889+.125*Math.sin(i*1.72),0,muzzle)
        if(i===2||i===5)hit('tap',level*.053,pan,.662,.112,muzzle)
      }
    }
    if(dist(p,seat)<8){
      for(const [i,t] of creaks.entries()){
        if(!passed(period,t))continue
        hit(leather,near(seat,8)*[.241,.162,.083][i],bearing(seat),.607+i*.086,0,seat)
      }
    }
  }
}
