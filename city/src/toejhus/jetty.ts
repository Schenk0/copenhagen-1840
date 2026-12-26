import {type P,clamp} from '../geometry'
import {position} from '../gates/site'
import {line} from './site'

export const walk=line(51.828,-.714,51.828,12.977),reach=13.691
export const width=2.173,depth=-.781
export const run=1.98
const home=walk.point(reach/2,0)
const near=([x,z]:P)=>Math.abs(x-home[0])<11&&Math.abs(z-home[1])<11

export function jettyHeight(p:P){
  if(!near(p))return
  const [x,n]=position(walk,p)
  if(x>=0&&x<=reach&&Math.abs(n)<width+.092)return .072+(depth-.072)*clamp((x-.824)/run,0,1)
}
export function edgeLimit(p:P,y:number,pad:number){
  if(!near(p))return
  const [x,n]=position(walk,p)
  if(x<0||x>reach+.431||Math.abs(n)>width+.057)return
  return walk.point(Math.min(x,reach-pad),clamp(n,-width+pad,width-pad))
}
