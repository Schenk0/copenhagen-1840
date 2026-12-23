import type {Volume} from '../lightSurvey'
import {
  doorway,end,gateN,gateX,inWing,north,right,south,vaultTop,westEdge,
} from './kapelSite'
import {axis} from './petriSite'

export const kapelVolume:Volume={
  frame:axis,origin:[-74.5,20.5],size:[116,66,14],
  contains:(x,n,y)=>{
    if(y>vaultTop+.244||n>end-.074||x>right-.073||x<westEdge(n)+.061)return false
    if(n<south+.1)return n>south-.35&&Math.abs(x-doorway)<1.101&&y<4.2
    if(n<north-.082)return true
    if(x>gateX-.28&&x<gateX+.346&&Math.abs(n-gateN)<1.536&&y<4.3)return true
    return inWing(x,n,true,.046)||inWing(x,n,false,.046)
  }
}
