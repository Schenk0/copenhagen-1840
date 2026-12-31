import type {P} from '../geometry'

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
