import type {Group} from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {dist,type P} from '../geometry'
import {shapeFingers} from '../posture'
import {marketAngle,marketAxis} from '../ulfeldt'
import {under} from '../wain'

// Berner p. 157, in the corrected view. The crown of the head points
// along the step to the left, the right arm falls over the outer edge.
export function sleeper(parent:Group){
  const rest=new Activity('En sovende Mand')
  const {actor,detail,pose,face}=dressed(24)
  const {pelvis,spine,chest,head,sides}=pose
  const p=marketAxis.point(0,-1.093)
  rest.position.set(...marketAxis.pos(0,.437,-1.017))
  rest.rotation.y=-marketAngle
  under(rest,0,0,2.104,.213)
  actor.position.set(.826,.177,.076)
  actor.rotation.set(-Math.PI/2,Math.PI/2,0,'YXZ')
  actor.scale.setScalar(.942)
  rest.add(actor)
  parent.add(rest)

  // Roll the left shoulder against the stone and bring the inside knee
  // over the other. The ledge is only 21.5 cm deep at the hip.
  const [right,left]=sides
  pelvis.bone.rotation.set(.018,-.34,.028)
  spine.bone.rotation.set(.06,-.275,.076)
  right.hip.bone.rotation.set(.094,.387,.139)
  right.knee.bone.rotation.set(-.063,.013,.017)
  right.shoe.bone.rotation.set(-.122,.136,-.014)
  left.hip.bone.rotation.set(-.181,.338,-.175)
  left.knee.bone.rotation.set(.427,0,-.026)
  left.shoe.bone.rotation.set(.197,.48,0)
  right.hem.bone.rotation.set(-.241,.28,.051)
  right.train.bone.rotation.set(-.074,.233,.138)
  left.hem.bone.rotation.set(-.238,.391,-.073)
  left.train.bone.rotation.set(-.144,.181,-.172)

  right.shoulder.bone.rotation.set(.119,.204,.207)
  right.elbow.bone.rotation.set(1.12,-.33,-.414)
  right.hand.bone.rotation.set(-.311,-.162,-.298)
  left.shoulder.bone.rotation.set(-.199,-.315,-.01)
  left.elbow.bone.rotation.set(-.421,-.127,-.966)
  left.hand.bone.rotation.set(-.062,-.181,-.607)
  for(const {s,knuckle,tips,hem,train} of sides){
    // Bunch the coat tails between the thighs and the riser.
    hem.bone.scale.set(.724,.66,.774)
    train.bone.scale.copy(hem.bone.scale)
    knuckle.bone.rotation.z=-s*.287
    tips.bone.rotation.z=-s*.413
  }
  shapeFingers(pose,false,false)(0,0,0)
  // Hold the blink at full closure, including a late portrait swap.
  if(face.morphTargetInfluences)face.morphTargetInfluences[0]=1

  return (time:number,eye:P)=>{
    const d=dist(eye,p)
    rest.visible=d<64
    if(!rest.visible)return
    detail(d)
    const breath=Math.sin(time*1.387)
    chest.bone.rotation.set(-.398+.008*breath,-.148,-.045)
    head.bone.rotation.set(.298-.012*breath,.159+.03*Math.sin(.53*time),.011)
  }
}
