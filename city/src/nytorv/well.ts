import type {Site} from '../district'
import {frame,type P} from '../geometry'
import {axis,pt,tau} from './site'

// Nationalmuseet's coordinates on Gammeltorv in the court frame.
// Height and radial dimensions follow the reconstruction of 1783–85.
export const wellX=-100.85,wellN=13.931
export const centre=pt(wellX,wellN)
const a=Math.atan2(axis.dz,axis.dx)+.178
export const well=frame(centre,Math.cos(a),Math.sin(a))
export const rim=2.278,basin=.201,splash=2.149
export const ironRadius=4.812,chainRadius=6.604
export function octagon(apothem:number):P[]{
  const r=apothem/Math.cos(tau/16)
  return Array.from({length:8},(_,i)=>{
    const a=(i-.5)*tau/8
    return well.point(r*Math.cos(a),r*Math.sin(a))
  })
}
export function radial(angle:number,radius:number){
  const c=Math.cos(angle),s=Math.sin(angle)
  return frame(well.point(radius*c,radius*s),well.dx*s-well.dz*c,well.dz*s+well.dx*c)
}
export const caritas:Site={
  name:'Caritasbrønden',x:centre[0],z:centre[1],omit:[],footprints:[octagon(chainRadius+.146)],
}
