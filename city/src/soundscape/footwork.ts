import clips from '../../assets/sound/clips.json'
import type {P} from '../geometry'

export const heels=['heel0','heel1','heel2','heel3','heel4','heel5'] as const

// Six separate field-recorded strikes. Trim their different lead-ins
// so each heel lands on the animated contact, then let the sole roll
// forward. Some recordings already contain a second impact.
export function cobbles(ctx:BaseAudioContext,bank:AudioBuffer,stone:AudioBuffer){
  const sr=ctx.sampleRate
  const grit=stone.getChannelData(0)
  const contact=[.044,.028,.033,.019,.042,.016]
  const roll=[0,.092,.064,.107,0,.053]
  const tone=[3230,1910,4930,2690,4140,1520]
  return heels.map((name,i)=>{
    const trim=contact[i]
    const [start,duration]=clips[name]
    const clip=ctx.createBuffer(1,Math.floor(sr*(duration-trim)),sr)
    const wave=clip.getChannelData(0)
    bank.copyFromChannel(wave,0,Math.floor(sr*(start+trim)))
    const toe=Math.round(sr*roll[i]),advance=.74+.064*i
    const cut=1-Math.exp(-2*Math.PI*tone[i]/sr)
    let soft=0
    for(let j=0;j<wave.length;j++){
      soft+=cut*(wave[j]-soft)
      const shoe=.76*soft+.24*wave[j]
      // Take the rough scrape after the tap, leaving out the sharp tick.
      const k=Math.floor((j-toe)*advance+sr*.071)
      const sand=toe&&j>=toe&&k<grit.length?grit[k]*Math.min(1,(j-toe)/(sr*.008)):0
      wave[j]=(shoe+1.23*sand)*Math.min(1,j/(sr*.004),(wave.length-j)/(sr*.023))
    }
    return clip
  })
}

// Keep the closest audible foot on each side of the listener. A passerby
// can take precedence over a more distant group, never the reverse.
export function passingFeet(){
  const last=[-1,-1],distance=[0,0]
  return (time:number,range:number,pan:number,q:P,screened:(q:P)=>boolean)=>{
    const side=pan<0?0:1
    if(time-last[side]<.145||time-last[1-side]<.072)return false
    if(time-last[side]<.27&&range>distance[side]*.73)return false
    if(screened(q))return false
    last[side]=time
    distance[side]=range
    return true
  }
}
