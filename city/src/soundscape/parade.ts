import {drummer,sections} from '../exercits/signals'
import {random,type P} from '../geometry'
import type {Hit} from './work'

// A single stick strike. The skin drops in tension just after the impact.
// The loose cords below it chatter briefly against the lower head.
export function ropeDrum(ctx:BaseAudioContext){
  const sr=ctx.sampleRate
  const buffer=ctx.createBuffer(1,Math.floor(sr*.584),sr)
  const pcm=buffer.getChannelData(0),rand=random(444)
  let lo=0,y=0
  for(let i=0;i<pcm.length;i++){
    const t=i/sr
    const a=2*Math.PI*138*(t+.00172*(1-Math.exp(-t*62)))
    const skin=.52*Math.sin(a)*Math.exp(-t*14.1)+.35*Math.sin(1.605*a-.22)*Math.exp(-t*17.97)
      +.17*Math.sin(a*2.186)*Math.exp(-t*32.23)+.103*Math.sin(a*2.714)*Math.exp(-t*46)
    lo+=.657*(rand()*2-1-lo)
    y+=.18*(lo-y)
    const cords=Math.min(1,t*730)*Math.exp(-t*16.442)*(.664+.29*Math.sin(a*.217))
    const noise=(lo-y)*(.976*cords+.853*Math.exp(-t*259))
    pcm[i]=.79*Math.tanh((skin+noise)*Math.min(t*5428,1))
  }
  return buffer
}

export function hearDrill(hit:Hit,drum:number,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const contacts=[drummer,...sections]
  const last=contacts.map(c=>c.at)
  const rand=random(808)
  return (time:number)=>{
    for(let i=0;i<contacts.length;i++){
      const {p,at}=contacts[i]
      if(at===last[i]||at<0)continue
      last[i]=at
      if(time-at>.216)continue
      if(i===0){
        hit(drum,.616*near(p,87),bearing(p),.975+.056*rand(),0,p)
        continue
      }
      const strength=near(p,48)
      if(!strength)continue
      for(let j=0;j<3;j++){
        const pan=bearing(p)+(rand()-.5)*.24
        hit(rand()<.5?'heel2':'heel1',strength*(.061+.041*rand()),pan,.674+.182*rand(),j*.019*rand(),p)
      }
      if(rand()<.41)hit('buckle',strength*.072,bearing(p),.91+.25*rand(),.048,p)
    }
  }
}
