import type {Volume} from '../lightSurvey'
import {axis,ceil,entry,floor,room} from './plan'

export const parykVolume:Volume={
  frame:axis,origin:[2.5,-7],size:[21,16,9],
  contains:(x,n,y)=>{
    if(y<floor-.134||y>ceil-.026||n>.115||-n>room.back-.067)return false
    if(-n<room.front)return Math.abs(x-entry.x)<entry.w*.5-.057&&y<entry.rail
    return x>room.left+.055&&x<room.right-.054
  }
}
