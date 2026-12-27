import type {Volume} from '../lightSurvey'
import {axis,ceil,floor,gate,room,stair} from './site'

export const hotelVolume:Volume={
  frame:axis,origin:[5.5,-11],size:[40,24,26],
  contains:(x,n,y)=>{
    const d=-n
    if(d<0||d>stair.back+.15||y>ceil+.159)return false
    if(x>stair.right)return y<3.471&&x<gate.x+gate.half+.11&&
      (x>gate.x-gate.half-.11||Math.abs(d-room.door)<.937)
    if(x>=stair.left-.15)return d>stair.front-.14
    return y>=floor-.139&&(x>room.right?Math.abs(d-room.door)<.919:
      x>room.left-.152&&d>.216&&d<room.back+.116)
  }
}
