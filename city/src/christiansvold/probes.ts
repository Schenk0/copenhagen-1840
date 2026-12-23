import type {Volume} from '../lightSurvey'
import {amager,depth} from './site'
import {opening,spring,archRise} from './plan'

export const amagerVolume:Volume={
  frame:amager,origin:[-2.5,-35],size:[11,72,12],
  contains:(u,n,y)=>Math.abs(u)<opening+.17&&n> -depth-.11&&n<.148&&
    y<spring+.17+archRise*Math.sqrt(Math.max(0,1-(u/opening)**2))
}
