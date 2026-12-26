import {type P} from '../geometry'
import {hospitalX as x,hospitalN as n,lawn,house,pt,signs} from './site'

export const wardWidth=82.694,wardDepth=114.232,centreSpan=23.388
const w=wardWidth*.5,d=wardDepth*.5,m=centreSpan*.5
export const wards=signs.map(s=>{
  const front=(a:number,b:number,q:number,depth:number,gap?:number)=>
    house(x+a*s,n+q*s,x+b*s,n+q*s,depth,gap)
  const side=house(x+w*s,n+(d-14.217)*s,x+w*s,n-(d-14.217)*s,13.418)
  const main=front(-m,m,d+1.273,16.599,2.833)
  const lower=[front(-w,-m,d,14.217),front(m,w,d,14.217)]
  const lodges=[front(-w,-m,81.89,13.581),front(m,w,81.89,13.581)]
  return {s,main,lower,lodges,side}
})
export const wings=wards.flatMap(a=>[a.main,...a.lower,...a.lodges,a.side])
export const screens=signs.flatMap(s=>signs.flatMap(t=>[
  [lawn(2.94*t,81.43*s),lawn(m*t,81.43*s)],
  [lawn(w*t,81.43*s),lawn((t>0?69.951:49.01)*t,81.43*s)],
  [lawn(27.063*t,42.894*s),lawn(27.063*t,37.873*s)]
]))
export const benches=signs.flatMap(s=>[-26.311,-5.144,16.057].map(v=>({x:x+s*24.686,n:n+v,s})))

export const outbuildings=[
  house(317.3,115.217,317.3,36.73,9.444),
  house(317.3,163.362,317.3,124.436,8.558),
  house(291.867,30.526,309.216,30.526,9.413),
  house(305.088,144.161,292.494,144.161,7.708),
]
export const walls=[
  [pt(317.3,10.725),pt(317.3,174.213)],
  [pt(198.48,10.597),pt(198.48,174.101)],
  [pt(288.66,44.057),pt(297.177,44.057)],
  [pt(299.416,44.057),pt(308.03,44.057)]
]

const a=10.766,b=73.15,c=175.086
export const mansions=signs.map(s=>{
  const opening=(b-a)/2+a
  const front=(p:number,q:number,l:number,depth:number,gap?:number)=>
    s>0?house(p,l,q,l,depth,gap):house(-q,l,-p,l,depth,gap)
  const side=(p:number,q:number,centre:number,depth:number,entry?:number)=>s>0?
    house(centre,p,centre,q,depth,entry):house(-centre,q,-centre,p,depth,entry)
  const end=15.12,core=17.984
  const middle=front(opening-core/2,opening+core/2,c,14.387)
  const ends=[front(a,a+end,c,14.387),front(b-end,b,c,14.387)]
  const gates=[front(a+end,opening-core/2,c-1.159,12.473,3.519),front(opening+core/2,b-end,c-1.159,12.473,3.519)]
  const returnWing=side(137.849,160.703,a,12.381)
  const coach=side(120.022,137.849,a,10.851,3.234)
  const lodge=side(103.55,120.022,a,10.851)
  const ranges=s>0?[front(b,103.343,c,12.487),side(103.947,162.569,92.681,10.661,3.525)]:
    [side(103.482,160.67,63.919,9.231),front(36.643,63.919,113.133,9.651)]
  const walls:P[][]=[
    [pt(21.54*s,103.64),pt((s>0?92.829:36.67)*s,103.64)]
  ]
  return {s,middle,ends,gates,lodge,returnWing,coach,ranges,walls,
    wings:[middle,...ends,...gates,returnWing,lodge,coach,...ranges]}
})
