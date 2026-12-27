import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,floor,right,room} from './plan'

export const syposeVolume:Volume={
  frame:axis,origin:[3,-7],size:[17,17,8],
  contains:(x,n,y)=>{
    if(y>=ceiling||x<=room.left||x>=right(-n)||n< -room.back)return false
    if(n> -room.front)return n<=.152&&Math.abs(x-entry.x)<entry.w*.5&&y>.138&&y<entry.head
    return y>floor-.155
  }
}
