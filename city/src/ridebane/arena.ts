import type {P} from '../geometry'
import {clamp} from '../geometry'
import {position,pt} from './site'

export const middle=199.57
const centre=pt(0,middle)

export function arenaHeight(x:number,d:number){
  const u=Math.abs(x),v=Math.abs(d-middle)
  const edge=Math.max(u-44.316,v-54.368,(u+v-90.944)*.7071)
  if(edge>0)return
  return .053*clamp(-edge*2.08,0,1)
}

export function ridingSurface(p:P){
  if(Math.abs(p[0]-centre[0])>71||Math.abs(p[1]-centre[1])>71)return
  const [x,t]=position(p)
  return arenaHeight(x,t)
}
