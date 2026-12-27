import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,floor,room} from './plan'

export const lysVolume:Volume={
  frame:axis,origin:[-.5,-11],size:[11,25,8],
  contains:(x,n,y)=>{
    if(y>=ceiling||x<room.left||x>room.right||n< -room.back)return false
    if(n> -room.front)return n<=.154&&Math.abs(x-entry.x)<entry.w*.5&&y>.128&&y<entry.head
    return y>floor-.184
  }
}
