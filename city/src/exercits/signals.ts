import type {P} from '../geometry'

// Last contact in world seconds. The soundscape consumes each timestamp
// once, even if a frame runs between the animation and the audio update.
export type Contact={p:P;at:number}
const cue=():Contact=>({p:[0,0],at:-1})
export const drummer=cue()
export const sections=[cue(),cue(),cue()]
