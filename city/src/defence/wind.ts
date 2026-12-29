import {frame,type P} from '../geometry'
import {pt} from '../rosenborg/site'
import {deck} from './site'
import type {Mill} from './avenue'

// Keep the windshaft facing into the same breeze that moves the washing.
export const windward=(at:P)=>{
  const angle=-1.876
  return frame(pt(...at),Math.cos(angle),Math.sin(angle))
}

// Allow for the inboard stock and the twist of the lattice as its
// trailing corner sweeps past the projecting thatch and barrel roof.
export const dimensions=({post}:Mill)=>post?
  {hub:deck+11.496,reach:9.112,nose:4.313,tilt:.133}:
  {hub:deck+19.747,reach:13.518,nose:4.8,tilt:.139}
