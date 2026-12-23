import {along,clamp,dist} from '../geometry'
import {pt} from './petriSite'

export const south=21.229,arcade=26.921,north=31.772,end=52.222
export const left=-68.955,right=-17.882,stride=(right-left)/10
export const xAt=(i:number)=>left+i*stride
export const doorway=xAt(4.75),threshold=.268
export const wall=.491,ledge=6.313,spring=3.376,vaultTop=5.978

// The Larslejsstræde wing follows the old property boundary at an
// angle. The opposite wing is nearly perpendicular to the long chapel.
export const eastEdge=(n:number)=>-43.542-.0213*(n-north)
export const westEdge=(n:number)=>-68.17-.13594*(n-14.74)
export const outer=(west:boolean,n:number)=>west?westEdge(n):eastEdge(n)
export const garden=(west:boolean,n:number)=>outer(west,n)+(west?5.817:-5.58)
export const sideLine=(west:boolean)=>{
  const a=pt(garden(west,north),north),b=pt(garden(west,end),end)
  return {f:west?along(b,a):along(a,b),length:dist(a,b),depth:west?5.764:5.58}
}
export const gateN=north+.375*(end-north),gateX=garden(false,gateN)
export const entrance=pt(doorway,south)
export const gate=pt(gateX,gateN)
export const inWing=(x:number,n:number,s:boolean,padding=0)=>{
  const sign=s?-1:1
  return sign*(outer(s,n)-x)>=padding&&sign*(x-garden(s,n))>=padding
}
export function kapelLevel(x:number,n:number){
  if(n<south-1.11||n>end||x< -74.11||x>right)return
  if(n<south){
    if(Math.abs(x-doorway)<1.164)return threshold*clamp((n-south+1.084)/.787,0,1)
  }else if(n<=north){
    if(x>=westEdge(n))return threshold
  }else{
    if(inWing(x,n,true)||inWing(x,n,false))return threshold
    if(Math.abs(n-gateN)<1.373)return threshold*clamp((x-gateX+1.142)/.912,0,1)
  }
}
