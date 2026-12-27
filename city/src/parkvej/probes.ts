import type {Volume} from '../lightSurvey'
import {position} from '../gates/site'
import {axis,gate,shed,smithy} from './plan'

export const parkvejVolume:Volume={
  frame:axis,origin:[-.5,-24],size:[39,50,10],
  contains:(x,n,y)=>{
    if(n> -gate.depth-.163){
      const u=(x-gate.x)*2/gate.w
      return n<.11&&Math.abs(u)<.988&&y<gate.h-gate.rise*(1-Math.sqrt(1-u*u))
    }
    const [k,v]=position(smithy,axis.point(x,n))
    return y<shed.high&&Math.abs(k)<shed.half-.108&&v>shed.back+.137&&v<shed.front+.041
  }
}
