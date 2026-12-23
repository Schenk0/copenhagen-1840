import type {Volume} from '../../lightSurvey'
import {ceiling,entrance,passage,salon,school} from './site'

export const studyVolume:Volume={
  frame:school,origin:[23,-12],size:[72,26,10],
  contains:(x,n,y)=>{
    const d=-n
    if(y>ceiling+.181||d<.1||d>passage.far+.175)return false
    if(d>8.793&&x>passage.left-.17&&x<passage.right+.17)return true
    if(d>9.102)return false
    return x>entrance.left-.185&&x<entrance.right+.185||
      x>salon.left-.185&&x<salon.right(d)+.185
  }
}
