import type {Volume} from '../lightSurvey'
import {axis,ceiling,depth,door,doorA,doorB,gate,left,right,room} from './plan'

export const kladeboVolume:Volume={
  frame:axis,origin:[7.5,-11],size:[26,24,10],
  contains:(x,n,y)=>{
    if(y>ceiling||x<room.l||x>right||n< -depth-.1||n>.09)return false
    if(x>left){
      const u=(x-gate.x)*2/gate.w
      return n<-.29&&n>.31-depth||y<gate.spring+(gate.top-gate.spring)*Math.sqrt(1-u*u)
    }
    if(x>room.r)return -n>doorA&&-n<doorB&&y<door.top
    return -n>room.f&&-n<room.b
  }
}
