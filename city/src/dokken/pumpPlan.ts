import type {P} from '../geometry'
import {at} from './site'

export const pump:P=[33.412,9.713],radius=5.52,ring=12
export const enclosure=Array.from({length:ring},(_,i)=>{
  const a=2*Math.PI*(i+.5)/ring
  return at(pump[0]+radius*Math.cos(a),pump[1]+radius*Math.sin(a))
})
