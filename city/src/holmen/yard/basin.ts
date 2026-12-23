import {along,dist} from '../../geometry'
import {house,rectangle} from './plan'

export const island=along([780.75,-35.7],[870.19,-124.21])
export const timberQuay=along([759.61,-193.35],[871.69,-143.43])
export const ferry=along([884.84,-137.76],[927.08,-183.28])
export const shelter=house(island.point(46.43,4.118),island.point(63.415,4.118),3.493)
export const ensign=33.827
export const orchard=rectangle(timberQuay,3.719,23.114,42.92,19.843)
export const fruitTrees=[
  timberQuay.point(5.427,24.422),timberQuay.point(15.332,24.76),
  timberQuay.point(11.614,35.917),timberQuay.point(19.675,39.18)
]

// The longest clear lengths are the mast pieces, laid in pairs of skids.
export const baulks=[
  [15.733,39.12,3.713,6,3],[40.618,66.831,13.293,4,2],
  [73.144,91.341,24.96,5,3],[68.654,83.713,4.318,3,1],
  [105.31,118.946,6.411,4,2],[77.344,92.31,33.619,3,2]
]
export const skids=[[24.066,47.78,19.445],[64.66,88.62,16.139],[98.21,122.25,37.28]]
export const orchardFence=orchard.map((p,i)=>{
  const q=orchard[(i+1)%4]
  return {g:along(p,q),span:dist(p,q)-(i===2?3.432:0)}
})
const {f,w,depth}=shelter
export const shelterBays=6
export const pondBounds=[
  rectangle(f,0,w,-depth,-depth+.593),
  ...[-.016,w-.143].map(x=>rectangle(f,x,x+.161,-depth+.593,.082)),
  ...Array.from({length:shelterBays-1},(_,i)=>(i+1)*w/shelterBays)
    .map(x=>rectangle(f,x-.088,x+.088,-.094,.094)),
  rectangle(ferry,ensign-.197,ensign+.189,1.763,2.139),
  ...baulks.map(([u,v,z,n])=>rectangle(timberQuay,u,v,z-.133,z+.536*n)),
  ...skids.map(([u,v,z])=>rectangle(timberQuay,u,v,z-.529,z+.529)),
  ...orchardFence.map(({g,span})=>rectangle(g,0,span,.083,-.104))
]
