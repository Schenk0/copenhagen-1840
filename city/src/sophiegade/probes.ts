import type {Volume} from '../lightSurvey'
import {axis,ceil,entry,floor,room,stair} from './plan'

export const sophieVolume:Volume={
  frame:axis,origin:[-.5,-13],size:[13,28,21],
  contains:(x,n,y)=>{
    if(y>ceil+.12||x<.149||x>room.right+.176||n>0||n< -stair.back-.232)return false
    if(-n>room.back)return x<stair.right+.12
    if(y>floor-.133&&n<-.194)return true
    return y<3.19&&x<1.959&&(n<-.282||Math.abs(x-entry.x)<entry.w*.5)
  }
}
