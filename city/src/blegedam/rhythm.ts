import {at,boy} from './site'

export const danceAt=at(0,0),clapAt=boy
export const stepTime=.427
export const clapCycle=24*stepTime
// The boy picks up the dancers’ pace, tries quicker pairs, then listens.
export const claps=[.04,2,4.027,6.025,7.106,7.99,9.041,10.052,
  12.086,14.01,15.982,16.98,17.933,19.998].map(beat=>beat*stepTime)
