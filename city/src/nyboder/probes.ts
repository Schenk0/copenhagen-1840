import type {Volume} from '../lightSurvey'
import {axis,ceiling,clear,depth,exitN,exitX,floor,head,rooms,wall} from './elephant'

// A single sparse lattice keeps both doors lit across the open yard.
// Reserve the shared fireplace and the narrow stair enclosure.
export const nyboVolume:Volume={
  frame:axis,origin:[-2,-25.5],size:[19,53,6],
  contains:(u,n,y)=>{
    if(y<floor-.014||y>ceiling-.023)return false
    const rear=n<exitN*.5
    const x=rear?exitX-u:u,d=rear?n-exitN:-n
    const edge=Math.min(d,depth-d)
    if(edge<-.103)return false
    if(edge<wall)return Math.abs(x)<clear&&y<head
    const room=rooms[rear?1:0]
    if(x<room.l+.037||x>room.r-.037)return false
    return !room.blocks.some(([l,r,a,b,h])=>h===ceiling&&x>l-.01&&x<r+.01&&d>a-.01&&d<b+.01)
  }
}
