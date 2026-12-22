import {exchangeAxis,bay} from './boursePlan'
import {along,clamp,dist,type P} from './geometry'
import type {Wing} from './courts'

// Werner, Børsen (1915), p. 80. The building measured 22 by 45½ alen
// and the gallery entered the fourth window from the west. The portal
// width is an estimate from Holm's view, as is the doorway onto the square.
const {point}=exchangeAxis
const alen=.6277
const west=-61.571,east=west+45.5*alen,south=-31.292,north=south+22*alen
const window=-16*bay
const span=-9.5-north
const near=window-1.583,far=window+1.583
export const bank={
  house:{p:[point(west,south),point(west,north),point(east,north),point(east,south)]},
  passage:{
    p:[point(near,north),point(near,-9.5),point(far,-9.5),point(far,north)],
    gate:[span*.52,span*.52,3.994]
  }
} satisfies Record<string,Wing>
const line=north+span*.52
export const bankLane=[point(-84,-16),point(west-2.384,line),point(window,line),
  point(east+2.01,line),point(5.993,-13.521),point(56.227,-13.856),point(66.723,-13.771)]

// Strand no. 72. Its three-arched loggia sits in front of the long wall.
const g=(x:number,n:number)=>point(-1.691+x,-38.011+n)
export const guardhouse={
  block:{p:[g(0,20.619),g(7.547,20.619),g(7.547,0),g(0,0)]},
  porch:{p:[g(-2.609,6.484),g(-2.609,14.135),g(0,14.135),g(0,6.484)]}
} satisfies Record<string,Wing>

// A walker can step into the arcade through any of the three arches.
const [a,b,c]=guardhouse.porch.p
const porch=along(a,b)
const w=dist(a,b),depth=dist(b,c)
export const watchArch=.873
export const porchStep=.168
export const watchPlan={
  block:guardhouse.block,
  ...Object.fromEntries([0,1,2,3].map(i=>{
    const l=i? w*(i-.5)/3+watchArch:0
    const r=i===3?w:w*(i+.5)/3-watchArch
    const pier=(i===0||i===3)?depth:.436
    const wing:Wing={p:[porch.point(l,.0),porch.point(r,.0),porch.point(r,-pier),porch.point(l,-pier)]}
    return ['pier'+i,wing]
  }))
}
export const colonnade=[porch.point(w/6,1.496),porch.point(w/6,-1.471),porch.point(w*5/6,-1.471),porch.point(w*5/6,1.496)]
export function arcadeLevel([x,z]:P){
  const u=(x-porch.x)*porch.dx+(z-porch.z)*porch.dz
  const n=(x-porch.x)*porch.dz-(z-porch.z)*porch.dx
  if(u>=0&&u<=w&&n>=-depth&&n<.171)return porchStep*clamp((.171-n)/.291,0,1)
}
