import type {Group} from 'three'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {stableHorse} from '../rider'
import {boxes,floor,ride,school,stalls} from './roomsPlan'
import {pt} from './site'
import {post,chaise} from '../stald79/kit'
import {midway,step} from './rankPlan'

const {axis,spacing}=boxes
const {atan2}=Math
const facing=(p:P,q:P)=>atan2(q[0]-p[0],q[1]-p[1])
const pen=(bay:number,side:number)=>stalls.point(spacing*bay,axis+side)

// The aisle passes between pairs of stalls. Leave the cross aisle
// clear between both gates, with a horse turned out to meet the groom.
export function liveHorses(parent:Group){
  for(const [bay,s,coat] of [
    [-5.75,-1,1],[-5.25,-1,5],[-4.25,1,0],[-3.75,1,2],[-3.25,-1,6],[-1.75,1,6],
    [-1.25,1,6],[1.25,-1,0],[2.25,1,2],[3.75,-1,1],[4.25,-1,0]
  ]){
    if(bay===-1.75){
      // Lead a grey down one side of the aisle. Keep the centre line open.
      const p=pen(bay,1.647),man=pen(bay-.349,2.218)
      stableHorse(parent,p,floor,atan2(stalls.dz,-stalls.dx),coat,true)
      resident(man,facing(man,pen(bay-.193,1.647)),5,'tend',floor)
      continue
    }
    const turned=bay===-3.75||bay===-3.25||bay===2.25
    const toward=turned?-s:s
    const yaw=atan2(toward*stalls.dx,toward*stalls.dz)
    stableHorse(parent,pen(bay,s*(turned?4.13:4.616)),floor,yaw,coat)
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
  const rail=ride.half-.704
  for(const [u,n,coat] of [[-13.19,rail,9],[-12.28,rail+.09,2],[5.612,-rail,23]]){
    const q=school.point(u,n)
    resident(q,facing(q,school.point(0,0)),coat,'watch',ride.ledge)
  }

  // Small groups at the perimeter leave the sight line from Marmorbroen
  // open. A groom checks the girth before the horse joins the outer school.
  const horse=pt(-3.476,245.617),nose=pt(-2.17,245.193)
  stableHorse(parent,horse,.053,atan2(horse[1]-nose[1],nose[0]-horse[0]),6,true)
  const hand=pt(-3.354,246.494),lead=pt(-2.022,245.995)
  resident(hand,facing(hand,horse),23,'tend')
  resident(lead,facing(lead,nose),3,'browse')
  const lady=pt(4.341,245.232),boyWatching=pt(3.445,245.021)
  resident(lady,facing(lady,pt(-11,230)),8,'watch')
  resident(boyWatching,facing(boyWatching,pt(-4,231)),19,'watch')

  // A second groom has brought a horse out of the range to air its rug.
  stableHorse(parent,[post.x,post.z],0,atan2(-post.dz,post.dx),5)
  const keeper=post.point(.736,.763)
  resident(keeper,facing(keeper,post.point(.468,0)),3,'tend')
  const driver=chaise.point(1.712,-1.093),footman=chaise.point(2.917,-1.24)
  resident(driver,facing(driver,footman),5,'talk')
  resident(footman,facing(footman,driver),23,'watch')

  // Pause in the arch openings, away from the through walk.
  const view=pt(-57.31,midway+step+.199)
  const visitor=pt(-57.676,midway+step-1.339)
  resident(view,facing(view,pt(-18,171)),17,'watch')
  resident(visitor,facing(visitor,view),2,'talk')
  const critic=pt(57.425,midway-2*step+.712)
  resident(critic,facing(critic,pt(31,195)),23,'watch')
}
