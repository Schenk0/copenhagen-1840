import * as T from 'three'
import {clamp,type P} from './geometry'
import type {armature} from './costume'
import {reaching} from './handwork'
import {spring} from './stride'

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

/** After Klæstrup's street scene. The boy puts one foot forward and
 * offers a hand only when the dog has actually come up to him. */
export function greeting(pose:Rig,root:T.Group){
  const reach=reaching(pose),plant=footingPose(pose)
  const {pelvis,spine,chest,head,sides}=pose
  const palm=new T.Vector3(),wrist=new T.Euler(),dip=new T.Quaternion()
  let bend=0,attention=0,turn=0,step=0
  return (time:number,dt:number,hound:P|undefined)=>{
    const dx=hound?hound[0]-root.position.x:30
    const dz=hound?hound[1]-root.position.z:30
    const distance=Math.hypot(dx,dz)
    const angle=Math.atan2(dx,dz)-root.rotation.y
    const yaw=Math.atan2(sin(angle),cos(angle))
    const see=(1-smooth(abs(yaw),1.25,1.97))*(1-smooth(distance,1.88,3.98))
    attention+=(see-attention)*(1-Math.exp(-dt*5.96))
    turn+=(clamp(yaw,-1.27,1.27)*see-turn)*(1-Math.exp(-dt*6.26))
    const close=(1-smooth(distance,1.056,1.846))*see
    bend+=(close-bend)*(1-Math.exp(-dt*(close>bend?6.31:3.47)))
    const stepTo=smooth(attention,.512,.98)
    step+=clamp(stepTo-step,-2.62*dt,3.167*dt)
    const advance=smooth(step,0,1)
    const idle=1-bend,look=survey(time)*idle
    const shift=.033*sin(time*1.65)*idle
    const pat=.5+.5*sin(time*4.86+.59*sin(time*1.13))
    const push=Math.sin(step*Math.PI)
    pelvis.bone.position.set(.033+shift-.094*bend+.043*push,.909-.077*bend+.006*sin(time*2.15)-.009*advance,
      .014+.042*advance+.062*bend)
    pelvis.bone.rotation.set(0,.148+.088*advance,.051*idle-.054*bend)
    spine.bone.rotation.set(.066+.467*bend,.154*turn-.175*idle,-shift+.043*bend)
    chest.bone.rotation.set(.021+.146*bend,.244*turn+.121*bend,.054*bend)
    head.bone.rotation.set(-.021+.392*attention-.378*bend+.026*sin(time*2.041),
      look-.262*bend+.69*turn,.054*bend+.039*sin(time*1.02))
    for(const [i,{s,shoulder,elbow,hand}] of sides.entries()){
      const front=s<0
      plant(i,s*.128,.093+(front?.066*push:0),front?.079+.292*advance:-.175,
        front?.079*push:0,front?-.127:.329,1)
      if(s>0){
        shoulder.bone.rotation.set(.06+.041*bend,.054,.142+.039*bend)
        elbow.bone.rotation.set(-.322-.181*bend-.097*sin(time*1.57),0,-.09)
        hand.bone.rotation.set(.083,.138,-.186)
      }
    }
    const hand=sides[0]
    const height=.955+.08*pat+.008*sin(time*2.1)
    palm.set(-.256*idle+(.58*sin(turn)-.032)*bend,
      .767*idle+height*bend,
      (.218+.04*sin(time*1.771))*idle+(.764*cos(turn)+.019*pat)*bend)
    wrist.set(-.471-1.052*bend,.091*idle,-.28-1.283*bend,'ZXY')
    reach(0,palm,dip.setFromEuler(wrist))
    hand.knuckle.bone.rotation.z=.194+.247*idle
    hand.tips.bone.rotation.z=.255+.212*idle
  }
}

/** One hand rests over the other in front of the walking dress. A small
 * adjustment of the grip shades the movement of the shoulders. */
export function foldedHands(pose:Rig){
  const reach=reaching(pose)
  const {sides,pelvis,spine,chest}=pose
  const shoulder=new T.Quaternion(),turn=new T.Quaternion(),wrist=new T.Euler()
  const origin=new T.Vector3(),hand=new T.Vector3()
  return function hold(time:number,converse:number){
    const shift=.018*sin(time*1.683)
    shoulder.copy(pelvis.bone.quaternion)
    origin.copy(spine.bone.position).applyQuaternion(shoulder).add(pelvis.bone.position)
    shoulder.multiply(spine.bone.quaternion).multiply(chest.bone.quaternion)
    for(const [i,{s,knuckle,tips}] of sides.entries()){
      const gesture=s*converse>0?smooth(abs(converse),.26,.981):0
      hand.set(-s*.013+shift+s*gesture*.183,.028+.026*s+.28*gesture,.267+.018*s+.104*gesture)
      hand.applyQuaternion(shoulder).add(origin)
      wrist.set(-.913-.43*gesture,-s*(.918-.531*gesture),-s*(.681-.545*gesture),'YXZ')
      reach(i,hand,turn.setFromEuler(wrist).premultiply(shoulder))
      knuckle.bone.rotation.z=-s*(.234+.148*sin(time*1.3+s))
      tips.bone.rotation.z=-s*.266
    }
  }
}

/** Let the weight pull the arm down. The load swings around the wicker
 * handle under gravity, with a shorter arc when held high by the elbow. */
export function marketBasket(pose:Rig,high:boolean){
  const reach=reaching(pose)
  const {pelvis,sides}=pose
  const {parcel,knuckle,tips}=sides[1]
  const target=new T.Vector3(),wrist=new T.Euler(),grip=new T.Quaternion()
  const handle=new T.Vector3(-.018,-.016,0)
  const anchor=parcel.bone.position.clone().add(new T.Vector3(-.024,-.007,.003))
  const pendulum=spring(1.087,.531),lateral=spring(1.121,.684)
  return (time:number,phase:number,walk:number,bank:number,dt:number)=>{
    const adjust=.015*sin(time*1.77)
    const advance=walk*cos(phase-.54)
    const height=high?.051:-.053
    const x=high?.207:.361
    const z=(high?.444:.372)+.018*advance+adjust
    target.set(x-.024*advance-.011*bank,height+.009*sin(2*phase)*walk,z)
    target.add(pelvis.bone.position)
    const yaw=-Math.atan2(z,x)
    wrist.set(-.171,yaw,high?1.13:.693,'YXZ')
    reach(1,target,grip.setFromEuler(wrist))
    knuckle.bone.rotation.z=-.307
    tips.bone.rotation.z=-.332
    const along=pendulum((high?.107:.163)*advance-.034,dt)
    const roll=lateral(.143*bank-.038*advance+.011,dt)
    parcel.bone.quaternion.setFromEuler(wrist.set(along,yaw,roll,'YXZ')).premultiply(grip.invert())
    parcel.bone.position.copy(handle).applyQuaternion(parcel.bone.quaternion).negate().add(anchor)
  }
}

/** In a low arm swing the fingers brush the wide, gathered skirt. Check
 * their position in the frame of the hips and let the elbow yield as
 * the hand comes alongside. A hand forward of the apron swings freely. */
export function skirtEdge({pelvis,spine,chest,sides}:Rig){
  const palm=new T.Vector3()
  const chains=sides.map(({tips,knuckle,hand,elbow,shoulder})=>
    [tips,knuckle,hand,elbow,shoulder,chest,spine])
  return function clear(i:number){
    const {s,shoulder,elbow,hand}=sides[i]
    palm.set(-s*.026,-.049,-.004)
    for(const joint of chains[i]){
      palm.applyQuaternion(joint.bone.quaternion).add(joint.bone.position)
    }
    const height=palm.y+pelvis.position.y
    const radius=.305+.311*(.738-height)
    const gap=radius-Math.hypot(palm.x,palm.z+.011)
    const out=s*.5*(gap+sqrt(gap*gap+.000379))
    shoulder.bone.rotation.z+=out*.996
    elbow.bone.rotation.z+=out*.861
    hand.bone.rotation.z+=out*1.974
  }
}
