import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,floor,room} from './plan'

export const holmensgadeVolume:Volume={
  frame:axis,origin:[0,-7],size:[16,17,9],
  contains:(x,n,y)=>{
    if(y>=ceiling||x<=room.left||x>=room.right||n< -room.back)return false
    if(n> -room.front)return n<=.143&&Math.abs(x-entry.x)<entry.w*.5&&y>.138&&y<entry.head
    return y>floor-.155
  }
}
