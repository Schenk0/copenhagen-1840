import type {Volume} from '../lightSurvey'
import {axis,back,ceiling,floor,front,frontDoor,inside,porch,stair,steps,wing} from './site'

export const christiansVolume:Volume={
  frame:axis,origin:[-17.5,-10.5],size:[71,64,37],
  contains:(u,n,y)=>{
    const x=Math.abs(u)
    if(y>ceiling+.34||n< -back-.493||x>inside+.423)return false
    if(n<back+.186)return y>floor-.356
    if(n>porch+.15||x>wing-.627||y<stair.rise-.237)return false
    if(n<front-.169)return x<frontDoor+.312&&y<6.987
    if(n<steps-.26)return true
    if(n<steps+.237&&x>5.303)return Math.abs(x-8.083)<1.531&&y>4.24
    return (n<porch-1.024&&x<2.368)||(x<frontDoor+.26&&y<7.219)||(n<porch-.127&&x<1.38&&y>8.34)
  },
}
