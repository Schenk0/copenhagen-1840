import {gardener} from './site'

export const sprayAt=gardener.point(0,-1.047)
export const cycle=(time:number)=>(time+.371)%11.492

// A wide pass over the pots, a return pass, then let the can hang.
export function pour(t:number){
  const u=cycle(t)
  return Math.min(1,Math.max(0,Math.min(u,8.361-u)/1.314))
}

export function spray(t:number){
  const x=Math.min(1,Math.max(0,(pour(t)-.592)*3.36))
  return x*x*(3-2*x)
}
