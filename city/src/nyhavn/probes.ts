import type {Volume} from '../lightSurvey'
import {axis,entry,floor,room,stair} from './lodging/site'

export const lodgingVolume:Volume={
  frame:axis,origin:[0,-11.5],size:[19,24,22],
  contains:(x,n,y)=>{
    const d=-n
    if(y>room.ceil+.124||x<.138||x>stair.right+.161||d<.204)return false
    if(d>room.back+.22)return d<11.262&&Math.abs(x-entry.x)<entry.w*.5&&y<entry.h
    return x<room.right+.143?y>floor-.11:d>stair.front-.17
  }
}
