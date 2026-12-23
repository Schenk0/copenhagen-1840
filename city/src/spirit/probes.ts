import type {Volume} from '../lightSurvey'
import {
  axis,choir,hallHeight,hospital,inner,nave,outer,porch,porchDoor,step,tower,vault,west,westDoor,western,
} from './site'

export const spiritVolume:Volume={
  frame:axis,origin:[.5,-15],size:[105,53,31],
  contains:(x,n,y)=>{
    if(y>vault+.427||x<west-.349||x>51.58)return false
    if(n<-inner-.393){
      if(n<-outer+.154)return Math.abs(x-porch)<2.824&&n>step+.143&&y<6.113
      return y<4.181&&(Math.abs(x-western)<westDoor+.217||Math.abs(x-porch)<porchDoor+.212)
    }
    if(x>=tower[0]+.258&&n>tower[2]+.371)return false
    if(x>nave-.847)return Math.abs(n)<choir+.537-Math.max(0,x-48.033)*.857
    return n<inner+.447
  }
}

export const hospitalVolume:Volume={
  frame:axis,origin:[-4.5,10.5],size:[27,67,16],
  contains:(x,n,y)=>{
    const {a,b,south,end,door}=hospital
    if(y>hallHeight+.277||n<south+.422||n>end-.448)return false
    if(x>a+.421&&x<b-.39)return true
    return Math.abs(n-door)<1.186&&x>a-.155&&x<b+.142&&y<4.31
  }
}
