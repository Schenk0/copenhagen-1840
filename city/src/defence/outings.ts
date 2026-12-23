import {resident} from '../crowd'
import {promenade} from '../company'
import {pt} from '../rosenborg/site'
import type {Activity} from '../people'
import type {P} from '../geometry'
import {stroll,westWalk} from './site'

function face(a:P,b:P,coat:number,activity:Activity='watch',turn=0){
  const pos=pt(...a),[x,z]=pt(...b)
  resident(pos,turn+Math.atan2(x-pos[0],z-pos[1]),coat,activity)
}

// Out along one file of limes and back along the other.
export function outing(start:number,end:number,walk=stroll,place=pt){
  const path:P[]=[]
  for(let m=start;m<end-2;m+=6.23)path.push(walk(m,.968+Math.sin(m*.126)*.243))
  path.push(walk(end,1.077),walk(end+1.12,-.073))
  for(let m=end;m>start+2;m-=6.23)path.push(walk(m,-1.031+Math.cos(m*.179)*.168))
  return [...path,walk(start,-1.01),walk(start-1.159,.083)].map(p=>place(...p))
}

export function strollers(){
  face(stroll(422.581,4.132),[-85,10],2)
  face(stroll(416.927,6.237),stroll(417.0,7.29),10,'talk',.481)
  face(stroll(417.0,7.29),[-92,14],19,'watch',.19)
  face(stroll(429.66,-2.496),stroll(430.587,-2.645),5,'talk',.435)
  face(stroll(430.587,-2.645),stroll(429.66,-2.496),24)
  face(stroll(712.418,4.17),stroll(708,26),8)
  face(stroll(1182.666,4.15),stroll(1181.236,4.018),2,'talk',.42)
  face(stroll(1181.236,4.018),stroll(1182.666,4.15),9)
  for(const [x,n] of [[-167,-228],[-168.6,6.611],[-94.668,550.862],[-6.3,802.484]]){
    const from:P=[x,n],to:P=[x+.721,n+.991]
    face(from,to,3,'talk',.27)
    face(to,from,8,'watch',-.31)
  }
  promenade(outing(34,323),483,[
    {at:11,clothes:[2,10]},{at:79,clothes:[5],pause:[127,4.286]},
    {at:212,clothes:[9,19]},{at:289,clothes:[24]},{at:362,clothes:[2,6]},
    {at:451,clothes:[8,5]},{at:513,clothes:[3]}
  ])
  promenade(outing(331,623),501,[
    {at:6.113,clothes:[24,7]},{at:41,clothes:[10],pause:[53,4.31]},
    {at:79.4,clothes:[2,9]},{at:146.3,clothes:[5,19]},{at:221,clothes:[3]},
    {at:297,clothes:[2,10]},{at:365,clothes:[24]},
    {at:474,clothes:[8,17],pause:[496.7,5.74]},{at:545,clothes:[8]}
  ])
  promenade(outing(631,906),461,[
    {at:54,clothes:[5,24]},{at:202,clothes:[10,19]},
    {at:318,clothes:[12]},{at:446,clothes:[7,2]}
  ])
  promenade(outing(931,1297),644,[
    {at:12.46,clothes:[8,10]},{at:148,clothes:[12]},{at:275,clothes:[9,24]},
    {at:360,clothes:[2]},{at:423,clothes:[5,7]},{at:555,clothes:[24]},
    {at:679,clothes:[2,19]}
  ])
  const w=westWalk.stroll
  promenade(outing(18,292,w),465,[
    {at:11,clothes:[9,17]},{at:47,clothes:[5],pause:[66,4.78]},
    {at:104.2,clothes:[2,19]},{at:198.113,clothes:[8]},{at:304,clothes:[12]},
    {at:421.647,clothes:[3,7]},{at:504,clothes:[2]}
  ])
  promenade(outing(309,571,w),451,[
    {at:35,clothes:[10]},{at:117,clothes:[11,8]},{at:214.48,clothes:[19]},
    {at:323,clothes:[6]},{at:413.29,clothes:[5,9],pause:[433,6.21]}
  ])
  promenade(outing(584,835,w),423,[
    {at:8,clothes:[12]},{at:46,clothes:[24,10]},{at:141,clothes:[3]},
    {at:287,clothes:[6,19]},{at:382,clothes:[17]},{at:478,clothes:[2,7]}
  ])
  face(w(119.99,-5),w(120.781,-5.535),19,'talk',.35)
  face(w(120.781,-5.535),[-175,-542],5,'watch',-.23)
  face(w(387,4.216),[-41,-823],2)
  face(w(642.776,-3.628),[-122,-1091],3)
  face(w(758.442,4.132),w(757.648,4.2),7,'talk',-.427)
  face(w(757.648,4.2),w(758.442,4.132),8,'watch',-.26)
}
