import type {Volume} from '../lightSurvey'
import {axis} from './site'
import {big,small,store,centre,bay,wallDepth} from './holmPlan'

export const holmVolume:Volume={
  frame:axis,origin:[7.5,46],size:[29,57,9],
  contains:(x,n,y)=>{
    const {street,yard,start,end}=store
    if(y>3.669||n<start+.197||n>end-.197||x<street-.14||x>yard+.14)return false
    if(x>=street+wallDepth-.244&&x<=yard-wallDepth+.244)return true
    if(y>3.04)return false
    const u=(n-centre)*(x<street+1?1:-1)
    return Math.abs(u)<big+.176||Math.abs(u+bay*4)<small+.123
  },
}
