import {type P} from '../geometry'
import {resident} from '../crowd'
import {promenade} from '../company'
import {sentryBox} from '../sentry'
import {groundContact} from '../traffic'
import {barrow} from '../carts'
import {outing} from '../defence/outings'
import type {Activity} from '../people'
import type {Work} from '../mason'
import {pt} from '../frelsers/site'
import {amager as f,east,west} from './site'
import {outerEnd,roadPoint} from './crossing'

const facing=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
function figure(x:number,n:number,u:number,v:number,id:number,activity:Activity='watch',tilt=0){
  const a=f.point(x,n),b=f.point(u,v)
  resident(a,facing(a,b)+tilt,id,activity)
}
function yards(x:number,n:number,u:number,v:number,id:number,activity:Activity='watch',tilt=0){
  const a=pt(x,n),b=pt(u,v)
  resident(a,facing(a,b)+tilt,id,activity)
}

export function assembly(w:Work){
  const at=f.point(-6.631,-37.587)
  const angle=Math.atan2(f.dz,f.dx)
  sentryBox(w,at,facing(at,f.point(-3,-48.129)))
  figure(-6.036,-38.41,-3,-47,12,'sentry')
  figure(3.017,-36.643,1,-45,13,'sentry')
  figure(-7.031,-44.123,-5.968,-43.952,10,'talk',.32)
  figure(-5.968,-43.952,-7.031,-44.123,2,'watch',-.23)
  barrow(f.point(7.014,-40.083),angle+.213,'food')
  figure(6.923,-41.168,7.36,-39.827,3,'stoop')
  figure(5.916,-41.472,4.87,-41.708,17,'talk',.382)
  figure(4.87,-41.708,6.23,-40.49,8)
  figure(3.764,2.813,3.174,3.772,6,'talk',.275)
  figure(3.174,3.772,3.4,2.811,24)
  figure(-3.473,14.548,-18,20,19)
  for(const s of [-1,1])groundContact(f.point(s*3.165,-34.496),angle,3.026,1.692,.871)
  const points:P[]=[
    [-2.657,8.291],[-1.533,3.086],[-1.353,-.087],[-1.316,-6],[-1.292,-18],[-1.312,-31],
    [-1.57,-36.331],[-2.997,-41.461],[-3.867,-47.288],[-4.738,-58.162],[-4.939,-72.374],
    [-5.073,-86.326],[-3.207,-88.352],[-1.02,-86.685],[-.673,-72.659],[-.581,-60.072],
    [.86,-48.491],[1.27,-37.633],[1.302,-32],[1.218,-16],[1.267,-5],[1.343,.483],
    [2.26,9.248],[2.718,21.33],[2.383,34.293],[2.147,45.371],[2.359,63.14],
    [2.47,69],[2.48,76],[2.42,83],[2.406,89],[2.292,98.746],[2.57,118.395],
    [2.65,outerEnd+4],[2.19,outerEnd+6.6],[-.371,outerEnd+7.13],[-2.66,outerEnd+4.41],
    [-2.817,109.214],[-2.888,89],[-2.86,82],[-2.78,75],[-2.81,68],
    [-2.835,61.461],[-2.806,43.32],[-2.681,22.64]
  ]
  promenade(points.map(p=>roadPoint(...p)),371,[
    {at:25.731,clothes:[9]},{at:62.287,clothes:[6]},{at:81.23,clothes:[2]},
    {at:126.313,clothes:[17]},{at:133.814,clothes:[8]},{at:146.128,clothes:[5]},
    {at:176.432,clothes:[3]},{at:219.143,clothes:[12]},
    {at:254.183,clothes:[7]},{at:292.31,clothes:[19]},{at:326.43,clothes:[6]},
    {at:368.129,clothes:[11]},{at:398.413,clothes:[24]},{at:427.77,clothes:[5]}
  ])
  const stroll=(a:number,b:number,path:typeof east)=>outing(a,b,path.stroll,pt)
  // Pull the return file away from the backs of the houses where the
  // glacis narrows. Keep a little space for the oncoming pair.
  const amagerWalk=outing(4,279,(m,d=0)=>east.stroll(m,d+(d<0?1.138*Math.exp(-((m-107)**2)/164):0)),pt)
  promenade(amagerWalk,462,[
    {at:12.81,clothes:[19,5]},{at:69.136,clothes:[10]},{at:124.75,clothes:[2,8]},
    {at:221.714,clothes:[7]},{at:355.931,clothes:[3,17]},{at:421.03,clothes:[11]}
  ])
  promenade(stroll(7,354,west),615,[
    {at:26,clothes:[8,2]},{at:96,clothes:[3]},{at:253,clothes:[7,17]},
    {at:367,clothes:[19]},{at:446,clothes:[6,5]},{at:598,clothes:[9]}
  ])
  promenade(stroll(386,832,west),759,[
    {at:67,clothes:[5,9]},{at:251,clothes:[10,8]},{at:386,clothes:[7]},{at:522,clothes:[6]},{at:783,clothes:[3]}
  ])
  yards(-8.628,-213.929,-9.628,-214.31,3,'talk',.412)
  yards(-9.628,-214.31,-8.628,-213.929,2,'watch',-.27)
  yards(-34.147,-221.211,-24.86,-233,11)
  yards(-23.251,-200.169,-22.177,-201.139,19,'talk',.193)
  yards(-22.177,-201.139,-23.251,-200.169,9)
  yards(-277.502,-157.546,-278.374,-156.877,8,'talk',-.315)
  yards(-278.374,-156.877,-280.448,-163.891,2)
  yards(-657.118,145.425,-656.464,145.989,3,'talk',.31)
  yards(-656.464,145.989,-657.118,145.425,7)
}
