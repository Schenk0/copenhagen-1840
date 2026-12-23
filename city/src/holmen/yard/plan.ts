import type {Plan} from '../../courts'
import type {Visit} from '../../district'
import {along,dist,type Frame,type P} from '../../geometry'

export function rectangle(f:Frame,left:number,right:number,near:number,far:number):Plan{
  return [f.point(left,near),f.point(right,near),f.point(right,far),f.point(left,far)]
}
export function house(a:P,b:P,depth:number){
  const f=along(a,b),w=dist(a,b)
  return {f,w,depth,p:rectangle(f,0,w,0,-depth)}
}
export type House=ReturnType<typeof house>
export function face({p}:House,i:number){
  const a=p[i],b=p[(i+1)%4]
  return {f:along(a,b),w:dist(a,b)}
}
export function stop(name:string,pos:P,at:P,y:number,detail:string):Visit{
  return {name,pos,angle:Math.atan2(at[0]-pos[0],pos[1]-at[1]),pitch:Math.atan2(1.62-y,dist(pos,at)),detail}
}
