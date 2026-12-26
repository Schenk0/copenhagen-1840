import * as T from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {dist,type P} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress,propModel} from '../models'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {footingPose} from '../posture'
import {stableHorse} from '../rider'
import {beam} from '../timbers'
import {angle,oak,pine,rails,tar} from '../udenfor/rural'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {wheel as f} from './site'

const {sin,cos,PI}=Math
const lift=.173,hub=.636+lift,x=-.973

export function repair(w:YardWork,parent:T.Group){
  const put=dress(f),set=stand(f),p=f.pos,b=w.body.wood
  put('wain',0,lift,0)
  put('shafts',.976,lift,0)
  put('hindwheel',x,hub,-.769)
  for(const s of sides){
    put('forewheel',.976,.519+lift,.769*s,s<0?0:PI)
    for(const u of [x,.976]){
      const high=u===x?hub:.519+lift
      const n=.414*s
      b.box(tar,f,u,(high-.093)*.5,n,.211,high-.093,.221)
      b.box(pine,f,u,high-.083,n,.436,.091,.262)
      beam(b,oak,p(u-.286,.04,n),p(u,high-.164,n),.091,.082)
    }
  }
  prop(box(f,0,0,2.978,1.836))
  prop(box(f,2.441,0,1.893,1.602))
  contact(f,0,0,3.719,1.81)
  put('hindwheel',-3.417,.623,-1.276,.741,1,.141)
  b.box(oak,f,-3.417,.067,-1.276,.591,.128,.448)
  prop(box(f,-3.417,-1.276,.945,.926))
  set('case',-2.772,-.431,.324)
  set('tub',-3.273,1.227)
  set('pail',-2.734,1.636)
  put('axe',-2.719,.382,-.406,.173)
  put('sack',.41,1.084,.177,.167)
  for(const s of sides){
    for(const d of sides)beam(b,oak,p(5.723+.821*s,.031,d*.411),p(5.719+.833*s,.877,d*.123),.116,.102)
    b.box(tar,f,5.72,.836,.118*s,2.933,.116,.164)
  }
  put('saw',5.49,.924,.017,.19)
  prop(box(f,5.719,0,2.843,.731))
  onDuty(f.point(5.882,.807),f.point(5.428,-.022),1,'tend')
  onDuty(f.point(4.618,1.443),f.point(5.882,.807),9,'talk')
  onDuty(f.point(-4.352,-.461),f.point(-3.44,-1.33),19,'watch')
  onDuty(f.point(-1.343,-1.464),f.point(-.36,-.311),3,'stoop')
  const rail=at(f,-6.733,-4.637,.117)
  rails(w,rail,5.519)
  const horse=at(f,-6.844,-2.588,.355)
  stableHorse(parent,horse.point(0,0),.028,-angle(horse),1)
  onDuty(horse.point(1.206,.781),horse.point(1.261,-.094),7,'tend')
}

// Accelerate under the right hand, then coast under a roughly constant
// frictional torque. The integrated travel is one turn per push.
export function spin(parent:T.Group){
  const group=new Activity('Vognhjulet')
  parent.add(group)
  group.position.set(f.x,0,f.z)
  group.rotation.y=-angle(f)
  const rotor=new T.Group()
  rotor.position.set(x,hub,-.769)
  const wheel=propModel('hindwheel')
  wheel.rotation.y+=PI
  rotor.add(wheel)
  group.add(rotor)
  const {actor,detail,pose}=dressed(4)
  const plant=footingPose(pose),grip=reaching(pose)
  const palm=new T.Vector3(),axis=new T.Vector3()
  actor.position.set(x,.023,-1.329)
  group.add(actor)
  under(actor,0,.033,.811,1.281)
  const centre=f.point(0,0)
  const drive=.643,push=1.197,speed=2*push/drive,coast=2*(2*PI-push)/speed
  const ease=T.MathUtils.smoothstep
  let last=-1
  return (time:number,p:P)=>{
    const d=dist(centre,p)
    group.visible=d<167
    if(!group.visible||d>42&&time-last<.094)return
    last=time
    const t=time%5.971
    const after=Math.max(0,Math.min(coast,t-drive))
    const turn=t<drive?push*(t/drive)**2:push+speed*after*(1-after/(2*coast))
    rotor.rotation.z=turn
    const hand=Math.min(push,turn)-.579-push*ease(t,.927,4.954)
    const rest=ease(t,.79,1.487)-ease(t,4.537,5.812)
    detail(d)
    const sway=.062*sin(3.14*time)
    pose.pelvis.bone.position.y=.767-.043*rest+sway*.39
    pose.pelvis.bone.rotation.y=.176*hand
    pose.spine.bone.rotation.set(.299+.117*rest,-.189*hand,.06*sin(time*4.771))
    pose.head.bone.rotation.set(.094+.233*rest,.148*hand+.034*cos(time*8),0)
    for(const [i,{s}] of pose.sides.entries()){
      plant(i,s*.209,.085,.168*s,0,.162*s,1)
      if(s>0)grip(i,palm.set(.204,.887+.023*cos(time),.397),axis.set(0,0,1))
      else grip(i,palm.set(-.577*sin(hand)-.112*rest,hub+.581*cos(hand)-rest*.344,.512-.231*rest),
        axis.set(cos(hand),sin(hand),0))
    }
  }
}
