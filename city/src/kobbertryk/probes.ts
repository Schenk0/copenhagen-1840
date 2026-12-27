import type {Volume} from '../lightSurvey'
import {axis,ceil,entry,floor,room} from './plan'

export const kobbertrykVolume:Volume={
  frame:axis,origin:[-.5,-12],size:[19,27,10],
  contains:(x,n,y)=>{
    if(y>=ceil||x<room.left||x>room.right||n< -room.back)return false
    if(n> -room.front)return n<=.154&&Math.abs(x-entry.x)<entry.w*.5&&y>.52&&y<entry.head
    return y>floor-.184
  }
}
