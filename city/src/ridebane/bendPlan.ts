import {dist,along,inside,type P} from '../geometry'
import type {Arcade} from './arcadePlan'
import {supports} from './arcadePlan'
import {inner,near,far,laneX,outer,step,pier} from './rankPlan'
import {pt,route,court} from './site'

// Each station gives the arcade pier, the wall behind it and the
// street wall. The two sides of the curved wings have different radii.
type Station=[x:number,d:number,back:number,level:number,outer:number,street:number]
const palace:Station[]=[
  [65.52,116.36,70.235,116.36,outer,116.36],
  [65.52,157.438,70.235,157.97,outer,158.365],
  [63.921,161.314,67.851,162.757,outer,near-pier*.5],
  [60.67,163.108,64.635,165.916,outer,near-pier*.5],
  [inner,near,laneX,near+step,outer,near-pier*.5]
]
const curve:Station[]=[
  [inner,far,laneX,far-step,outer,far+pier*.5],
  [60.641,237.059,63.887,233.601,84.428,238.879],
  [63.12,241.566,67.54,240.812,82.99,244.422],
  [62.01,246.237,66.522,247.446,80.653,249.734],
  [59.24,250.401,62.561,253.777,77.547,255.273],
  [55.194,253.159,57.639,257.224,73.617,260.156],
  [50.94,255.106,52.36,259.594,68.966,264.827],
  [46.137,256.332,46.733,260.768,63.418,268.855],
  [41.39,256.844,41.166,261.306,57.138,272.112],
  [36.502,256.844,40.756,261.306,50.463,274.372],
  [36.502,260.963,40.756,264.833,46.223,275.188],
  [36.502,264.713,40.756,269.118,41.967,275.773]
]

export type Strip={s:number,front:P[],back:P[],outside:P[],a:Arcade,gate:boolean,index:number}
function strip(s:number,stations:Station[]){
  const gate=stations===curve
  const p=stations.map(([x,d,b,f,u,v])=>[pt(x*s,d),pt(b*s,f),pt(u*s,v)])
  return p.slice(1).map((next,index):Strip=>{
    const [left,right]=s<0?[p[index],next]:[next,p[index]]
    const front=[left[0],right[0]],back=[left[1],right[1]],outside=[right[2],left[2]]
    const f=along(left[0],right[0]),w=dist(left[0],right[0]),count=Math.max(1,Math.round(w/4.653))
    const step=w/count
    const a={f,count,step,pier:1.291,reveal:.953,depth:4.381}
    return {s,front,back,outside,a,index,gate}
  })
}
export const strips=[-1,1].flatMap(s=>[...strip(s,palace),...strip(s,curve)])
export const lowWings=strips.flatMap(({a,back,outside,index,gate,s})=>{
  const piers=supports(a)
  if(!gate&&index===0){
    const x=s>0?a.step*a.count:0
    piers.push(court(a.f,x-.13,x+.13,-4.715,0))
  }
  return [...piers,[...back,...(dist(outside[0],outside[1])<.001?[outside[0]]:outside)]]
})

function passage(rows:Station[]){
  return rows.slice(1).map(([x,d,b,f],i)=>{
    const [u,v,w,t]=rows[i]
    const path:P[]=[[x,d],[b,f],[w,t],[u,v]]
    const end=along([x,d],[u,v])
    const step=dist([x,d],[u,v])/Math.max(1,Math.round(dist([x,d],[u,v])/4.653))
    const offset=Math.min(d,v,t,f),limit=Math.max(d,v,t,f)
    return {path,end,step,offset,limit}
  })
}
const aisle=[...passage(palace),...passage(curve)]
export function covered(x:number,d:number,h=0){
  if(x>70.253||x<36.46||d<116||d>269.131||d>169&&d<230)return false
  for(const {path,end,step,offset,limit} of aisle){
    if(d<offset||d>limit||!inside([x,d],path))continue
    if(!h)return true
    const u=(x-end.x)*end.dx+(d-end.z)*end.dz
    const depth=Math.abs((x-end.x)*end.dz-(d-end.z)*end.dx)
    if(depth>.94)return h<6.042
    const a=u%step-step*.5
    return a*a+Math.max(h-3.79,0)**2<((step-1.291)*.5)**2
  }
  return false
}

export const turns=[-1,1].flatMap(s=>[
  route([59.385*s,175],[59.385*s,166.4],[62.54*s,165.692],[64.79*s,163.62],
    [67.17*s,160.937],[68.19*s,157.28],[68.19*s,119.7]),
  route([59.385*s,220.3],[59.385*s,232.42],[62.535*s,235.023],
    [65.046*s,238.276],[65.384*s,242.294],[63.648*s,248.852],
    [58.885*s,253.855],[52*s,256.971],[46.144*s,258.76],[39.026*s,259.55],
    [38.641*s,262.848],[38.698*s,266.95],[35.6*s,267.053],[17*s,267.053])
])

// Turn out at the last open arch at each end. Leave the centre to
// the riders on the way back. These are also checked in both directions.
export function circuit(s:number){
  const first=s<0?0:2
  return [
    ...turns[first].slice().reverse(),
    pt(59*s,194.826),pt(59*s,210.69),
    ...turns[first+1],
    ...route([16.374*s,266.4],[16.095*s,264.67],[16.74*s,260.64],
      [24.62*s,257.833],[36.28*s,253.29],[49.371*s,244.94],[51.243*s,232.06],
      [51.029*s,204.641],[51.362*s,175.79],[51.557*s,160.609],[57.843*s,147.81],
      [61.249*s,134.374],[61.941*s,123.641],[63.863*s,119.084],
      [65.774*s,118.637],[67.447*s,118.736])
  ]
}
