import * as T from 'three'
import {clamp} from './geometry'
import type {armature} from './costume'
import {reaching} from './handwork'

type Rig=ReturnType<typeof armature>
const {sin,cos,abs,sqrt}=Math
const smooth=T.MathUtils.smoothstep

/** Aim a knee beyond the line between hip and ankle. The pelvis can roll
 * and settle over one foot while the soles stay on the street. */
export function footingPose({pelvis,sides}:Rig){
  const upper=sides.map(l=>l.knee.bone.position.clone().normalize())
  const lower=sides.map(l=>l.shoe.bone.position.clone().normalize())
  const a=sides[0].knee.bone.position.length()
  const b=sides[0].shoe.bone.position.length()
  const point=new T.Vector3(),thigh=new T.Vector3(),direction=new T.Vector3()
  const reach=new T.Vector3(),angle=new T.Quaternion(),local=new T.Quaternion()
  const step=new T.Euler()
  return function plant(i:number,x:number,y:number,z:number,pitch:number,yaw:number,blend:number){
    const {hip,knee,shoe,s}=sides[i]
    point.copy(hip.bone.position).applyQuaternion(pelvis.bone.quaternion).add(pelvis.bone.position)
    reach.set(x,y,z).sub(point)
    const length=clamp(reach.length(),abs(a-b)+.02,a+b-.00008)
    direction.copy(reach).normalize()
    const offset=(length*length+a*a-b*b)/(2*length)
    thigh.set(sin(yaw*.68)+s*.076,0,cos(yaw*.68))
    thigh.addScaledVector(direction,-thigh.dot(direction)).normalize()
    thigh.multiplyScalar(sqrt(Math.max(0,a*a-offset*offset))).addScaledVector(direction,offset)
    reach.copy(direction).multiplyScalar(length).sub(thigh)
    angle.setFromUnitVectors(upper[i],thigh.normalize())
    local.copy(pelvis.bone.quaternion).invert().multiply(angle)
    hip.bone.quaternion.slerp(local,blend)
    reach.applyQuaternion(local.copy(angle).invert()).normalize()
    local.setFromUnitVectors(lower[i],reach)
    knee.bone.quaternion.slerp(local,blend)
    angle.multiply(local)
    local.setFromEuler(step.set(pitch,yaw,0,'YXZ')).premultiply(angle.invert())
    shoe.bone.quaternion.slerp(local,blend)
  }
}

/** Free hands turn over a purchase. The vendors below the awnings have
 * their baskets at knee level, the shoppers have counters at waist level. */
export function marketPose(pose:Rig,stoop:boolean,seed:number){
  const aim=reaching(pose)
  const {head,chest,spine,pelvis}=pose
  const side=seed%2
  const turn=new T.Quaternion(),hand=new T.Vector3(),wrist=new T.Euler()
  const tempo=.113+.006*(seed%5)
  return function trade(t:number){
    const f=t*tempo%1
    const lean=smooth(f,.07,.29)*(1-smooth(f,.59,.79))
    const pick=smooth(f,.15,.328)*(1-smooth(f,.46,.54))
    const lift=smooth(f,.458,.68)*(1-smooth(f,.793,.99))
    const near=stoop?.81:0
    const weight=near+lean*(1-near)
    const direction=side===0?-1:1
    const across=sin(t*1.72+1.6*seed)
    spine.bone.rotation.set(stoop?.794+.148*lean:.126+.176*weight,.16*across+.064*direction,.033*sin(t))
    chest.bone.rotation.set(stoop?.381:.048+.062*weight,direction*(.169*weight-.066),.024*across)
    head.bone.rotation.x=stoop?-.237+.297*lean:.26+.069*weight-.258*lift
    head.bone.rotation.y=.097*direction+.109*across
    if(stoop){
      pelvis.bone.position.z=-.106
      pelvis.bone.position.y=.824-.041*lean
    }
    for(const [i,arm] of pose.sides.entries()){
      const {s}=arm
      const handling=side===i
      const brace=s*.21
      const h=stoop?.659:1.021
      const reach=handling?.258*weight+.071*pick:.123*weight
      hand.set(brace+(handling?.131*across-.126*direction*pick:0),h+(stoop?-.076:.04)*pick+lift*(handling?.18:.057),.186+reach)
      wrist.set(-1.48-.184*weight-.381*lift,.27*s,.783*s+.71*s*lean)
      aim(i,hand,turn.setFromEuler(wrist))
      arm.knuckle.bone.rotation.z=-s*(.19+.44*pick+.39*lift)
      arm.tips.bone.rotation.z=-s*(.24+.32*pick+.29*lift)
    }
  }
}

export function survey(t:number){
  // The head moves first. A glance lasts longer than the turn into it.
  const a=(t+.253*sin(.317*t))%12.82
  const near=smooth(a,.85,1.31)*(1-smooth(a,2.38,3.04))
  const far=smooth(a,5.19,5.87)*(1-smooth(a,7.77,8.35))
  return .28*near-.54*far
}
