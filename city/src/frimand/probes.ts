import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,floor,room} from './plan'

export const frimandVolume:Volume={
  frame:axis,origin:[-.25,-6.25],size:[22,15,9],
  contains:(x,n,y)=>{
    if(y<floor-.142||y>=ceiling||x<=room.left||x>=room.right||n< -room.back)return false
    if(n> -room.front)return n<=.267&&Math.abs(x-entry.x)<entry.w*.5-.043&&y<entry.bar
    return true
  }
}
