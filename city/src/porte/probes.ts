import type {Volume} from '../lightSurvey'
import {eastGate,front,westGate,type Gate} from './approaches'

function vault(g:Gate):Volume{
  const depth=g.front-g.back
  const cells=Math.ceil(2*depth)
  return {
    frame:front(g),origin:[-2.5,-(cells+1)/2],size:[11,cells+3,11],
    contains(x,n,y){
      if(Math.abs(x)>g.opening+.18||n< -depth-.09||n>.133)return false
      return y<g.spring+.17+g.rise*Math.sqrt(Math.max(0,1-(x/g.opening)**2))
    }
  }
}

export const westVolume=vault(westGate)
export const eastVolume=vault(eastGate)
