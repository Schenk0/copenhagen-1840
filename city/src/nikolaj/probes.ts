import type {Volume} from '../lightSurvey'
import {axis,balcony,clockDepth,deck,end,gate,inner,inset,ledge,loft,porch,roof,terraceDoor,walkDoor,watch} from './site'

export const nikolajVolume:Volume={
  frame:axis,origin:[-8.5,-7],size:[49,29,98],
  contains:(x,n,y)=>{
    const a=Math.abs(n)
    if(y>=roof-.13)return false
    if(x>end-.096 && y<ledge-.173){
      if(x>porch+.39 || y<deck-.11)return false
      if(x>porch-1.11)return a<3.75 && y<4.96+4.54*Math.sqrt(Math.max(0,1-(a/3.73)**2))
      return a<4.34
    }
    if(y<3.66 && a<gate+.28 && Math.abs(x)<end+.38)return true
    if(y>=ledge-.14 && y<ledge+2.42 && x>=inset && x<end-.19 && Math.abs(n+terraceDoor.x)<terraceDoor.r+.12)return true
    if(y>=balcony-.14 && y<balcony+2.42 && n<=-inner && n> -clockDepth+.15 && Math.abs(x+walkDoor.x)<walkDoor.r+.12)return true
    if(y>watch-.26 && y<loft-.27 && Math.max(Math.abs(x)-6,a-5.3)<.244){
      if((Math.abs(a-2.165)<1.17 || Math.abs(Math.abs(x)-2.347)<1.17) && y<watch+5.09)return true
    }
    const margin=y>loft?.58:y>balcony?.29:.08
    return x>-inset-margin && x<(y<ledge?5.406:inset)+margin && a<inner+margin
  }
}
