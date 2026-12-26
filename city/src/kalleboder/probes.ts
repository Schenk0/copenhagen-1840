import type {Volume} from '../lightSurvey'
import {deep,half,hall,high} from './site'

export const societyVolume:Volume={
  frame:hall,origin:[-10.5,-12.5],size:[43,27,17],
  contains:(u,n,h)=>Math.abs(u)<half-.111&&n>-deep+.111&&h<high&&
    (n<-.11||Math.abs(u)<1.164&&n<.247&&h<3.135)
}
