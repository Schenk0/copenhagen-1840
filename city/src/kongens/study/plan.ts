import type {Plan} from '../../courts'
import type {District} from '../../district'
import type {P} from '../../geometry'
import {rectangle,stop} from '../../holmen/yard/plan'
import {back,depth,door,endAt,entrance,floor,front,instrument,local,middle,passage,point as p,salon,school,width} from './site'

const block=(a:number,b:number,d:number,t:number)=>rectangle(school,a,b,-d,-t)
const {near,far}=passage
export const opening=1.794
const r=opening/2
const walls=[
  block(0,entrance.left,0,depth),block(entrance.left,door.x-door.w/2,-.25,front),
  block(door.x+door.w/2,entrance.right,-.25,front),block(entrance.right,salon.left,0,near),
  block(entrance.left,passage.left,back,depth),
  block(passage.left,entrance.opening-r,back,near),block(entrance.opening+r,entrance.right,back,near),
  block(salon.left,salon.door-r,back,near),block(salon.door+r,passage.right,back,near),
  block(passage.left,passage.right,far,depth),
  [p(salon.left,0),p(width,0),p(endAt(depth),depth),p(passage.right,depth),
   p(passage.right,back),p(salon.right(back),back),p(salon.right(front),front),p(salon.left,front)]
]

export const yardWings=[
  block(-2.914,6.958,depth,37.022),
  block(15.928,25.176,depth,35.682),
  block(34.062,43.424,depth,35.682),
  [p(46.108,depth),p(endAt(depth),depth),p(endAt(35.682),35.682),p(46.108,35.682)]
] satisfies Plan[]

export const rails=[
  [p(-2.914,37.022),p(-4.116,41.69),p(-3.87,41.723),p(-2.65,37.022)],
  [p(-4.116,41.69),p(48.341,51.631),p(48.384,51.452),p(-4.072,41.48)],
  [p(48.341,51.631),p(51.34,35.682),p(51.092,35.682),p(48.093,51.551)]
]
export const gate=[p(width,0),p(64.438,.214),p(64.436,.754),p(endAt(.585),.585)]
const furniture=[
  block(instrument.x+.036,instrument.x+.569,.914,1.664),
  block(44.142,44.977,1.196,6.678),
  block(50.187,55.729,7.625,back),
  block(24.197,25.002,2.13,6.916),block(24.995,25.749,4.61,5.266),
  block(26.137,26.795,8.558,back),block(passage.left,31.917,9.948,10.588),
  block(52.191,52.961,7.246,7.848),block(48.299,49.547,1.288,2.323)
]
const [x,z]=p(middle,7.2)
function level(point:P){
  const [u,d]=local(point)
  if(d< -1.106||d>far||u<entrance.left||u>salon.right(d))return
  if(d<0){
    if(Math.abs(u-middle)>door.w*.5+.295)return
    return d<-.818?.098:floor
  }
  return floor
}

export const study:District={
  level,
  sites:[{name:'Den kongelige militaire Høiskole',x,z,omit:['Øster:268'],footprints:[...walls,...yardWings,...rails,gate,...furniture]}],
  visits:[
    {...stop('Daguerreotypiet',p(52.613,2.682),p(53.629,1.207),1.49,
      'Press V for eye level. Look for an upside-down image of the square on the camera’s ground glass. Two views made from the military school around 1840 survive in later copies. The school owned a Lerebours camera. This room and the June demonstration are imagined.'),height:floor}
  ],
  passages:[
    [p(middle,-8.207),p(middle,2.024),p(entrance.opening,6.517),p(entrance.opening,10.22),
     p(salon.door,10.22),p(salon.door,6.075),p(52.613,2.682),p(52.277,2.327),p(52.261,1.316)]
  ]
}
