import type {Volume} from '../lightSurvey'
import {archHeight,axis,ceil,depth,entry,floor,room} from './plan'

// The passageways receive light from both ends. Include them in the
// shop lattice so stepping under the arch has the same exposure change.
export const svaneVolume:Volume={
  frame:axis,origin:[-2.5,-10.5],size:[35,23,10],
  contains:(x,n,y)=>{
    if(n>.117||n< -depth||y>ceil+.036)return false
    const high=archHeight(x,-n)
    if(high!==undefined)return y<high-.029
    if(y<floor-.136||-n>room.back-.055)return false
    if(-n<room.front)return Math.abs(x-entry.x)<entry.w*.5&&y<entry.head
    return x>room.left+.048&&x<room.right-.048
  }
}
