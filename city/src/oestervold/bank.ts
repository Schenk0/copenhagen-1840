import {clamp,type P} from '../geometry'
import {pt as park} from '../rosenborg/site'
import {local} from './site'

// The seaward edge follows the inflections of the same counterscarp as
// the water mask. Its narrow crown can be crossed anywhere on foot.
export const edge:P[]=[[-22.89,10.65],[100.48,112.31],[137.64,88.04],[160.36,80.3],
  [178.15,92.2],[199.36,145.19],[382.88,110.16],[400.65,118.9],[409.72,151.73]]

export function shore(u:number){
  let i=1
  while(i<edge.length-1&&edge[i][0]<u)i++
  const [a,v]=edge[i-1],[b,n]=edge[i]
  return v+(n-v)*(u-a)/(b-a)
}

export function verge(u:number,gap:number){
  const step=Math.min(clamp((gap-2)/9.6,0,1),clamp((26-gap)/11.81,0,1))
  const fade=clamp(Math.min((u-19)*.031,(404.7-u)*.047),0,1)
  return .028+step*step*(3-2*step)*fade*(1.444+.316*Math.cos(u*.231))
}

export function bankLevel(p:P){
  const [x,z]=p
  if(x<516||x>810||z< -1551||z> -1142)return
  const [u,v]=local(p)
  if(u<19||u>404.7)return
  const gap=shore(u)-v
  if(gap>26||gap<0)return
  return verge(u,gap)
}

// Sward supplies sample positions on the city's Rosenborg grid.
export function esplanadeField(x:number,n:number){
  const [u,v]=local(park(x,n))
  if(u<30||u>400)return
  const gap=shore(u)-v
  if(gap>24||gap<.729||Math.abs(gap-13.59)<1.76)return
  return verge(u,gap)
}
