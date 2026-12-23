import {dist,type P} from '../geometry'
import {face,pt,rect} from './site'

export const lodge=face(40.819,21.739,35.42,21.241)
export const width=5.623,depth=4.214

export const stoneHeaps=[
  [34.59,21.27,2.351,1.816,1.273],
  [36.18,17.64,1.896,1.484,.939],
  [46.78,22.69,2.581,1.824,1.357],
  [47.78,20.78,1.836,1.626,.978],
  [43.12,27.92,1.906,1.136,.752],
  [33.82,24.27,1.541,1.28,.813],
]

type Stack=[x:number,n:number,degrees:number,w:number,d:number,goods:'lumber'|'roundwood'|'deals']
const stacks:Stack[]=[
  [30.74,-11.43,11,4.745,1.21,'lumber'],
  [31.39,-12.813,12,3.664,1.26,'deals'],
  [83.72,-10.984,-8,3.838,1.473,'roundwood'],
  [84.211,-9.376,-7,4.681,1.183,'lumber'],
  [84.894,-8.038,-7,3.546,1.363,'deals'],
  [92.16,-11.116,73,4.787,1.249,'lumber'],
  [96.7,-8.992,75,3.794,1.47,'roundwood'],
  [5.01,18.999,71,4.812,1.221,'lumber'],
  [6.474,18.167,76,3.563,1.32,'deals'],
]
export const timber=stacks.map(([x,n,deg,w,d,name])=>{
  const a=deg*Math.PI/180
  const g=face(x,n,x+Math.cos(a),n+Math.sin(a))
  return {g,name,area:rect(g,-w/2,w/2,-d/2,d/2)}
})

// The carpenter's work is laid out on the ground, well clear of the
// fire service's practice space in the middle of the former churchyard.
export const truss=face(88.484,-9.655,89.546,-2)
export const barrows=[
  face(44.917,18.477,48.339,17.88),face(52.083,-13.496,54.926,-14.964),
]
export const farmstead=face(30.641,-16.969,35.274,-16.118)
export const cooper=face(90.585,-16.143,85.314,-15.938)

// Plank palings on either side of Kirkestien leave several cross paths.
const boundaries:[x:number,n:number,u:number,v:number,h:number,rail?:boolean][]=[
  [62.806,-27.676,62.749,-30.789,1.712],
  [63.022,-16.916,62.744,-14.445,1.961],
  [62.887,-8.863,62.939,-5.309,1.753],
  [56.062,-17.283,55.998,-11.615,1.233,true],
  [56.122,7.138,56.187,16.368,1.069,true],
  [55.676,34.48,55.795,37.346,1.708],
  [62.984,20.599,63.447,25.582,1.824],
  [80.873,22.149,80.969,14.279,1.947],
  [80.899,9.351,81.29,-1.709,1.904],
  [98.764,-5.144,105.651,-5.431,1.721],
  [106.859,-19.756,107.013,-26.481,1.829],
  [34.31,29.88,49.47,30.117,1.009,true],
  [49.47,30.117,49.648,25.082,1.134,true],
  [9.141,15.137,11.798,22.193,.846,true],
]
export const fences=boundaries.map(([x,n,u,v,h,rail])=>{
  const g=face(x,n,u,v),len=dist(pt(x,n),pt(u,v))
  return {g,len,h,rail,area:rect(g,-.063,len+.063,-.072,.072)}
})

export const depots=[
  rect(lodge,-width/2-.117,width/2+.117,-depth-.067,.161),
  ...stoneHeaps.map(([x,n,w,d])=>Array.from({length:10},(_,i):P=>
    pt(x+w*Math.sin(i*Math.PI/5),n+d*Math.cos(i*Math.PI/5)))),
  ...timber.map(t=>t.area),
  ...fences.map(t=>t.area),
  rect(truss,-3.117,3.117,-1.7,1.613),
  ...barrows.flatMap(g=>[rect(g,-1.118,1.11,-.922,.922),rect(g,1.061,3.141,-.539,.539)]),
]
