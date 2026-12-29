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
export function marketPose(pose:Rig,stoop:boolean,seed:number,carrying:boolean){
  const aim=reaching(pose)
  const {head,chest,spine,pelvis}=pose
  const side=carrying?0:seed%2
  const turn=new T.Quaternion(),hand=new T.Vector3(),wrist=new T.Euler()
  const tempo=.113+.006*(seed%5)
  return function trade(t:number,reply:number,look:number){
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
    head.bone.rotation.x=stoop?-.237+.297*lean:.26+.069*weight-.258*lift-.31*reply
    head.bone.rotation.y=T.MathUtils.lerp(.097*direction+.109*across,look,reply)
    if(stoop){
      pelvis.bone.position.z=-.106
      pelvis.bone.position.y=.824-.041*lean
    }
    for(const [i,arm] of pose.sides.entries()){
      // Only the free hand can reach across the counter.
      if(carrying&&i===1)continue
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
      hand.set(-s*.013+shift+s*gesture*.183,.028+.033*s+.227*gesture,.267+.018*s+.104*gesture)
      hand.applyQuaternion(shoulder).add(origin)
      wrist.set(-1.327-.618*gesture,-s*(.644-.311*gesture),-s*(.479-.363*gesture),'YXZ')
      reach(i,hand,turn.setFromEuler(wrist).premultiply(shoulder))
      knuckle.bone.rotation.z=-s*(.234+.148*sin(time*1.3+s))
      tips.bone.rotation.z=-s*.266
    }
  }
}

/** A hand at the waist or a pair clasped behind the coat. Keep the
 * contact in the frame of the pelvis as the shoulders turn above it. */
export function atEase(pose:Rig,dress:boolean){
  const reach=reaching(pose)
  const hip=pose.pelvis.bone
  const hand=new T.Vector3(),wrist=new T.Euler(),grip=new T.Quaternion()
  // Both syllables of the spoken greeting belong to the same bow.
  let greeted=-Infinity
  return (time:number,address=0)=>{
    if(address>0&&(time-greeted>1.2||time<greeted))greeted=time
    const age=time-greeted
    if(age>=0&&age<1){
      const bow=smooth(age,0,.332)*(1-smooth(age,.398,.964))
      pose.spine.bone.rotation.x+=.068*bow
      pose.chest.bone.rotation.x+=.048*bow
      pose.head.bone.rotation.x+=.151*bow
      pose.head.bone.rotation.z-=.043*bow
    }
    const shift=.009*sin(time*1.67)
    for(const [i,{s,knuckle,tips}] of pose.sides.entries()){
      if(dress){
        if(s<0)continue
        hand.set(.144,.119+shift,.112)
        wrist.set(-.143,.74,-1.013,'YXZ')
      }else{
        hand.set(-s*.013+shift,.097+.028*s,-.193-.021*s)
        wrist.set(.237,.308*s,-s*.978,'ZXY')
      }
      hand.applyQuaternion(hip.quaternion).add(hip.position)
      reach(i,hand,grip.setFromEuler(wrist).premultiply(hip.quaternion))
      knuckle.bone.rotation.z=-s*(dress?.18:.317)
      tips.bone.rotation.z=-s*.252
    }
  }
}

/** Let the weight pull the arm down. The load swings around the wicker
 * handle under gravity, with a shorter arc when held high by the elbow. */
export function marketBasket(pose:Rig,high:boolean,steady:boolean){
  const reach=reaching(pose)
  const {pelvis,sides}=pose
  const {parcel,knuckle,tips}=sides[1]
  const target=new T.Vector3(),wrist=new T.Euler(),grip=new T.Quaternion()
  const handle=new T.Vector3(-.018,-.016,0)
  const arc=new T.Vector3()
  const anchor=parcel.bone.position.clone().add(new T.Vector3(-.024,-.007,.003))
  const pendulum=spring(1.087,.531),lateral=spring(1.121,.684),elbow=spring(1.72,.736)
  return (time:number,phase:number,walk:number,bank:number,dt:number,exchange:number)=>{
    const adjust=.015*sin(time*1.77)
    const advance=walk*cos(phase-.54)
    const both=steady&&high&&!exchange
    // Take the load up towards the waist, then let the arm lengthen
    // again. The wrist leads the swing and the willow follows behind.
    const age=(time+.414*sin(.776*time))%8.78
    const lift=smooth(age,1.411,2.035)*(1-smooth(age,3.349,4.501))
    const hold=elbow(walk*Math.max(lift,smooth(abs(exchange),.43,.93)),dt)
    const low=high?0:walk
    const height=(both?.108:high?.051:-.053)+.021*walk+(high?.061:.125)*hold
    const x=(both?.035:high?.207:.361)+.049*low-(high?.041:.108)*hold
    const z=(high?.444+.024*walk:.372-.069*walk)+(high?.009:.098)*hold+adjust
    const stride=advance*(1-.63*hold)
    target.set(x+(.06*low-.024)*stride-.011*bank,height+.013*sin(2*phase)*walk,z+(high?.024:-.063)*stride)
    target.add(pelvis.bone.position)
    const yaw=-Math.atan2(z,x)
    wrist.set(-.171-.326*hold,yaw-.104*hold,(high?1.13:.693)+.189*hold,'YXZ')
    reach(1,target,grip.setFromEuler(wrist))
    knuckle.bone.rotation.z=-.307
    tips.bone.rotation.z=-.332
    const along=pendulum((high?.107:.252)*stride-.034-.057*hold,dt)
    const roll=lateral(.143*bank-.062*stride+.011,dt)
    parcel.bone.quaternion.setFromEuler(wrist.set(along,yaw,roll,'YXZ'))
    if(both)target.add(arc.set(0,-.022,.081).applyQuaternion(parcel.bone.quaternion))
    parcel.bone.quaternion.premultiply(grip.invert())
    parcel.bone.position.copy(handle).applyQuaternion(parcel.bone.quaternion).negate().add(anchor)
    if(both){
      // The second hand catches the far side of the curved willow handle.
      reach(0,target,grip.setFromEuler(wrist.set(-.17,1.84,-1.13,'YXZ')))
      sides[0].knuckle.bone.rotation.z=.316
      sides[0].tips.bone.rotation.z=.333
    }
    return both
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
    const radius=.305+.311*(.738-height)+.251*(sides[i].hem.bone.scale.x-1)
    const gap=radius-Math.hypot(palm.x,palm.z+.011)
    const out=s*.5*(gap+sqrt(gap*gap+.000379))
    shoulder.bone.rotation.z+=out*.996
    elbow.bone.rotation.z+=out*.861
    hand.bone.rotation.z+=out*1.974
  }
}

/** The first finger leads a gesture. The little finger folds a little
 * sooner, and the thumb turns inward when closing around a handle. */
export function shapeFingers({sides}:Rig,carry:boolean,driver:boolean){
  const bend=[.733,.92,1.037,1.133]
  return function flex(t:number,emphasis:number,reply:number,both=false){
    for(const {s,knuckle,tips,digits,thumb,pad} of sides){
      const grasp=driver||carry&&(s>0||both)
      const curl=grasp?.96:-s*knuckle.bone.rotation.z
      const end=grasp?1.06:-s*tips.bone.rotation.z
      const active=grasp?0:reply*s>0?abs(reply):s<0?emphasis:0
      const closed=smooth(curl,.52,.946)
      const offer=active*(.61+.28*sin(3.83*t))
      for(const [i,{base,hinge,nail}] of digits.entries()){
        const ease=sin(t*1.561+.89*i+s)
        const opening=(i===0?offer:i===1?.36*offer:0)
        const fold=clamp(bend[i]*(1.-opening)+.059*ease,.21,1.2)
        const amount=fold*(1-closed)+closed
        const reach=1.42-i
        base.bone.rotation.set(reach*(.043-.081*offer),0,-s*curl*amount)
        hinge.bone.rotation.z=-s*amount*end
        nail.bone.rotation.z=-s*amount*(.039+.45*end)
      }
      thumb.bone.rotation.set(.142+.152*closed-.213*offer,.134*s*closed,-s*(.047+.124*closed))
      pad.bone.rotation.set(.127+.107*closed-.117*offer,0,-s*(.119+.26*closed))
    }
  }
}

/** Thumb hooked behind the walking bag's shoulder strap. The strap follows
 * the coat fronts, so the fingers stay with them when the torso turns. */
export function sling(pose:Rig){
  const reach=reaching(pose)
  const {pelvis,spine,chest,bag,sides}=pose
  const p=new T.Vector3(),v=new T.Vector3(),q=new T.Quaternion(),w=new T.Quaternion()
  const x=new T.Vector3(.05,.024,-.999).normalize()
  const y=new T.Vector3(-.84,-.53,0).normalize()
  const z=new T.Vector3().crossVectors(x,y).normalize()
  y.crossVectors(z,x)
  const grasp=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
  const touch=new T.Quaternion().setFromEuler(new T.Euler(.59,-.41,.349))
  const saved=Array.from({length:5},()=>new T.Quaternion())
  const joints=sides.map(({shoulder,elbow,hand,knuckle,tips})=>[shoulder,elbow,hand,knuckle,tips])
  const fingers=[.438,.495]
  const thumb=[.381,.41]
  const hold=spring(1.43,.876),lift=spring(1.85,.85)
  let starting=true

  function arm(i:number,grip:T.Quaternion,amount:number,bend:number[]){
    if(amount<.001)return
    for(const [j,{bone}] of joints[i].entries())saved[j].copy(bone.quaternion)
    reach(i,p,w.copy(q).multiply(grip))
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*bend[0]
    tips.bone.rotation.z=-s*bend[1]
    for(const [j,{bone}] of joints[i].entries())bone.quaternion.copy(saved[j].slerp(bone.quaternion,amount))
  }

  return function adjust(time:number,idle:number,dt:number,protect:number){
    const t=(time+.186*sin(time*1.126)+.625*sin(time*.15))%34.142
    const leading=1-smooth(t,2.63,3.54)+smooth(t,32.28,33.36)
    const catchUp=smooth(t,16.14,16.94)*(1-smooth(t,19.36,20.23))
    const across=smooth(t,3.24,4.01)*(1-smooth(t,7.49,8.36))
               +smooth(t,25.13,26.01)*(1-smooth(t,27.26,27.93))
    // Preserve momentum for the first step away from a stop.
    const delta=starting?1:dt
    starting=false
    // Steady the leather bag when passing someone on the left.
    const support=clamp(hold(.94*idle*(leading+catchUp)+.86*protect,delta),0,1)
    const pull=clamp(lift(idle*across,delta),0,1)
    // The hand takes some of the weight off the strap. Release it
    // gradually over the first stride, before the free swing resumes.
    bag.bone.position.y+=.019*pull+.011*support
    bag.bone.rotation.z+=.044*support-.061*pull
    q.copy(pelvis.bone.quaternion)
    p.copy(pelvis.bone.position).add(v.copy(bag.bone.position).applyQuaternion(q))
    q.multiply(bag.bone.quaternion)
    p.add(v.set(.291,.943+.007*sin(2.139*time),-.141).sub(bag.position).applyQuaternion(q))
    arm(1,touch,support,thumb)
    q.copy(pelvis.bone.quaternion)
    p.copy(pelvis.bone.position).add(v.copy(spine.bone.position).applyQuaternion(q))
    q.multiply(spine.bone.quaternion)
    p.add(v.copy(chest.bone.position).applyQuaternion(q))
    q.multiply(chest.bone.quaternion)
    const tug=.006*sin(2.17*t)
    p.add(v.set(-.047-tug,1.321+tug,.19).sub(chest.position).applyQuaternion(q))
    arm(0,grasp,pull,fingers)
  }
}

export type Meeting={id:number;p:P;ground:number;eye:number}

/** A brief, mutual look, then return attention to the street. Keep one
 * subject even when passing a group so the gaze never snaps between them. */
export function passerBy({head,chest,spine,pelvis}:Rig,root:T.Group){
  let focus:number|undefined
  let start=0,next=0,last=0,nextNod=0,nextDog=0,nod=false
  const glance=spring(2.117,.823),incline=spring(2.22,.862)

  return function look(time:number,pace:number,dt:number,near:readonly Meeting[]){
    if(abs(time-last)>1.25){
      focus=undefined
      next=nextNod=nextDog=0
    }
    last=time
    const {x,y,z}=root.position
    let best=5.1,angle=0,pitch=0
    let neighbour:Meeting|undefined
    if(pace<2.1&&(focus!==undefined||time>=next)){
      for(const actor of near){
        if((focus!==undefined&&focus!==actor.id)||abs(y-actor.ground)>.8)continue
        if(focus===undefined&&actor.id===-1&&time<nextDog)continue
        const dx=actor.p[0]-x,dz=actor.p[1]-z
        const direction=Math.atan2(dx,dz)-root.rotation.y
        const yaw=Math.atan2(sin(direction),cos(direction))
        const range=Math.hypot(dx,dz)
        const rating=range+.74*abs(yaw)
        if(rating>=best||abs(yaw)>(focus===undefined?1.08:1.55)||range<.69)continue
        best=rating
        angle=clamp(yaw,-1.07,1.07)
        pitch=Math.atan2(y+1.63-actor.ground-actor.eye,range)
        neighbour=actor
      }
    }
    if(focus===undefined&&neighbour){
      start=time
      focus=neighbour.id
      nod=focus>=0&&time>=nextNod
      if(nod)nextNod=time+12.6
      if(focus===-1)nextDog=time+14.768
      next=time+(focus<0?2.91:4.84)
    }
    const age=time-start
    const hold=focus===-1?1.561:1.214
    if(age>hold+.46||!neighbour)focus=undefined
    const weight=focus===undefined?0:smooth(age,0,.254)*(1-smooth(age,hold,hold+.39))
    const bow=nod?smooth(age,.176,.43)*(1-smooth(age,.43,.816)):0
    const turn=glance(.937*weight*angle,dt)
    const dip=incline(weight*(clamp(.718*pitch,-.231,.459)+.157*bow),dt)
    const upper=spine.bone.rotation.y+chest.bone.rotation.y+pelvis.bone.rotation.y
    spine.bone.rotation.y+=.141*turn
    chest.bone.rotation.y+=.137*turn
    head.bone.rotation.y=head.bone.rotation.y*(1-.82*weight)+.694*turn-.71*upper*weight
    head.bone.rotation.x+=.772*dip
    chest.bone.rotation.x+=.174*dip
    head.bone.rotation.z-=.051*turn
    return bow*weight
  }
}
