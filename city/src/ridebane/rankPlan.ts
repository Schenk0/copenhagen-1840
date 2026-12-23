import type {P} from '../geometry'
import type {Site} from '../district'
import {court,line,position,pt,route,visit} from './site'
import {supports,type Arcade} from './arcadePlan'

// Two tall ranges, opposite one another across the main school. The
// width includes the covered walk. The upper windows stand over its piers.
export const near=163.411,far=235.888,inner=56.525,outer=84.69
export const span=far-near,reach=outer-inner,midway=(near+far)/2
export const count=13,step=span/count
export const depth=4.865,pier=1.548,reveal=1.098
export const length=span+pier
export const laneX=inner+depth

export function rank(s:number):Arcade {
  const d=s>0?far:near,x=s*inner
  return {f:line(x,d,x,d-s),count,step,depth,pier,reveal}
}

export const arcadeSites:Site[]=[-1,1].map(s=>{
  const a=rank(s)
  const p=pt(s*inner,midway)
  return {
    name:s<0?'Ridehuset':'Hofteatret',
    x:p[0],z:p[1],omit:[],
    footprints:[
      ...supports(a),court(a.f,step,span-step,-reach,-depth),
      court(a.f,-pier*.5,span+pier*.5,-reach,-reach+.31)
    ]
  }
})

export function walkLevel(p:P){
  const [x,t]=position(p)
  if(t>near&&t<far&&Math.abs(x)>inner&&Math.abs(x)<laneX)return .068
}

export const arcadePaths=[-1,1].flatMap(s=>{
  const p=rank(s).f.point
  return [
    [p(step*.5,4),p(step*.5,-2.671),p(span-step*.5,-2.671),p(span-step*.5,4)],
    route([s*50.34,140.19],[s*51.183,241.7])
  ]
})

export const rideVisits=[
  visit('Christiansborg Ridebane',[5,254],[-25,176],6.176,
    'The riding ground led from the canal to C. F. Hansen’s colonnade. These symmetrical ranges survived the fire of 1794. On the right, the court theatre sits directly over the stables.'),
  visit('Ridehuset',[-33.131,169.4],[-57.627,197.926],7.721,
    'The high northern building enclosed a single indoor riding school. The palace celebrated its opening in 1740 with a riding display.'),
  visit('Hofteatret',[34.92,243.753],[58.482,202.414],8.611,
    'Nicolas-Henri Jardin fitted the court theatre above the horses in 1766 and 1767. Two years after this walk Jørgen Hansen Koch would remodel it.'),
  visit('Buegangene',[-59.31,213.91],[-59.2,182.662],2.836,
    'These vaulted walks sheltered people crossing Slotsholmen on foot. H. C. Andersen was one of those walkers. The paving and the exact colours of the plaster are estimates.')
]
