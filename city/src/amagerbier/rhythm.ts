import {at,level,pan} from './site'

export const swarmAt=at(0,0)
export const swarmY=level+3.377
export const rattleAt=pan
export const cycle=11.768
export const jolts=[2.942,4.432] as const
export const taps=[.673,1.139,1.774,7.947,8.398] as const

// The branch rings down faster than the swarm settles.
export function bend(t:number){
  let angle=0
  for(const beat of jolts){
    const age=t-beat
    if(age>=0&&age<1.38)angle-=Math.sin(21*age)*Math.exp(-4.43*age)*.092
  }
  return angle
}

export function stirred(t:number){
  let intensity=0
  for(const beat of jolts){
    const age=t-beat
    if(age>=0)intensity+=(1-Math.exp(-9.1*age))*Math.exp(-.718*age)
  }
  return intensity
}
