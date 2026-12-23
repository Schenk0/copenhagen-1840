import {insideRidingRoom} from './roomsPlan'
import {covered} from './bendPlan'
import type {Volume} from '../lightSurvey'
import {cross} from './site'
import {midway,span,inner,step,pier,depth,reveal} from './rankPlan'

const {abs,max}=Math
const pitch=(step-pier)*.5

export const stables:Volume={
  frame:cross(0,midway),origin:[-85,-70],size:[341,311,27],
  contains:(u,n,h)=>{
    if(insideRidingRoom(u,n,h))return true
    if(covered(abs(u),midway-n,h))return true
    const d=abs(u)-inner,t=n+span*.5
    if(t<.425||t>span-.425||d<-.05||d>=depth||h>5.841)return false
    const a=abs(t%step-step*.5)
    if(d<reveal)return a*a+max(h-3.79,0)**2<pitch*pitch
    const b=(d-(depth+reveal)*.5)*pitch/((depth-reveal)*.5)
    return Math.min(a*a,b*b)+max(h-3.79,0)**2<pitch*pitch
  }
}
