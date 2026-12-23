import type {Group} from 'three'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {stableHorse} from '../rider'
import {boxes,floor,school,stalls} from './roomsPlan'

const {axis,spacing}=boxes
const {atan2}=Math
const facing=(p:P,q:P)=>atan2(q[0]-p[0],q[1]-p[1])
const pen=(bay:number,side:number)=>stalls.point(spacing*bay,axis+side)

// The aisle passes between pairs of stalls. Leave the cross aisle
// clear between both gates, with a horse turned out to meet the groom.
export function liveHorses(parent:Group){
  for(const [bay,s,coat] of [
    [-5.75,-1,1],[-5.25,-1,5],[-4.25,1,0],[-3.75,1,2],[-3.25,-1,6],[-1.75,1,1],
    [-1.25,1,6],[1.25,-1,0],[2.25,1,2],[3.75,-1,1],[4.25,-1,0],[5.75,1,5]
  ]){
    const toward=bay===-3.75?-s:s
    const yaw=atan2(toward*stalls.dx,toward*stalls.dz)
    stableHorse(parent,pen(bay,s*(toward===s?4.616:4.304)),floor,yaw,coat)
  }
  const offer=pen(-3.867,2.51)
  resident(offer,facing(offer,pen(-3.75,2.935)),3,'browse',floor)
  const master=pen(2.461,-1.374),boy=pen(2.715,-1.836)
  resident(master,facing(master,boy),23,'talk',floor)
  resident(boy,facing(boy,master),19,'watch',floor)
  const porter=pen(-1.09,-2.14)
  resident(porter,facing(porter,pen(-.806,-4.55)),1,'tend',floor)

  const p=school.point(-6.984,-3.221),target=school.point(-5.663,-2.639)
  stableHorse(parent,p,floor,atan2(p[1]-target[1],target[0]-p[0]),6)
  const groom=school.point(-6.227,-1.904),trainer=school.point(-4.784,-2.768)
  resident(groom,facing(groom,target),3,'tend',floor)
  resident(trainer,facing(trainer,groom),5,'talk',floor)
  const student=school.point(16.887,8.314)
  resident(student,facing(student,p),24,'watch',floor)
}
