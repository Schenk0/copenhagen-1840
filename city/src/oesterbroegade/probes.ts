import type {Volume} from '../lightSurvey'
import {position} from '../gates/site'
import {alley,axis,carriage,ceiling,entry,floor,passage,room,yard} from './plan'

function arch(x:number,n:number,y:number,g:typeof carriage){
  const u=(x-g.x)*2/g.w
  return Math.abs(u)<.987&&n<.135&&n> -g.depth-.105&&y<g.h-g.rise*(1-Math.sqrt(1-u*u))
}

export const oesterbroegadeVolume:Volume={
  frame:axis,origin:[-.5,-11.5],size:[39,25,11],
  contains:(x,n,y)=>{
    if(arch(x,n,y,carriage))return true
    if(y>=ceiling||n> .153||n< -room.back||x<room.left||x>13.623)return false
    if(n> -room.front)return Math.abs(x-entry.x)<entry.w*.5&&y>.128&&y<entry.head
    return y>floor-.182&&(x<room.right||x>8.254&&n> -4.948)
  }
}

// The crooked passage and the open double door share one light field.
// A walker in the yard can see the workshop and the tavern in one glance.
export const littleVolume:Volume={
  frame:axis,origin:[-5.5,-43],size:[39,39,9],
  contains:(x,n,y)=>{
    if(y>=3.33)return false
    if(-n>yard.near+.194&&-n<yard.far-.194&&x>yard.x-.068&&x<yard.x+yard.depth-.233)return true
    const [u,v]=position(alley,axis.point(x,n))
    if(arch(u,v,y,passage))return true
    return u>.611&&u<3.939&&v<-.261&&v> -2.569&&y>.34
  }
}
