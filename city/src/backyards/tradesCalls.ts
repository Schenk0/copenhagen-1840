import type {P} from '../geometry'
import type {Clip,Hit} from '../soundscape/work'

type Call={time:number;source:P;clip:Clip;gain:number;pitch:number;radius:number}
let pending:Call|undefined

// A moving part or a singing bird offers its cue on the visible beat.
// Only a fresh cue reaches the existing spatial mixer when sound is on.
export function tradeCue(time:number,source:P,clip:Clip,gain:number,pitch:number,radius:number){
  pending={time,source,clip,gain,pitch,radius}
}

export function tradeCalls(time:number,hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  if(!pending)return
  const cue=pending
  pending=undefined
  if(Math.abs(time-cue.time)>.287)return
  const gain=near(cue.source,cue.radius)*cue.gain
  if(gain>.007)hit(cue.clip,gain,bearing(cue.source),cue.pitch,0,cue.source)
}
