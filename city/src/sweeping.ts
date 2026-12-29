import * as T from 'three'
import type {armature} from './costume'
import {reaching} from './handwork'
import {footingPose} from './posture'
import {besom} from './besom'
import {sweepMotion} from './sweepMotion'
import {sweepings} from './doorstep'

export {sweepMotion}

const {sin,cos,sqrt,PI}=Math
const {smoothstep}=T.MathUtils

export function sweeping(root:T.Group,pose:ReturnType<typeof armature>){
  const broom=besom(root),grasp=reaching(pose),plant=footingPose(pose)
  const stir=sweepings(root)
  const {pelvis,spine,chest,head,sides}=pose
  const axis=new T.Vector3(),hand=new T.Vector3()
  const grip=new T.Quaternion(),wrist=new T.Euler()
  return (time:number)=>{
    const motion=sweepMotion(time)
    stir(motion)
    const {x,z,lift,load,rest}=motion
    const reach=smoothstep(x,-.115,.634)
    const breath=sin(time*2.39)
    const lean=.159+.153*reach+.057*load-.094*rest+.009*breath
    const turn=reach-.57
    // Work across the front foot, easing back on the heel to catch
    // breath. The bent knee carries the front of the apron forward.
    pelvis.bone.position.set(.079*turn,.909-.017*load+.011*rest,-.032+.018*reach)
    pelvis.bone.rotation.set(.013*load,.109*turn,-.022*turn)
    spine.bone.rotation.set(lean,.194*turn-.067+.108*rest,-.107*turn)
    chest.bone.rotation.set(.064+.034*load-.026*rest,.223*turn-.107+.162*rest-.075*reach,.054*load)
    head.bone.rotation.set(.52-.44*rest-.073*reach+.021*breath,
      .227+.204*reach+.041*sin(3.41*time)+.714*rest,-.075*turn+.027*cos(2.83*time))
    for(const [i,{s,hem,train}] of sides.entries()){
      plant(i,s*.139,.093,s*.094,0,.219*s,1)
      hem.bone.rotation.set(-.053-.029*reach-(i===1?.037*load:0),0,-.076*turn+.019*load)
      train.bone.rotation.set(.034,0,-.047*turn)
    }

    // The upper hand guides the pole. The lower hand pulls, then slides
    // up the shaft as she stands the broom on its tips to look up the street.
    const high=1.314+.062*reach-.25*lift+.021*rest
    const dx=-.044+.042*reach+.061*rest-x,dz=.381+.039*reach-.011*rest-z
    axis.set(dx,sqrt(high*high-dx*dx-dz*dz),dz).normalize()
    const pole=broom(axis,motion)
    for(const [i,{s}] of sides.entries()){
      const height=i===0?high:1.012+.137*reach+.111*rest+.018*load
      const yaw=i===0?.63-.308*reach:-.576-.236*reach
      grip.setFromEuler(wrist.set(-PI/2,yaw,0,'YXZ')).premultiply(pole.quaternion)
      hand.set(s*.019,-.051,0).applyQuaternion(grip).addScaledVector(axis,height).add(pole.position)
      grasp(i,hand,grip)
    }
  }
}
