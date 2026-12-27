import * as T from 'three'
import type {armature} from '../costume'
import {Batch,frame} from '../geometry'
import {reaching} from '../handwork'
import {block} from './plan'

const {sin,cos,PI}=Math
const smooth=T.MathUtils.smoothstep

const period=7.622, duration=1.697

// Three strokes, then a pause to check how the lock falls.
export function combStroke(t:number){
  const cycle=(t%period)/duration,i=Math.floor(cycle)
  if(i<3&&cycle-i>=.069&&cycle-i<.186)return 3*Math.floor(t/period)+i
}

// The teeth point inwards. A long solid end gives the fingers purchase
// behind the working part of the comb.
function hornComb(root:T.Group){
  const b=new Batch(),f=frame([0,0],0,1)
  b.box(0xc49354,f,-.055,0,0,.222,.008,.013)
  b.box(0x83562d,f,-.109,0,-.008,.109,.009,.017)
  for(let i=0;i<22;i++){
    const u=(i-10.5)*.00493
    b.box(i%3?0xd4a564:0xd9b47b,f,u,0,-.021,.003,.006,.034)
  }
  const horn=new T.MeshStandardMaterial({vertexColors:true,roughness:.431})
  horn.userData.actor=true
  const comb=b.mesh(root,horn)!
  comb.name='Hornkam'
  comb.layers.enable(1)
  return comb
}

// X points towards the street, Z towards the block. The loose hair
// hangs on the street side, where the downward stroke is visible.
export function coiffure(root:T.Group,pose:ReturnType<typeof armature>){
  const comb=hornComb(root),grasp=reaching(pose)
  const {pelvis,spine,chest,head}=pose
  const palm=new T.Vector3(),hand=new T.Quaternion(),tilt=new T.Euler()
  const {reach,eye}=block
  return (time:number)=>{
    const t=time%period
    const cycle=t/duration
    const u=Math.min(1,cycle- Math.min(2,Math.floor(cycle)))
    const stroke=smooth(u,0,.634)*(1-smooth(u,.648,1))
    const lift=smooth(u,.589,.764)*(1-smooth(u,.825,.999))
    const study=smooth(t,5.095,5.879)*(1-smooth(t,6.873,period))
    const breath=sin(2.414*time)
    const bend=.117+.225*stroke-.074*study
    pelvis.bone.position.z=.006+.015*stroke
    spine.bone.rotation.set(bend,.074-.162*study,-.026*stroke)
    chest.bone.rotation.set(.053+.01*breath,.092*lift,.019*cos(1.468*time))
    head.bone.rotation.set(.424+.128*stroke-.13*study,.197-.238*study,-.054*study+.02*breath)
    // Keep the far hand at the temple when drawing the near tress out.
    palm.set(-.112,eye+.018+.008*breath,reach-.014+.011*study)
    grasp(0,palm,hand.setFromEuler(tilt.set(-1.463,.221,-.165,'YXZ')))
    comb.position.set(.131+.017*stroke+.098*lift+.079*study,
      eye+.04-.257*stroke+.021*lift-.041*study,
      reach-.022+.012*sin(2*PI*u)-.062*study)
    comb.rotation.set(.112-.215*stroke+.401*lift,.06*sin(time*1.72),-.116+.224*stroke+.426*study)
    palm.set(-.008,.014,-.103).applyQuaternion(comb.quaternion).add(comb.position)
    hand.setFromEuler(tilt.set(-1.46,-.142,.366,'YXZ')).premultiply(comb.quaternion)
    grasp(1,palm,hand)
  }
}
