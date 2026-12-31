import land from '../../data/waters.json'
import {dist,frame,type Frame,type P} from '../geometry'
import {local} from '../rosenborg/walks'

// x increases along the crest, n out on to the drawbridge. Use the
// surveyed head of each bridge as the seat of its outer masonry.
export function bridgeHead(name:keyof typeof land.bridgeHeads){
  const [x,z,u,v,width]=land.bridges[land.bridgeHeads[name]]
  const length=Math.hypot(u-x,v-z)
  const base=frame([x,z],(z-v)/length,(u-x)/length)
  return {...base,length,width}
}
export const north=bridgeHead('north')
export const west=bridgeHead('west')
export function position(f:Frame,[x,z]:P):P{
  return [(x-f.x)*f.dx+(z-f.z)*f.dz,(x-f.x)*f.dz-(z-f.z)*f.dx]
}
export const nr=(x:number,n:number)=>local(north.point(x,n))
export const depth=36.423,half=4.72,crown=6.362,cross=-21.373
export const turn=(f:Frame)=>frame(f.point(0,0),-f.dx,-f.dz)
export const inside=frame(north.point(0,-depth),-north.dx,-north.dz)
export const outward=(side:number)=>frame(north.point(half*side,cross),-side*north.dz,side*north.dx)
export function look(name:string,pos:P,to:P,h:number,detail:string,height?:number){
  return {name,pos,angle:Math.atan2(to[0]-pos[0],pos[1]-to[1]),
    pitch:Math.atan2(1.62+(height??0)-h,dist(pos,to)),detail,height}
}
