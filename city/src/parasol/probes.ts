import type {Volume} from '../lightSurvey'
import {axis,ceil,entry,floor,frontage,point,room,salon,stair} from './plan'

export const parasolVolume:Volume={
  frame:axis,origin:[-.5,-13.5],size:[16,29,15],
  contains:(x,n,y)=>{
    if(y>ceil+.073||x<.274||x>room.right+.081||-n<.061||-n>stair.back+.079)return false
    if(-n>salon)return x<stair.side+.082
    const [u,v]=frontage(point(x,-n))
    if(v<0)return false
    if(y>floor-.152)return v>room.wall-.119&&-n>room.front-.082
    if(v<room.wall)return Math.abs(u-entry.u)<entry.w*.5&&y<entry.top
    return x>stair.left-.116&&x<(-n<2.901?5.281:stair.right+.131)
  }
}
