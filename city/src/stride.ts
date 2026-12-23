import * as T from 'three'
import gaits from '../assets/cast/gaits.json'
import {clamp} from './geometry'
import type {armature} from './costume'

type Rig=ReturnType<typeof armature>
type Channel=keyof typeof gaits.walk
type Sample=ReturnType<typeof motion>
const {sin,cos,min,max}=Math
const {lerp,smoothstep}=T.MathUtils
const count=gaits.walk.sway.length

/** Sample the averaged gait for this pace. Positive X is the left side.
 * Angles and lengths are packed in 1/10000 radians and metres. */
export function motion(phase:number,pace:number,run:number) {
  const position=count*phase
  const whole=Math.floor(position),f=position-whole
  const brisk=smoothstep(pace,.82,1.67)
  return function sample(key:Channel,side=1){
    const i=side<0?(whole+count/2)%count:whole
    const j=(i+1)%count
    const slow=gaits.stroll[key],walk=gaits.walk[key],fast=gaits.run[key]
    const amble=lerp(slow[i],slow[j],f)
    const stride=lerp(walk[i],walk[j],f)
    const sprint=lerp(fast[i],fast[j],f)
    return lerp(lerp(amble,stride,brisk),sprint,run)*.0001
  }
}

/** Heel, sole and toe describe a rigid shoe rolling across the street.
 * Use the measured swing on recovery, exact distance travelled under load. */
export function landing(sample:Sample,s:number,step:number,stride:number,run:number,dress:boolean){
  const pitch=clamp(sample('foot',s)*(.723+run*.07),-.33,1.38)
  const c=cos(pitch),k=sin(pitch)
  const height=max(.093*c-.052*k,.083*c+.188*k,.073*c+.198*k)
  const recovery=smoothstep(step,.528-.319*run,.679-.329*run)*(1-smoothstep(step,.92,1))
  const lift=height+max(.013,.094+sample('lift',s)*(1+.123*run)-height)*recovery
  const travel=sample('forward',s)*min(1.013,stride/(1.512+1.221*run))
  const pressure=smoothstep(step,0,.068)*(1-smoothstep(step,.431-.254*run,.58-.251*run))
  const sole=stride*(.243-.176*run-step)+.093*k+(pitch>0?.186:-.052)*(1-c)
  const z=lerp(travel,sole,pressure)
  const spacing=dress?.015:.021
  const width=max(.021,spacing+sample('track',s)*.914)
  const x=lerp(width*s+sample('sway'),s*(.071-.029*run),pressure)
  return {x,lift,z,pitch}
}

/** Retarget the directions of the humerus and forearm. The sleeves are
 * thicker than the motion capture rig, so the elbow clears the coat. */
export function carryingArms({pelvis,spine,chest,sides}:Rig,player:boolean,dress:boolean) {
  const base=sides.map(({elbow,hand})=>({
    upper:elbow.bone.position.clone().normalize(),
    forearm:hand.bone.position.clone().normalize(),
  }))
  const orientation=new T.Quaternion(),local=new T.Quaternion(),wrist=new T.Euler()
  const axis=new T.Vector3()
  function segment(pitch:number,spread:number) {
    return axis.set(sin(spread),-cos(pitch)*cos(spread),-sin(pitch)*cos(spread))
  }
  return function swing(i:number,sample:Sample,run:number,amount:number,weight:number) {
    const {upper,forearm}=base[i]
    const {s,shoulder,elbow,hand}=sides[i]
    const arc=sample('upper',s)*amount
    const bend=min(arc-.306,sample('lower',s)*amount)
    const room=player&&s>0?smoothstep(arc,.08,.473):0
    const upperOut=(.208+(dress?.061:0)+.529*sample('upperOut',s)+.092*room)*s
    const lowerOut=(.031+sample('lowerOut',s)*.91+.079*room)*s
    orientation.setFromUnitVectors(upper,segment(arc,upperOut))
    local.copy(pelvis.bone.quaternion).multiply(spine.bone.quaternion).multiply(chest.bone.quaternion)
    shoulder.bone.quaternion.slerp(local.invert().multiply(orientation),weight)
    const direction=segment(bend,lowerOut).applyQuaternion(local.copy(orientation).invert())
    local.setFromUnitVectors(forearm,direction)
    elbow.bone.quaternion.slerp(local,weight)
    orientation.multiply(local)
    wrist.set(.822*bend+.051,-s*(.173+.158*run),s*(.057+.071*run),'YXZ')
    hand.bone.quaternion.slerp(local.setFromEuler(wrist).premultiply(orientation.invert()),weight)
  }
}

/** Integrate a damped rotation exactly over dt. Cloth can trail a change of
 * direction, while the knee and the heel are hard stops on the return. */
export function spring(frequency:number,damping:number) {
  const w=2*Math.PI*frequency
  const drag=w*damping,angle=Math.sqrt(w*w-drag*drag)
  let value=0,velocity=0
  return (goal:number,dt:number)=>{
    const x=value-goal,c=cos(angle*dt),k=sin(angle*dt)/angle
    const decay=Math.exp(-drag*dt)
    value=goal+decay*(c*x+k*(velocity+drag*x))
    velocity=decay*(c*velocity-k*(drag*velocity+w*w*x))
    return value
  }
}

/** Heavy wool follows the hips, with a much longer arc at a skirt's hem.
 * The satchel's sling anchors it to the left hip. */
export function drape({sides,bag,pelvis}:Rig,dress:boolean,player:boolean) {
  const laps=sides.map(()=>({front:spring(dress?2.36:3.85,.645),back:spring(dress?2.26:3.12,.698)}))
  const leather=spring(2.36,.588),turn=spring(2.068,.669),bounce=spring(2.421,.59)
  return function settle(phase:number,walk:number,run:number,bank:number,t:number,dt:number){
    const breeze=.56*sin(t*2.35)+.34*sin(t*3.23)
    for(const [i,{s,hip,hem,train}] of sides.entries()){
      const {front,back}=laps[i]
      const side=s*walk
      const knee=max(0,-hip.bone.rotation.x)
      const heel=max(0,hip.bone.rotation.x)
      const billow=.037*breeze+.075*side*sin(phase-.61)-.149*bank
      const leading=(dress?.482:.963)*knee
      const trailing=(dress?.47:.711)*heel
      const fold=front(leading+.046*walk-.093*billow,dt)
      const slip=back(trailing+(.095+.118*run)*walk+.145*billow,dt)
      hem.bone.rotation.x=-max(leading+.024*walk,fold)
      train.bone.rotation.x=max(.022,trailing+.016,slip)
      const kneeOut=dress?0:max(0,s*hip.bone.rotation.z-.027)
      hem.bone.rotation.z=s*(.012+.027*walk+.042*run+kneeOut)+billow*.27
      train.bone.rotation.z=s*(.015+.009*walk+.046*run+.423*kneeOut)+billow*.54
      train.bone.rotation.y=.034*side*sin(phase-.44)+.026*breeze
    }
    if(!player)return
    const drag=max(sides[1].train.bone.rotation.x,sides[0].train.bone.rotation.x*.64)
    const swing=leather(drag,dt)
    const lap=turn(pelvis.bone.rotation.y+.221*bank,dt)
    const lift=bounce(pelvis.bone.position.y-.916,dt)
    const kick=clamp(lift+.916-pelvis.bone.position.y,-.038,.052)
    bag.bone.rotation.set(.052+.43*drag+.16*swing+.73*kick,-.41*lap,.46*lap-.09*swing)
    bag.bone.position.x=bag.position.x-pelvis.position.x+.018*lap
    bag.bone.position.y=bag.position.y-pelvis.position.y+.683*kick+.022*swing
    bag.bone.position.z=bag.position.z-pelvis.position.z-.017-.079*drag-.014*swing-.037*run
  }
}
