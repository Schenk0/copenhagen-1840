import {along,dist,type P} from '../geometry'
import type {Plan} from '../courts'
import {front,pt} from './site'

export function block(u:number,n:number,dir:number,w:number,d:number){
  const axis=front(u,n,dir)
  const p:Plan=[axis.point(-w/2,d/2),axis.point(w/2,d/2),axis.point(w/2,-d/2),axis.point(-w/2,-d/2)]
  return {axis,p,w,d}
}
export function side(p:Plan,i:number){
  const a=p[i],b=p[(i+1)%4]
  return {f:along(a,b),w:dist(a,b)}
}

// A projection survives in the parcel cut for the old summer house.
// The two long wings of the former orangery run to either side of it.
export const laurel=block(-76.153,-145.813,88.81,15.136,13.114)
export const wings=[
  block(-78.246,-100.986,88.81,74.59,11.02),
  block(-76.365,-190.969,88.81,75.318,10.996)
]
export const care=block(-82.667,-32.147,88.81,62.437,5.28)
export const watchHouse=block(-69.046,-37.406,88.81,10.426,14.334)

export function railing(path:P[],thickness=.134){
  const line=path.map(([u,n])=>pt(u,n))
  const pieces:P[][]=[]
  for(let i=1;i<line.length;i++){
    const f=along(line[i-1],line[i]),w=dist(line[i-1],line[i])
    pieces.push([f.point(0,-thickness),f.point(w,-thickness),f.point(w,thickness),f.point(0,thickness)])
  }
  return pieces
}
export const streetFences:P[][]=[
  [[-67.61,-63.32],[-67.076,-98.732],[-66.396,-136.164]],
  [[-65.863,-155.487],[-64.487,-223.122],[-19.218,-210.82],[46.413,-192.562],[61.731,-187.419]],
  [[62.817,-179.417],[51.428,-63.367]],
]


// A short pale timber rail on the winding walk, as in From's view.
// Leave both ends open so the lawn is accessible from the promenade.
export const promenade:P[]=[[87,50.257],[83.112,50.013],[78.914,49.435],[73.211,47.945],
  [68.122,47.192],[64.187,46.435],[59.117,46.036],[54.61,46.121],[50.175,45.297],
  [46.649,43.271],[43.318,40.551],[41.233,37.091]]
export const lawns:P[][]=[
  promenade.slice(1,-2).map(([x,y])=>[x,y-1.785]),
  promenade.slice(1,7).map(([x,y])=>[x,y+1.798]),
  [[84.657,42.842],[86.762,37.106],[88.197,31.154],[89.187,25.79],[89.873,20.619],[89.527,15.032],[88.861,10.433]],
  [[78.114,86.295],[75.91,89.684],[73.467,92.565],[70.975,95.824],[68.084,98.267],[65.891,99.815],[62.963,101.74]]
]
