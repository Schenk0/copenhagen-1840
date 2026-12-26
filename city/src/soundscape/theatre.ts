import {applause,beat,boardClacks,grinder,hold,juggler,puppets,rope} from '../gadeliv/signals'
import {dist,random,type P} from '../geometry'
import type {Hit,Clip} from './work'

// Test the interval crossed by this frame. If the player jumps across
// the map or brings back a background tab, let the old cues pass in silence.
export function theatre(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const rand=random(72149)
  let last=-1
  const course=12*beat
  function hands(q:P,volume:number){
    const shift=bearing(q)
    hit('hand0',volume*.29,shift-.19,.897+rand()*.237,0,q)
    hit('hand1',volume*.212,shift+.21,.837+rand()*.291,.036*rand()+.025,q)
  }
  function play(q:P,clip:Clip,gain:number,pitch=1){
    hit(clip,gain,bearing(q),pitch,0,q)
  }
  return (time:number,eye:P)=>{
    const dt=time-last
    last=time
    if(dt>.22||dt<=0)return
    const cue=(cycle:number,at=0)=>
      Math.floor((time-at)/cycle)!==Math.floor((time-dt-at)/cycle)

    if(dist(eye,juggler)<21){
      const offset=beat-hold
      if(cue(beat,offset)){
        const n=Math.floor((time-offset)/beat)%12
        if(n!==8&&n!==9)play(juggler,'tap',near(juggler,12)*(n===10?.383:.204),.916+rand()*.153)
      }
      for(const at of applause)if(cue(course,at))hands(juggler,near(juggler,21)*(.671+rand()*.348))
    }
    if(dist(eye,puppets)<28){
      for(const at of boardClacks)if(cue(12,at)){
        play(puppets,'board',near(puppets,21)*.362,1.04+rand()*.261)
      }
      if(cue(12,6.85)){
        const alternate=Math.floor((time-6.85)/12)%2
        play(puppets,alternate?'chuckle':'laugh',near(puppets,28)*.354,1+rand()*.106)
      }
    }
    if(dist(eye,grinder)<24){
      if(cue(.725))play(grinder,'maul',near(grinder,14)*.167,.716+.061*rand())
      if(cue(5.8,.64)||cue(5.8,3.19))play(grinder,'grind',near(grinder,24)*.237,.978+.048*rand())
    }
    if(dist(eye,rope)<29){
      if(cue(8,5.32)){
        const long=time%16<8
        play(rope,long?'surprise':'gasp',near(rope,29)*.368,.97+.143*rand())
      }
      if(cue(8,6.92)){
        hands(rope,near(rope,22))
        play(rope,'talk3',near(rope,19)*.186,1.02+rand()*.084)
      }
    }
  }
}
