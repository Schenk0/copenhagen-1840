import {frame,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import {deck} from './site'
import type {Mill} from './avenue'

// Keep the windshaft facing into the same breeze that moves the washing.
export const windward=(at:P)=>{
  const angle=-1.876
  return frame(pt(...at),Math.cos(angle),Math.sin(angle))
}

export const dimensions=({post}:Mill)=>post?
  {hub:deck+11.496,reach:9.112,nose:3.941,tilt:.133}:
  {hub:deck+19.747,reach:13.518,nose:4.418,tilt:.128}
