import type {Volume} from '../lightSurvey'
import {ward,half,width} from './site'

export const wardVolume:Volume={
  frame:ward,origin:[-43.5,-7],size:[175,29,12],
  contains:(u,n,h)=>Math.abs(u)<half-.12&&Math.abs(n)<width*.5-.278&&h<5.088
}
