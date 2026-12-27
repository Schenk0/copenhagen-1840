import type {Volume} from '../lightSurvey'
import {axis,ceiling,depth,entry,floor,gate,room} from './plan'

// The courtyard lights the cutting bench through the back windows. Let
// daylight pass through the glazed screen, and into both ends of the port.
export const sadelVolume:Volume={
  frame:axis,origin:[0,-12.5],size:[22,27,9],
  contains:(x,n,y)=>{
    if(n>.146||n< -depth||y>=ceiling)return false
    if(Math.abs(x-gate.x)<gate.half)return y<gate.spring
    if(x<=room.left||x>=room.right||n< -room.back||y<floor-.166)return false
    if(n> -room.front)return Math.abs(x-entry.x)<entry.w*.5&&y<entry.head
    return n> -room.partition||x<room.return
  }
}
