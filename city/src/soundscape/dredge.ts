import {millMotion,sinceTip} from '../arsenalstrand/motion'
import {hull} from '../arsenalstrand/plan'
import {dist,type P} from '../geometry'
import type {Hit} from './work'

const wheel=hull.point(6.627,1.339)
const chute=hull.point(11.25,0)
const teeth=36/(Math.PI*2)

// The timber wheel turns with the horses. Time the two impacts from
// each release, so a change of pace cannot speed up the fall.
export function dredging(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,eye:P)=>{
    const dt=time-previous
    if(dt<=0||dt>.18||dist(eye,wheel)>39)return
    const {release,angle}=millMotion(time)
    const tooth=Math.floor(angle*teeth)
    if(tooth!==Math.floor(millMotion(previous).angle*teeth)){
      const gain=near(wheel,32)
      hit('board',gain*(tooth%9?.094:.186),bearing(wheel),.683+.071*Math.sin(tooth*13),0,wheel)
      if(tooth%36===2)hit('squeal',gain*.106,bearing(wheel),.756,.038,wheel)
    }
    const age=sinceTip(time,release)
    const passed=(mark:number)=>age>=mark&&age-dt<mark
    if(passed(.289))hit('buckle',near(wheel,23)*.119,bearing(wheel),.638,0,wheel)
    if(passed(1.67)){
      const gain=near(chute,29),pan=bearing(chute)
      hit('ram',gain*.131,pan,.652,0,chute)
      hit('swirl',gain*.193,pan,.746+.046*Math.cos(Math.floor(release)),.026,chute)
    }
  }
}
