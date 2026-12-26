import {barrow} from '../carts'
import {marketCart} from '../farm'
import {type Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {benchTools,block,boards,brass,hands,hemp,iron,line,mooring,oak,pine,red,tar,yaw} from './kit'
import {basin,purchase} from './site'
import {tackle,winch} from './tackle'

const {PI}=Math

function derrick(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  b.post(oak,f.point(0,0),-.037,10.312,.349,.212,11)
  b.post(tar,f.point(0,0),-.014,1.411,.391,.377,11)
  b.post(red,f.point(0,0),9.826,10.217,.249,.239,11)
  sphere(w.trim.iron,brass,f,0,10.446,0,.225,10)
  const reach=5.341,head=7.096
  b.box(oak,f,1.261,head,0,8.972,.277,.357)
  b.box(tar,f,1.201,head+.174,0,9.169,.101,.179)
  for(const s of sides){
    const v=s*1.684
    b.box(tar,f,0,.145,v,4.817,.286,.311)
    b.box(oak,f,s*1.61,.335,0,.239,.226,3.756)
    for(const d of sides){
      beam(b,pine,p(1.924*d,.258,v),p(.119*d,3.891,s*.129),.207,.229)
    }
    beam(b,s<0?pine:oak,p(-.31,1.451,s*.315),p(4.688,head-.117,.147*s),.219,.281)
    beam(b,tar,p(.119,4.387,.273*s),p(-2.661,head-.21,.147*s),.157,.195)
    line(b,tar,p(-2.823,head+.144,.129*s),p(0,9.76,.152*s),.05,.042)
    line(b,tar,p(0,9.763,.137*s),p(reach+.109,head+.221,.143*s),.054,.129)
    b.box(iron,f,reach+s*.219,head-.14,0,.113,.673,.369)
  }
  for(const y of [1.667,3.668,4.276,6.918,7.357,9.741]){
    ring(w.trim.iron,iron,f,0,y,0,.349-.011*y,.056,PI/2)
  }
  for(const x of [-2.848,5.374]){
    rod(w.trim.iron,iron,p(x,head+.28,-.262),p(x,head+.28,.269),.139,9)
  }
  line(w.trim.wood,hemp,p(-2.844,head+.424,0),p(5.374,head+.424,0),.044,.088)
  rod(b,hemp,p(-2.988,head+.273,0),p(-3.432,1.016,0),.044)
  rod(b,hemp,p(5.472,head+.286,0),p(5.472,head-.497,.166),.044)
  const band=at(f,-3.681,0,PI/2)
  const ropeEnd=at(f,reach,0,PI/2)
  const turn=winch(w,band)
  const run=tackle(w,ropeEnd,head-.543,true)
  groundContact(f.point(0,0),yaw(f),4.942,4.19)
  block(band,0,0,2.781,1.64)
  block(ropeEnd,0,0,11.582,.981,.294)
  for(const s of sides){
    w.body.wood.box(tar,ropeEnd,3.221*s,.111,0,.469,.223,1.802)
    block(ropeEnd,3.221*s,.679,.468,.376)
    block(ropeEnd,3.221*s,-.679,.468,.376)
  }
  return (time:number,dt:number,d:number)=>turn(run(time,dt,d))
}

// Curved oak timbers laid out in matching pairs. The white lines are
// chalk marks where the shipwrights intend to dress the faces.
function knees(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos
  for(const s of sides)b.box(tar,f,s*2.844,.11,0,.313,.22,4.032)
  for(let i=0;i<5;i++){
    const centre=(i-2)*.698-.36
    for(let j=0;j<12;j++){
      const n=(x:number)=>centre+.971*(x/6-1)**2
      const x=(t:number)=>(t-6)*.822
      const a=p(x(j),.433,n(j)),d=p(x(j+1),.433,n(j+1))
      beam(b,i%2?oak:pine,a,d,.538,.416)
      if(j%3===0)rod(w.trim.wood,0xd4cca4,p(x(j),.645,n(j)-.162),p(x(j),.645,n(j)+.148),.012,4)
    }
  }
  block(f,0,0,10.192,4.418)
}

export function material(w:YardWork){
  const f=basin,g=(x:number,n:number,a=0)=>at(f,x,n,a)
  const {man,set,put,carry}=hands(f)
  const run=derrick(w,purchase)
  man(-12.651,-13.913,-11.364,-13.84)
  man(-12.639,-11.716,-11.451,-11.672,4)
  man(-5.279,-16.687,-3.246,-15.146,3,'watch')
  man(-4.307,-17.514,-5.188,-16.781,5,'talk')
  mooring(w,f,2.129,-21.746)
  mooring(w,f,1.855,-7.471)
  mooring(w,f,1.93,8.841)
  set('hawser',1.79,-20.777,.476)
  set('hawser',1.246,-4.391,.166)
  set('waterPail',-6.836,-15.121)
  set('cask',-6.318,-9.984)
  set('case',-5.523,-10.141)
  put('bundle',-5.53,.357,-10.168,.098)
  knees(w,g(-24.201,-8.479,.064))
  knees(w,g(-24.211,-21.384,-.021))
  barrow(f.point(-20.361,-3.424),yaw(f),'empty')
  benchTools(w,g(-30.931,-18.561),3)
  boards(w,g(-36.411,-6.159),10.442,1.984,6)
  boards(w,g(-31.706,-1.882),12.826,1.902,4)
  set('lumber',-22.638,-.449)
  put('axe',-21.432,.646,-21.429)
  set('pail',-18.213,-20.061)
  set('roundwood',-10.381,-25.146)
  man(-18.141,-9.133,-21.387,-9.158)
  man(-21.186,-18.537,-24.452,-20.131,4,'watch')
  tally(g(-8.782,-1.177,PI))
  set('deals',-12.713,-.797)
  set('ladder',-15.387,1.676)
  marketCart(f.point(-6.224,-24.873),yaw(f)-.119,4,'tubs')
  man(-3.146,-23.764,-3.273,-24.496,3,'watch')
  carry([[-29.339,-13.231],[-21.681,-12.472],[-16.689,-13.447],[-14.773,-18.889],
    [-10.46,-20.633],[-1.864,-20.617],[.029,-18.973],[-.229,-8.262],[-1.118,-2.671],
    [-9.181,-4.931],[-19.781,-5.567],[-28.33,-4.826],[-32.951,-12.732]],
    [3,5,4,3,7,3],.997,[0,3])

  // Deliveries at the opposite end of the inlet, below the store gable.
  boards(w,g(11.489,26.317),12.161,1.781,6)
  boards(w,g(27.351,26.517),14.663,2.119,8)
  benchTools(w,g(-3.362,16.371),2)
  set('cask',.987,16.019)
  set('cask',1.796,16.137)
  set('hawser',2.129,13.914,.143)
  set('deals',1.778,26.116)
  set('deals',-5.876,25.913)
  benchTools(w,g(9.944,46.912),3)
  set('case',4.022,47.237)
  set('sack',4.98,47.013,.42)
  barrow(f.point(-6.936,45.913),yaw(f)+.184,'cargo')
  man(-6.717,47.043,-5.427,47.079,3,'talk')
  man(-5.477,47.141,-6.772,46.898,4,'watch')
  carry([[-.166,1.779],[-.543,10.114],[-1.144,12.875],[-1.072,16.721],[-2.814,18.682],[-7.67,19.937],[-7.416,22.641],
    [-.284,23.753],[2.978,19.711],[-.018,17.648],[-3.187,18.219],[-4.519,19.666],[-1.982,18.334],[-.743,15.284],[-4.114,9.939],
    [-1.868,6.631]], [4,3,5],1.006,[2])
  return run
}
