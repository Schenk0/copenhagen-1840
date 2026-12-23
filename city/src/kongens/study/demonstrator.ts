import * as T from 'three'
import type {armature} from '../../costume'
import {reaching} from '../../handwork'

const {sin,cos}=Math

// Hold the sliding box by its clamping screw. The free hand describes
// the image on the screen before the instructor looks back at his pupil.
export function demonstrate(pose:ReturnType<typeof armature>){
  const reach=reaching(pose)
  const {pelvis,spine,chest,head,sides}=pose
  const palm=new T.Vector3(),hand=new T.Quaternion(),wrist=new T.Euler()
  return function point(time:number){
    const t=time+.156*sin(.739*time)
    const address=.5+.5*Math.tanh(3*sin(t*.812))
    const turn=.5+.5*Math.tanh(3*sin(t*.812+.48))
    const touch=.5-.5*Math.tanh(3*sin(t*.812+.272))
    const adjust=touch*sin(t*4.292)
    pelvis.bone.position.y=.932+.004*sin(1.75*t)
    spine.bone.rotation.set(.077+.072*touch,.061+.081*address,.016*cos(t))
    chest.bone.rotation.set(.051,.082+.167*address,-.016*sin(.7*t))
    head.bone.rotation.set(.071-.144*touch+.06*cos(2*t),.088+.814*turn,.07*sin(1.34*t))
    palm.set(-.257,1.435+.004*adjust,.478)
    reach(0,palm,hand.setFromEuler(wrist.set(-1.537+.147*adjust,-.119,-.48+.274*adjust)))
    const width=.5-.5*cos(1.47*t)
    palm.set(.187+.156*address,1.127+.172*width+.17*touch,.368+.213*touch)
    reach(1,palm,hand.setFromEuler(wrist.set(-1.788-.066*touch+.17*sin(1.53*t),.142+.135*address,.345+.197*width)))
    for(const [i,arm] of sides.entries()){
      arm.knuckle.bone.rotation.z=i===0?.728:-.208
      arm.tips.bone.rotation.z=i===0?.653:-.212
    }
  }
}
