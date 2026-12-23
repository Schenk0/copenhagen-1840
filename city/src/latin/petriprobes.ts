import type {Volume} from '../lightSurvey'
import {
  axis,crown,east,endDoor,inside,north,organ,passage,south,towerRoom,westRoom,
} from './petriSite'

export const petriVolume:Volume={
  frame:axis,origin:[-20.5,-16.5],size:[87,86,32],
  contains:(x,n,y)=>{
    const a=Math.abs(n),b=Math.abs(x)
    if(x<westRoom-.627||x>21.327)return false
    if(x< -east){
      if(x>organ+.337)return y<9.95&&a<passage+.322
      return a<towerRoom+.352&&y<14.719
    }
    if(y>crown+.314)return false
    if(n<south+.334)return b<endDoor+.29&&n>south-.718&&y<3.6
    if(b<inside+.498&&n<north-.371)return true
    if(x>inside&&y<11.297)return a<5.109-Math.max(0,x-14)*.087-Math.max(0,x-19.02)*1.346
    return false
  }
}
