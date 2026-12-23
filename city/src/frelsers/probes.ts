import type {Volume} from '../lightSurvey'
import {axis,core,eaves,floor,gallery,gate,stoneTop,tower} from './site'
import {drumInside,halfRoom,loft,passage,stairDoor,transept,upper,vestibule} from './landings'

export const frelsersTowerVolume:Volume={
  frame:axis,origin:[-27.5,-10],size:[28,41,117],
  contains:(x,n,y)=>{
    const u=x-tower,s=Math.abs(n),a=Math.abs(u),reach=Math.max(s,a)
    if(y<floor-.28||y>gallery+2.408)return false
    if(y>gallery-.16)return (u*u+n*n)<2.78**2
    if(y>stoneTop)return reach<drumInside+.21&&a+s<drumInside*Math.SQRT2+.23
    if(y>=eaves-.32)return reach<upper+.236
    if(y<4.786&&s<gate+.146&&u>=-core+.046&&u<=core-.089)return true
    if(a>halfRoom+.197)return false
    if(y>loft-.234&&s<halfRoom+.192)return true
    if(n<-passage+.134&&s<transept+.14)return true
    if(y<5.24&&Math.abs(u-stairDoor.x)<stairDoor.r+.149&&n> -passage-.134&&n<0)return true
    if(y>loft-.218&&u>1.977&&n> -passage-.134&&n<0)return true
    return n> -vestibule-.191&&n<transept+.161
  }
}
