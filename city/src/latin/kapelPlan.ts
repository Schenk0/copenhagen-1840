import type {P} from '../geometry'
import {arcade,doorway,end,garden,gateN,gateX,left,north,outer,right,south,westEdge,xAt} from './kapelSite'
import {pt} from './petriSite'

function box(a:number,b:number,n:number,d:number):P[]{
  return [pt(a,n),pt(a,d),pt(b,d),pt(b,n)]
}
const face=(x:(n:number)=>number,a:number,b:number,d:number):P[]=>[
  pt(x(a),a),pt(x(a)+d,a),pt(x(b)+d,b),pt(x(b),b),
]

export const chapelWalls:P[][]=[
  box(left,doorway-.963,south,south+.683),box(doorway+.963,right,south,south+.683),
  box(right-.481,right,south,north),box(right,-9.727,21.14,26.799),
  box(xAt(1)-.113,xAt(4)+.139,arcade-.224,north),
  box(xAt(5)-.147,right,arcade-.224,north),
  face(westEdge,south,north,.513),
  face(westEdge,north,end,1.081),
  box(xAt(4),xAt(4)+.725,27.792,30.751),
  box(xAt(5)-.778,xAt(5),27.792,30.751),
  ...[1,6,8].map(i=>box(xAt(i+.5)-1.967,xAt(i+.5)+1.967,south+.611,south+1.411)),
  face(n=>garden(true,n),north,end,-.682),
  face(n=>outer(false,n),north,end,-1.099),
  face(n=>garden(false,n),north,gateN-1.248,.642),
  face(n=>garden(false,n),gateN+1.248,end,.653),
  box(left-4.204,left+1.311,end-.503,end),box(-49.716,-43.952,end-.507,end),
  box(-73.666,-68.455,end,end+4.523),box(-47.823,-43.899,end,end+4.523),
  box(garden(true,north)-.122,xAt(1),north-.637,north),
  box(xAt(4),garden(false,north)+.142,north-.639,north),
  ...Array.from({length:9},(_,j)=>box(xAt(j+1)-.294,xAt(j+1)+.294,arcade-.294,arcade+.294)),
  ...[1,-1].map(s=>box(xAt(5)-.309,xAt(5)+.309,(south+arcade+.304)*.5+s*1.715,s>0?arcade:south)),
  ...[1,-1].map(s=>box(doorway+s*.921,doorway+s*1.134,south-.903,south+.237)),
  ...[1,-1].map(s=>box(gateX-1.291,gateX+.17,gateN+s*1.174,gateN+s*1.538)),
]
const route=(...p:P[])=>p.map(([x,n])=>pt(x,n))
export const chapelPaths=[
  route([doorway,15.996],[doorway,24.092],[-46.018,26.84],[-46.386,39.46],[-55.458,gateN],[-57.139,69.157]),
  route([-66.528,24.298],[-19.143,24.298]),
  route([-66.528,24.298],[-67.301,32.253],[-70.307,50.044]),
]
export function kapelCamera(x:number,n:number,h:number){
  if(x>right||n<south-.01||n>end||x<westEdge(n))return
  // Relief panels, hinges and ironwork project into the aisle.
  if(n<arcade&&(x>right-.993||x<westEdge(n)+1.219))return true
  if(n<south+.599&&Math.abs(x-doorway)<1.17&&h>2.914)return true
  if(Math.abs(x-gateX)<.672&&Math.abs(n-gateN)<1.411&&h>2.891)return true
  if(Math.abs(x-xAt(5))<.493&&n<arcade&&h>3.703)return true
}
