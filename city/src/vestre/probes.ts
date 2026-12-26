import type {Volume} from '../lightSurvey'
import {depth,doors,half,playhouse} from './site'

export const theatreVolume:Volume={
  frame:playhouse,origin:[-7.5,-26.5],size:[31,55,23],
  contains:(x,n,y)=>{
    if(Math.abs(x)>half+.091||n< -depth-.089||n>.09||y>10.824)return false
    return n<-.19||(y<3.86&&doors.some(d=>Math.abs(x-d)<1.238))
  }
}
