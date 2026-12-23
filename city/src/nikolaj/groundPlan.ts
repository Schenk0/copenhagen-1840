import {clamp,type P} from '../geometry'
import {centre,local} from './site'

// The north-south diagonal follows Kirkestien. In 1840 this was still
// a footpath within the old burial ground, not yet a paved street.
export const tracks:[width:number,...line:P[]][]=[
  [2.4,[58.8,-36.4],[59.67,-28],[59.13,-13.7],[59.92,1.35],[60.13,15.92],[59.74,30.05],[58.97,42.11]],
  [2.1,[11.01,-.16],[22,-.41],[41,2.13],[58,-.54],[75,2],[83,1]],
  [1.71,[16.1,-.06],[29.21,-4.88],[43.45,-6.14],[61.22,-12.97],[85.97,-14.51],[103.2,-11.64],[111.55,-6.07]],
  [1.2,[8.07,-23.92],[13.17,-22.3],[32.01,-21.86],[46.65,-19.53],[58.86,-13.45]],
  [1.57,[1.15,-11.92],[12.15,-15.08],[18.44,-17.18],[23.97,-21.77],[38.84,-22.52],[45.16,-21.21]],
  [1.64,[14.26,-.37],[22.93,8.05],[32.92,8.44],[40.17,13.55],[48.52,10.26],[59.43,9.42],[76.92,11.44]],
  [1.91,[3.32,25.9],[16.77,24.49],[21.4,19.41],[21.41,7.8],[16.07,.33]],
  [1.26,[15.06,24.19],[27.71,23.07],[33.76,19.73],[36.32,15.14]],
  [1.23,[78.79,18.55],[72.84,5.29],[73.91,-8.04],[69.42,-20.71],[67.15,-27.1]],
  [1.07,[62.28,-26.44],[77.83,-26.54],[87.18,-25.23],[95.22,-23.32],[104.42,-24.95]],
]

// The cobbled streets run to the outside of the booths. Ease the dirt
// into the stones and leave the through passage in the tower paved.
export function yardHeight(x:number,n:number){
  const edge=Math.min(x+8.77+.168*n,n+36.884-.053*x,38.167+.039*x-n,106.93-x,
    Math.max(x-14.489,Math.abs(n)-12.204),Math.max(-3.463-n,82.58-x),
    Math.max(23.816-n,61.582-x))
  if(edge<0)return
  return (.038+.004*Math.sin(x*1.633-n*.917)*Math.cos(n*1.546+x*.374))*clamp(edge*1.755,0,1)
}

export function yardLevel(p:P){
  const x=p[0]-centre[0],z=p[1]-centre[1]
  if(x < -29 || x>115||z < -61||z>39)return
  const [u,n]=local(p)
  return yardHeight(u,n)
}
