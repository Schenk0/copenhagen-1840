import {clamp,dist,random,type P} from '../geometry'
import {arm,axis,centre,limes,local,pt,rect,steps,west,floor} from './site'

type Trace=[width:number,...line:P[]]
export const walks:Trace[]=[
  [2.192,[-36.84,.041],[-32.871,.052],[-25.397,-.092]],
  [1.681,[.031,29.223],[.151,25.381],[-.046,23.728]],
  [1.864,[0,-33.16],[.073,-26.672],[-.034,-23.621]],
  [1.117,[-30.653,-.38],[-30.576,-11.91],[-29.52,-23.716],[-27.631,-28.155],
    [-21.92,-28.933],[-1.983,-28.54],[15.866,-28.284],[23.782,-28.597],
    [33.005,-26.21],[36.849,-21.652],[37.085,-9.421],[36.956,.186]],
  [1.087,[-30.445,-.022],[-30.092,11.966],[-28.642,21.93],[-26.92,25.669],
    [-12.324,26.043],[.292,26.055],[10.025,25.319],[18.715,21.459],[23.537,19.74],
    [33.713,19.88],[36.363,16.591],[36.955,.118]],
  [.723,[-30.425,-12.916],[-24.539,-12.563],[-19.388,-10.416],[-11.213,-10.357]],
  [.812,[10.518,-28.613],[11.523,-21.148],[19.314,-17.451],[24.331,-16.331],[35.991,-18.611]],
  [.694,[-17.26,26.084],[-18.711,20.688],[-19.376,15.151],[-18.938,10.766],[-26.473,10.875],[-30.016,11.967]],
  [.712,[37.134,-7.277],[31.571,-6.46],[27.929,-4.093]],
  [1.3,[30.372,-.023],[37,.181],[53.951,-.087],[65.427,.413],[76.621,.06]],
  [1.014,[55.563,-23.83],[55.19,-18.185],[55.61,-6.705],[55.226,.46],[55.9,12.328],[55.715,18.55]],
  [.829,[55.8,-19.364],[65.014,-20.127],[73.065,-18.011],[76.733,-12.161],[76.536,.206],[77.039,15.77],
    [73.663,17.92],[48.482,18.751],[38.214,17.957],[35.538,17.748]],
]

export function ground(x:number,n:number){
  return .045+.008*Math.sin(x*1.617+n*.532)*Math.cos(n*1.336-x*.86)
}

export function pathDistance(x:number,n:number){
  let nearest=99
  for(const [w,...points] of walks)for(let i=1;i<points.length;i++){
    const [u,h]=points[i-1],[a,b]=points[i]
    const dx=a-u,dn=b-h
    const t=clamp(((x-u)*dx+(n-h)*dn)/(dx*dx+dn*dn),0,1)
    nearest=Math.min(nearest,Math.hypot(x-u-dx*t,n-h-dn*t)-w)
  }
  return nearest
}

type Memorial={
  x:number
  n:number
  length:number
  width:number
} & ({shape:'ledger';family:'brandt'|'koch'|'erasmy'} | {shape:'head'|'wood'|'obelisk'|'urn'|'flat';family?:never})

export const stones:Memorial[]=[
  {x:-27.836,n:5.186,length:1.54,width:.88,shape:'ledger',family:'brandt'},
  {x:-19.118,n:-13.933,length:1.64,width:.97,shape:'ledger',family:'koch'},
  {x:20.537,n:-11.867,length:1.82,width:.97,shape:'ledger',family:'erasmy'}
]
const rng=random(1837)
for(const [l,r,b,t] of [
  [-26.39,-20.8,-25.23,-15.39],[-17,-10.52,-24.27,-18.84],
  [-26.496,-20.13,13.21,21.906],[-15.552,-11.631,18.86,23.41],
  [13.091,18.63,-25.74,-20.17],[18.622,32.418,12.026,17.927],
  [20.368,34.339,-24.11,-19.918],[23.176,32.062,-14.761,-9.61],
  [40.11,52.186,-24.17,-4.692],[40.136,52.569,4.087,15.658],
  [58.757,72.853,-16.37,-3.96],[58.818,72.431,4.072,15.467],
]){
  for(let u=l;u<=r;u+=3.259)for(let h=b;h<=t;h+=1.721){
    const x=u+.368*rng(),n=h+.348*rng()
    if(rng()<.546 || pathDistance(x,n)<1.449 || limes.some(a=>dist(a,pt(x,n))<1.871))continue
    const a=rng(),length=1.392+rng()*.713,width=.737+rng()*.293
    const shape=a<.371?'flat':a<.604?'wood':a<.827?'head':a<.941?'obelisk':'urn'
    stones.push({x,n,length,width,shape})
  }
}

export const gravePlots=stones.map(({x,n,length:l,width:w,family})=>{
  const pad=family==='brandt'?.435:.03
  return rect(axis,x-l*.5-pad,x+l*.5+pad,n-w*.5-pad,n+w*.5+pad)
})

function treads(station:number){
  return .044+(floor-.044)*clamp(1-station/steps,0,1)
}
export function yardLevel(p:P){
  const u=p[0]-centre[0],v=p[1]-centre[1]
  if(u < -47||u>80||v < -82||v>51)return
  const [x,n]=local(p)
  if(x < -36 || x>81 || n < -32.73 || n>28.041)return
  if(x<-west+.01 && Math.abs(n)<1.593 && x>-west-steps)return treads(-x-west)
  if(Math.abs(x)<1.568 && Math.abs(n)>arm-.013 && Math.abs(n)<arm+steps)return treads(Math.abs(n)-arm)
  if(Math.abs(x-27.87)<1.18&&n< -3.48&&n> -4.98)return treads(-n-3.58)
  if(x< -31.513 && (x+n< -64.019 || x-n< -59.711))return
  return ground(x,n)
}
