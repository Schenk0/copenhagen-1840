import {MathUtils} from 'three'
import {halfArc,shoe} from './rim'

export const floor=.039,hub=.763,water=.361
export const cycle=10.724,hammer=[2.459,3.456,4.59],blow=2.932
const start=5.413,end=7.482
const {PI,acos,cos,sin}=Math

// Half a revolution. The first hot corner enters the trough before
// the nail in the middle. Invert smoothstep for the exact sound cue.
const entry=(acos((water-hub)/shoe)-halfArc)/PI
export const quench=start+(end-start)*(.5-sin(Math.asin(1-2*entry)/3))
export const wheelTurn=(t:number)=>PI*MathUtils.smoothstep(t,start,end)
export const bellows=(t:number)=>.5-.5*cos(2*PI*t/blow)
