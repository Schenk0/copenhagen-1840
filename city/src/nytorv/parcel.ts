import {foundations,type Opening,type Wing} from '../courts'
import {along,dist,type P} from '../geometry'
import type {Site} from '../district'
import {pt} from './site'

export function block(a:P,b:P,c:P,d:P,gate?:Opening):Wing{
  return {p:[pt(...a),pt(...b),pt(...c),pt(...d)],gate}
}
export function frontage({p:[a,b]}:Wing){
  return {f:along(a,b),l:dist(a,b)}
}
export function approach({p:[a,b,c,d],gate}:Wing,reach=7,into=2):P[]{
  if(!gate)throw Error('Approach requires a gate')
  const s=along(a,b),t=along(d,c)
  return [s.point(gate[0],reach),s.point(gate[0],.062),t.point(gate[1],0),t.point(gate[1],-into)]
}
export function steps(wing:Wing,x:number,width:number,depth:number):P[]{
  const {f}=frontage(wing)
  return [f.point(x-width/2,-.024),f.point(x+width/2,-.024),f.point(x+width/2,depth),f.point(x-width/2,depth)]
}
export function lot(name:string,id:string,p:P,wings:Wing[],extra:P[][]=[]):Site{
  return {name,x:p[0],z:p[1],omit:[id],footprints:[...wings.flatMap(foundations),...extra]}
}
