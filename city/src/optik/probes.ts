import type {Volume} from '../lightSurvey'
import {axis,ceiling,entry,floor,opening,room,test} from './plan'

export const optikVolume:Volume={
  frame:axis,origin:[5,-12],size:[28,26,9],
  contains:(x,n,y)=>{
    if(y<floor-.136||y>ceiling-.033||n>.107||-n>test.back-.03)return false
    if(-n<room.front)return Math.abs(x-entry.x)<entry.w*.5-.056&&y<entry.rail
    if(-n<room.back)return x>room.left+.042&&x<room.right-.042
    if(-n<test.front)return x>opening.l+.052&&x<opening.r-.052&&y<opening.head
    return x>test.left+.043&&x<test.right-.044
  }
}
