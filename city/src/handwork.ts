import * as T from 'three'
import type {armature} from './costume'
import {Batch,frame,clamp} from './geometry'
import {rod} from './moulding'
import {timber} from './siding'

const toolWood=timber.clone()
// Keep the base shader independent of the order in which the player's
// route first encounters each tool and the timber porters.
const woodGrain=timber.onBeforeCompile
toolWood.onBeforeCompile=woodGrain
toolWood.userData.actor=true

type Rig=ReturnType<typeof armature>
const up=new T.Vector3(0,1,0),ahead=new T.Vector3(0,0,1)

/**
 * Solve both arms in the clothed figure's coordinates. The palm is offset
 * from the wrist. The elbows have separate outward/downward bend guides.
 */
export function reaching(pose:Rig){
  const reach=new T.Vector3(),guide=new T.Vector3(),point=new T.Vector3()
  const bone=new T.Vector3(),q=new T.Quaternion(),world=new T.Quaternion(),grip=new T.Quaternion()
  const arms=pose.sides.map(limb=>{
    const {s,elbow,hand}=limb
    return {...limb,
      upper:elbow.bone.position.clone().normalize(),lower:hand.bone.position.clone().normalize(),
      a:elbow.bone.position.length(),b:hand.bone.position.length(),
      palm:new T.Vector3(-s*.024,-.104,-.009)}
  })
  const shoulderAt=new T.Vector3(),relative=new T.Quaternion()
  return function grasp(i:number,hold:T.Vector3,along:T.Vector3|T.Quaternion=up){
    const {shoulder,elbow,hand,s,a,b,palm,upper,lower,knuckle,tips}=arms[i]
    const {pelvis,spine,chest}=pose
    relative.copy(pelvis.bone.quaternion)
    shoulderAt.copy(pelvis.bone.position)
    for(const j of [spine,chest,shoulder]){
      shoulderAt.add(bone.copy(j.bone.position).applyQuaternion(relative))
      if(j!==shoulder)relative.multiply(j.bone.quaternion)
    }
    if(along instanceof T.Quaternion)grip.copy(along)
    else grip.setFromUnitVectors(ahead,along)
    point.copy(hold).sub(bone.copy(palm).applyQuaternion(grip)).sub(shoulderAt)
    const length=clamp(point.length(),Math.abs(b-a)+.003,a+b-.0004)
    reach.copy(point).normalize()
    guide.set(s*.498,-1,-.45)
    guide.addScaledVector(reach,-reach.dot(guide)).normalize()
    const offset=(length*length+a*a-b*b)/(2*length)
    bone.copy(reach).multiplyScalar(offset).addScaledVector(guide,Math.sqrt(Math.max(0,a*a-offset*offset)))
    point.sub(bone)
    // Keep the forearm's twist local to the already turned upper arm.
    world.setFromUnitVectors(upper,bone.normalize())
    shoulder.bone.quaternion.copy(relative.invert()).multiply(world)
    const v=point.applyQuaternion(q.copy(world).invert()).normalize()
    elbow.bone.quaternion.setFromUnitVectors(lower,v)
    world.multiply(elbow.bone.quaternion)
    hand.bone.quaternion.copy(world.invert()).multiply(grip)
    knuckle.bone.rotation.z=-s*.9
    tips.bone.rotation.z=-s*.97
  }
}

// A long wooden mash paddle, with a flattened blade beneath the surface.
function paddle(parent:T.Group){
  const b=new Batch()
  const local=frame([0,0],1,0)
  rod(b,0x966434,[0,-.726,0],[0,.349,0],.024,12)
  b.box(0x714931,local,0,-.753,0,.142,.258,.039)
  b.post(0x916939,[0,0],.337,.38,.027,.014,12)
  const p=b.mesh(parent,toolWood)!
  p.layers.enable(1)
  return p
}

export function brewWork(root:T.Group,pose:Rig){
  const handle=paddleModel.clone()
  root.add(handle)
  const hands=reaching(pose)
  const axis=new T.Vector3(),hold=new T.Vector3()
  return function work(t:number){
    const turn=t*1.72+.184*Math.sin(t*.72)
    const u=Math.sin(turn),v=Math.cos(turn)
    const lift=.034*Math.sin(t*.859)
    pose.spine.bone.rotation.set(.249+.101*v,-.148*u,.054*u)
    pose.chest.bone.rotation.set(.038,.073-.094*u,.008)
    pose.head.bone.rotation.x=.313+.164*Math.sin(t*.632)
    handle.position.set(.126*u,1.176+lift,.548+.088*v)
    axis.set(.112-.149*u,.906,-.424-.168*v).normalize()
    handle.quaternion.setFromUnitVectors(up,axis)
    for(const i of [0,1]){
      hold.copy(handle.position).addScaledVector(axis,i===1?.238:-.048)
      hands(i,hold,axis)
    }
  }
}

/** Pose the driver relative to the seat and share the grip positions with
 * the reins. The rail and the footboard are at different heights. */
export function driveTeam(pose:Rig){
  const reach=reaching(pose)
  const hands=[new T.Vector3(),new T.Vector3()]
  const axis=new T.Vector3(0,.989,.15).normalize()
  function sit(time:number,rock:number,steer:number){
    const t=time
    pose.pelvis.bone.position.y=.937
    pose.spine.bone.rotation.set(.134+.039*rock,.041*Math.sin(.82*t)+steer*.292,.023*Math.sin(t*1.065))
    pose.chest.bone.rotation.set(.019*Math.cos(2.36*t),.013,.003)
    pose.head.bone.rotation.x=-.063-.027*rock+.045*Math.sin(t*1.363)
    pose.head.bone.rotation.y=.157*Math.sin(t*.631)+steer*.62
    for(const [i,{s}] of pose.sides.entries()){
      hands[i].set(s*.145,1.128+.056*i+.018*Math.sin(t*2.83+s)+rock*.019,.564+.022*Math.sin(t*2.72+s)+s*steer*.193)
      reach(i,hands[i],axis)
    }
  }
  return {hands,sit}
}

function plank(root:T.Group){
  const b=new Batch()
  const f=frame([0,0],0,1)
  b.box(0xbc9261,f,-.196,.00,0,2.792,.074,.148)
  for(const s of [-1,1])b.box(0xc9a176,f,-.196+s*1.396,0,0,.008,.072,.146)
  const sawn=toolWood.clone()
  sawn.userData.actor=true
  sawn.onBeforeCompile=(shader,renderer)=>{
    woodGrain.call(sawn,shader,renderer)
    shader.vertexShader=shader.vertexShader.replace('vMapUv=flatPoint*.5;',`
      vMapUv=vec2(abs(normal.y)>.82 ? position.x : position.y,position.z)*.65+vec2(.159,.41);
    `)
  }
  const board=b.mesh(root,sawn)!
  board.layers.enable(1)
  return board
}

// Share geometry and shader variants as workers come into view. The
// templates also let the renderer prepare the tools before the first walk.
export const handTools=new T.Group()
const paddleModel=paddle(handTools)
const plankModel=plank(handTools)

/** One shoulder carries the board. Follow its motion through the full
 * torso chain so that the timber cannot slide off during a stride. */
export function carryTimber(root:T.Group,pose:Rig){
  const board=plankModel.clone()
  root.add(board)
  const hand=reaching(pose)
  const temp=new T.Vector3(),rotation=new T.Quaternion(),wrist=new T.Quaternion()
  const grip=new T.Quaternion().setFromEuler(new T.Euler(Math.PI,.051,.157))
  return function carry(t:number){
    const {pelvis,spine,chest,head}=pose
    head.bone.rotation.z+=.116
    chest.bone.rotation.z-=.067
    rotation.copy(pelvis.bone.quaternion)
    board.position.copy(pelvis.bone.position)
    for(const j of [spine,chest,pose.sides[1].shoulder]){
      board.position.add(temp.copy(j.bone.position).applyQuaternion(rotation))
      if(j!==pose.sides[1].shoulder)rotation.multiply(j.bone.quaternion)
    }
    board.position.add(temp.set(.009,.096,.008).applyQuaternion(rotation))
    board.rotation.set(-.085+.028*Math.sin(t*4.44),-.071+.026*Math.sin(t*2.274),-.042)
    temp.set(.078,.039,.356).applyQuaternion(board.quaternion).add(board.position)
    hand(1,temp,wrist.multiplyQuaternions(board.quaternion,grip))
  }
}

// The stationary sentry rests his equipment on the paving. Each wrist
// stays in contact while his weight and gaze shift independently.
export function sentryPose(pose:Rig){
  const reach=reaching(pose)
  const grip=new T.Vector3(),axis=new T.Vector3(.0,1,-.027).normalize()
  return function stand(time:number){
    const shift=.009*Math.sin(time*.712)
    pose.pelvis.bone.position.x=0
    pose.pelvis.bone.position.y=.937
    pose.spine.bone.rotation.set(.013+.006*Math.cos(1.384*time),.001,shift)
    pose.chest.bone.rotation.y=.059+.018*Math.sin(.715*time)
    pose.head.bone.rotation.y+=.248*Math.sin(.493*time)-.031
    pose.head.bone.rotation.x+=.029
    reach(0,grip.set(.076,1.226,.298),axis)
    reach(1,grip.set(.123,1.074,.304),axis)
  }
}
