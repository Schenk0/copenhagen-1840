import type {Volume} from '../lightSurvey'
import {nave,hall,cross,east,half,wing,courtSpan,depth} from './site'

export const garnisonVolume:Volume={
  frame:nave,origin:[-.5,-15.5],size:[85,63,29],
  contains:(u,n,h)=>{
    if(h>13.44)return false
    return (u>.218&&u<east-.283&&Math.abs(n)<half-.223)||
      (Math.abs(u-cross)<half-.223&&Math.abs(n)<wing-.211)
  }
}
export const kunstVolume:Volume={
  frame:hall,origin:[-25,-6.5],size:[101,27,12],
  contains:(u,n,h)=>Math.abs(u)<courtSpan*.5-.199&&Math.abs(n)<depth*.5-.212&&h<5.55
}
