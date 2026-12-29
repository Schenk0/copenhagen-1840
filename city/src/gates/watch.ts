import {resident} from '../crowd'
import {barrow} from '../carts'
import {promenade} from '../company'
import {sentryBox} from '../sentry'
import {groundContact} from '../traffic'
import type {P} from '../geometry'
import type {Activity} from '../people'
import type {YardWork} from '../wing'
import {north as f} from './site'

const angle=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
function figure(x:number,n:number,u:number,v:number,id:number,action:Activity='watch',tilt=0){
  const at=f.point(x,n)
  resident(at,angle(at,f.point(u,v))+tilt,id,action)
}
function walk(...points:P[]){
  return points.map(p=>f.point(...p))
}

export function duty({body}:YardWork){
  const hut=f.point(-9.243,-38.992)
  body.stone.post(0x80705f,hut,-.063,.137,.611,.572,12)
  sentryBox(body,hut,angle(hut,f.point(-6,-46.17)))
  figure(-8.262,-39.593,6,-45,12,'sentry')
  figure(-10.181,-39.63,-11.168,-40.536,13,'talk',.232)
  figure(-11.168,-40.536,-10.181,-39.63,2,'watch',-.191)
  figure(-2.984,-37.32,.617,-42,12,'sentry')
  figure(2.917,-37.578,3.911,-38.355,13,'talk',.394)
  figure(3.911,-38.355,2.917,-37.578,8)
  figure(4.516,-37.724,2.917,-37.578,7)
  const handcart=f.point(19.273,-39.186)
  const a=Math.atan2(f.dz,f.dx)+.196
  barrow(handcart,a,'food')
  figure(18.722,-40.431,19,-39,3,'stoop')
  figure(19.989,-40.631,18.922,-40.324,9,'talk')
  figure(22.608,-40.157,18.552,-39.374,19)
  figure(24.332,-38.167,23.715,-37,7,'talk')
  figure(23.715,-37,24.332,-38.167,5,'watch')
  // Beyond the arch the party looks back over the moat. A second pair
  // has stopped short of the narrow opening to wait for a cart.
  figure(-4.121,8.713,-4.191,9.979,10,'talk',-.64)
  figure(-4.191,9.979,-6.61,8.069,24)
  figure(2.683,3.673,3.17,4.848,8,'watch')
  figure(3.17,4.848,2.683,3.673,6,'talk',.282)
  figure(4.143,23.814,16.41,26,2)
  figure(-4.062,28.626,-5,30,9)
  figure(-3.865,29.638,-4.062,28.626,19,'greet')
  figure(2.861,69.781,2,61,12,'sentry')
  groundContact(f.point(-11.877,-38.356),a,11.419,1.377,.63)
  for(const s of [-1,1])groundContact(f.point(s*3.47,-36.528),a,2.995,1.153,.793)

  promenade(walk([13.037,-60.761],[7.873,-58.882],[-1.535,-57.954],[-18,-57.542],
    [-35.115,-55.638],[-50.003,-55.37],[-68.483,-55.743],[-80.441,-55.261],
    [-83.274,-53.363],[-79.224,-51.873],[-56,-51.147],[-36.617,-51.539],[-20.017,-52.271],
    [-8.62,-52.418],[3.869,-52.388],[21.537,-54.319],[41,-55.327],[56.377,-55.846],
    [70.142,-57.536],[78.613,-59.81],[75.171,-61.893],[64.514,-61.133],[42,-60.812],[26.841,-60.929]),281,[
    {at:3.553,clothes:[2,10]},{at:19.19,clothes:[19]},
    {at:40,clothes:[8,17]},{at:84,clothes:[13]},{at:135,clothes:[5,9]},
    {at:163,clothes:[7]},{at:185,clothes:[8]},{at:213,clothes:[24,5]},
    {at:263.61,clothes:[2,6]},{at:307,clothes:[5]}
  ])
  promenade(walk([-2.627,8],[-1.474,4],[-1.351,.426],[-1.283,-4],[-1.197,-17],
    [-1.251,-33.112],[-1.363,-36.846],[-2.038,-41.131],[-1.472,-44.682],
    [.394,-45.523],[2.149,-43.117],[1.488,-37.019],[1.257,-32],[1.168,-22],
    [1.209,-9],[1.131,-.258],[2.129,8.266],[2.174,21],[2.442,43],[2.103,66.129],
    [1.372,74],[.076,77],[-2.376,73],[-2.718,64.511],[-2.686,39],[-2.672,18]),214,[
    {at:2.273,clothes:[5]},{at:23.89,clothes:[11]},{at:55.639,clothes:[8]},
    {at:84.171,clothes:[3]},{at:116,clothes:[17]},{at:141.73,clothes:[13]},
    {at:165,clothes:[24]},{at:201,clothes:[2]},{at:224.177,clothes:[9]}
  ])
}
