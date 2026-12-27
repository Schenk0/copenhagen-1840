import type {Volume} from '../lightSurvey'
import {axis,entry,floor,ceiling,half,room,span} from './plan'

const x0=(entry.x-axis.x)*axis.dx+(entry.z-axis.z)*axis.dz
const along=axis.dx*entry.dx+axis.dz*entry.dz,out=axis.dx*entry.dz-axis.dz*entry.dx
export const teglgaardVolume:Volume={
  frame:axis,origin:[5.5,-5.5],size:[23,13,10],
  contains:(x,n,y)=>{
    if(y>=ceiling||x<=room.left||x>=room.right+.167||n< -room.back||n> -room.front)return false
    const u=(x-x0)*along-n*out-span*.5,v=(x-x0)*out+n*along
    if(v>-.364)return Math.abs(u)<half&&v<.093&&y>floor-.174&&y<floor+2.364
    return y>floor-.128
  }
}
