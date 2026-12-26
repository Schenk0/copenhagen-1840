import {along, type Frame,type P} from './geometry'
import {foundations,type Plan,type Wing} from './courts'

// Strand 55 conflates several properties in the 1806 layer. Fit the
// individual fronts to the bends in that outline. Behind, use the gaps
// on the plan tentatively dated 1839 (KBM 3828, fig. 12).
const office=along([-23.03,-1.55],[-18.85,7.08])
const weigh=along([-64.92,18.77],[-53.87,32.96])
function rectangle(f:Frame,x:number,n:number,w:number,d:number):Plan{
  return [f.point(x,n),f.point(x+w,n),f.point(x+w,n-d),f.point(x,n-d)]
}
const limit=office.point(-.337,-34.54)
const corner=office.point(5.18,-34.54)
const side=office.point(-.337,-37.014)
const latch=office.point(-.445,-41.096)
const post=office.point(-.437,-37.61)
const front=weigh.point(0,0)

const wall=([a,b]:[P,P],depth=.313)=>rectangle(along(a,b),0,0,Math.hypot(a[0]-b[0],a[1]-b[1]),depth)

export const stores:Wing={p:[limit,office.point(0,-5.35),office.point(5.265,-5.35),corner],gate:[13.16,13.16,3.019]}
const [shops,service]=foundations(stores)
export const compound={
  // The missing end wall is estimated. The other dimension is the
  // 5.35 m foundation width of the excavated building G707.
  office:rectangle(office,0,0,10.192,5.35),
  annex:rectangle(office,10.192,0,2.553,5.35),
  shops,service,
  cross:[side,limit,office.point(9.23,-34.54),office.point(9.23,-37.014)],
  watch:rectangle(office,9.23,-33.16,5.746,5.591),
  wall:wall([office.point(15,-34.14),office.point(18.86,-34.14)]),
  gateE:wall([post,side]),
  gateW:wall([front,latch]),
  weigh:rectangle(weigh,0,0,18,12.94),
  west:rectangle(weigh,0,-12.94,4.981,10.977),
  engine:rectangle(weigh,4.981,-19.847,9.611,4.07),
  shed:rectangle(weigh,7.88,-17.204,3.8,2.643),
  wallW:wall([weigh.point(14.592,-23.917),weigh.point(25.812,-23.917)]),
} satisfies Record<string,Plan>

export const quayGate=along(post,latch)
export const weighPass:P[]=[quayGate.point(1.727,-3.42),quayGate.point(1.727,5.49),weigh.point(16.74,2.073),
  weigh.point(22.392,2.062),office.point(20.036,-33.818),office.point(13.14,-26.964),office.point(12,-22.67),
  office.point(7.54,-22.53),office.point(7.42,-21.38),office.point(-3.1,-21.38)]
