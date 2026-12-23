import type {Volume} from '../lightSurvey'
import {north,cross,crown,depth,half} from './site'
import {lintel,opening,passage,rise,soffit,spring} from './plan'

export const gateVolume:Volume={
  frame:north,origin:[-5.5,-37],size:[23,77,20],
  contains:(u,n,y)=>{
    if(y<crown-.11){
      if(Math.abs(u)>opening+.19||n< -depth||n>.133)return false
      return y<spring+.17+rise*Math.sqrt(Math.max(0,1-(u/opening)**2))
    }
    const a=Math.abs(n-cross)
    return Math.abs(u)<=half+.073&&a<passage+.139&&
      y<lintel+.168+soffit*Math.sqrt(Math.max(0,1-(a/passage)**2))
  }
}
