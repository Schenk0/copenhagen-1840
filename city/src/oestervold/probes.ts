import type {Volume} from '../lightSurvey'
import {axis} from './site'

export const magasinVolume:Volume={
  frame:axis,origin:[-.5,-.5],size:[829,18,9],
  contains:(u,n,h)=>u>0&&u<413&&n>=0&&n<=7.54&&h<3.413
}
