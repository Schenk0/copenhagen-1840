import type {Volume} from '../lightSurvey'
import {back,deck,entry,shed} from './site'

// Keep the outer row of samples in the two doorways and the upper
// samples between the sloping roof planes, clear of the eaves.
export const peblingeVolume:Volume={
  frame:shed,origin:[-3.25,-4.375],size:[14,11,10],
  contains:(x,n,y)=>{
    if(y<deck||Math.abs(x)>2.83||y>4.165-.839*Math.abs(n+1.9))return false
    if(n>-.144)return n<.163&&Math.abs(x)<entry&&y<2.253
    if(n< -3.652)return n> -3.912&&x>back[0]&&x<back[1]&&y<2.253
    return true
  }
}
