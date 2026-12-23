import {ceiling,depth,floor as main,hall,room as sal,stair as stairs} from './academy/room'
import type {Volume} from '../lightSurvey'
import {axis,entry,floor,room,stair} from './lodging/site'

export const lodgingVolume:Volume={
  frame:axis,origin:[0,-11.5],size:[19,24,22],
  contains:(x,n,y)=>{
    const d=-n
    if(y>room.ceil+.124||x<.138||x>stair.right+.161||d<.204)return false
    if(d>room.back+.22)return d<11.262&&Math.abs(x-entry.x)<entry.w*.5&&y<entry.h
    return x<room.right+.143?y>floor-.11:d>stair.front-.17
  }
}

export const academyVolume:Volume={
  frame:hall,origin:[-9.5,-13],size:[51,28,28],
  contains:(x,n,y)=>{
    const d=-n
    if(y>ceiling+.159||x<sal.left-.197||x>stairs.right+.164||d<.128||d>depth-.169)return false
    if(y>main-.246&&x<sal.right+.248)return true
    if(y>11.312)return false
    return x>stairs.left-.215&&d>stairs.front-.191||x>1.653&&d>9.254&&y<main
  }
}
