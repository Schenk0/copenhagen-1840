import type {V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import {floor,seat} from './elephant'

// In the spinner's coordinates +z points forward, along the spindle.
export const wheel={x:-.244,y:.666,z:.754,r:.279}
export function wheelAngle(time:number){
  return 4.796*time+.392*sin(2.316*time)+.63*sin(.83*time)
}
export const whorl={x:.235,y:.781,r:.036}
export const pivot={y:.083,z:.302}
export const distaff:V=[.366,1.129,.515]
export const ash=0xbb7d46,walnut=0x613720,black=0x39251d,brass=0xc89b5c,hemp=0xeaca91
const p=(x:number,y:number,z:number)=>seat.pos(x,y+floor,-z)
const {PI,cos,sin}=Math

function chair({wood}:Work){
  wood.box(0x794731,seat,0,floor+.402,.018,.462,.056,.465)
  for(const s of sides){
    for(const z of [.212,-.178])rod(wood,walnut,p(.224*s,0,z),p(.19*s,.414,z),.024)
    rod(wood,walnut,p(.19*s,.399,-.183),p(.198*s,.942,-.251),.022)
    rod(wood,ash,p(.201*s,.189,.189),p(.201*s,.189,-.182),.013)
    sphere(wood,ash,seat,.198*s,floor+.95,.251,.032,7)
  }
  for(const h of [.672,.88])wood.box(0x835738,seat,0,floor+h,.211+(h-.66)*.149,.391,.078,.037)
}

export function wheelStand(w:Work){
  chair(w)
  const {wood,iron}=w
  const {x,y,z,r}=wheel
  // A low sloping bench on three legs, with the right foot at the treadle.
  for(const [u,v] of [[-.347,.576],[-.347,.837],[.299,.731]]){
    rod(wood,walnut,p(u*1.17,0,v),p(u,.343+.106*u,.733+(v-.733)*.63),.028,7)
  }
  beam(wood,walnut,p(-.409,.281,z),p(.397,.382,z),.239,.061,.006)
  beam(wood,ash,p(-.419,.311,z),p(.402,.413,z),.252,.014,.002)
  rod(wood,walnut,p(-.387,.244,.627),p(-.321,pivot.y,pivot.z),.018)
  rod(wood,walnut,p(.285,.339,.706),p(.108,pivot.y,pivot.z),.018)
  rod(iron,black,p(-.347,pivot.y,pivot.z),p(.136,pivot.y,pivot.z),.013)
  for(const [u,v,b,h] of [[x,z-.074,.337,y],[x,z+.074,.337,y],
    [whorl.x,.546,.435,whorl.y],[whorl.x,.833,.435,whorl.y]]){
    const t=floor+h
    turnings(wood,walnut,seat,u,-v,[[floor+b,.027],[floor+b+.057,.029],[t-.111,.016],
      [t-.076,.028],[t-.046,.018],[t-.036,.028],[t+.026,.027],[t+.045,0]],8)
    wood.post(ash,seat.point(u,-v),t-.048,t-.039,.026,.026,8)
  }
  wood.box(walnut,seat,whorl.x,floor+.421,-.688,.092,.057,.389)
  // Fit the drive band to the common tangents of the two rims.
  const dx=whorl.x-x,dy=whorl.y-y
  for(const s of sides){
    const a=Math.atan2(dy,dx)+s*Math.acos((r-whorl.r)/Math.hypot(dx,dy))
    rod(wood,0xd4bf8d,p(x+cos(a)*r,y+sin(a)*r,z),
      p(whorl.x+cos(a)*whorl.r,whorl.y+sin(a)*whorl.r,z),.0035,4)
  }
  const [u,h,v]=distaff
  rod(wood,walnut,p(.319,.427,.741),p(u,1.524,v),.015,7)
  sphere(wood,brass,seat,u,floor+1.543,-v,.027,7)
  // Uneven layers of dressed fibre are tied to the staff with red tape.
  for(let i=0;i<11;i++){
    const a=i*PI*2/11
    const l=u+.054*cos(a),d=-v+.051*sin(a)
    sphere(w.get('whitewash'),[hemp,0xd7b376,0xf5dfb1][i%3],seat,l,floor+h+.162+.031*cos(i*4),d,.051,7,.19)
    rod(wood,hemp,p(l,h+.154,-d),p(u+.042*cos(a),h-.042-.061*sin(3*a),v-.041*sin(a)),.007,4)
  }
  for(const t of [1.207,1.371])wood.post(0xa03728,seat.point(u,-v),floor+t,floor+t+.022,.104,.104,14)
}
