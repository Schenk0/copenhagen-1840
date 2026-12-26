import type {Volume} from '../lightSurvey'
import {axis,left,right,outer,depth,entry,pass,rise,drillStart,drillEnd,low,high,drillHeight} from './site'

export const springVolume:Volume={
  frame:axis,origin:[215.5,-.5],size:[92,22,13],
  contains:(u,n,h)=>{
    if(u<left||u>outer||n<0)return false
    if(u>right-.055){
      if(n>entry||h>3.946)return false
      return u>right+.211||Math.abs(n-pass)<1.279&&h<3.331
    }
    const crest=1-Math.abs(2*n/depth-1)
    return n<=depth&&h<rise+1.858*crest
  }
}

export const drillVolume:Volume={
  frame:axis,origin:[45.5,-.5],size:[276,31,14],
  contains:(u,n,h)=>u>drillStart&&u<drillEnd&&n>low&&n<high&&h<drillHeight
}
