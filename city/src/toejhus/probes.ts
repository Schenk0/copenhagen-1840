import type {Volume} from '../lightSurvey'
import {hall,length,half,start,end,aisle,bay,endDoors,gates,rows,vault} from './floor'

export const arsenalVolume:Volume={
  frame:hall,origin:[0,-12.5],size:[327,51,16],
  contains:(u,n,h)=>{
    const x=Math.abs(n)
    if(u<0||u>length||x>half+.115||h>6.643)return false
    if(u<start-.18||u>end+.18)return h<3.858&&endDoors.some(t=>Math.abs(n-t)<1.674)
    if(x>aisle+.187)return h<3.747&&gates.some(i=>Math.abs(u-rows[i])<1.838)
    if(x<.626&&Math.abs((u-start)/bay-Math.round((u-start)/bay))*bay<.611)return false
    return h<vault(Math.max(start,u),n)+.17
  }
}
