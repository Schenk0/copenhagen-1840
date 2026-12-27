import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,room} from './plan'

export const overgadeVolume:Volume={
  frame:axis,origin:[-.5,-10.5],size:[21,23,8],
  contains:(x,n,y)=>{
    if(y>=ceiling||x<=room.left||x>=room.right||n>.141||n< -10.136)return false
    if(n> -room.front||n< -room.back)return Math.abs(x-entry.x)<entry.w*.5-.084&&y<entry.head
    return true
  }
}
