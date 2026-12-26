import {Euler,Group,Quaternion,Vector3} from 'three'
import {dressed} from '../costume'
import {reaching} from '../handwork'
import {footingPose} from '../posture'
import {motion,landing} from '../stride'
import {under} from '../wain'

const {sin,min}=Math
// Overhand grip with fingertips curled below the horizontal bar.
const cross=new Quaternion().setFromEuler(new Euler(-.859,Math.PI*.5,0))

// The capstan bar and the saw handle must stay in the men's hands.
// The same skeleton as a street pedestrian is driven here from both
// ends of the tool. Coordinates are relative to the man's stance.
export function workman(parent:Group,id:number,dye:number,x:number,h:number,z:number,yaw=0){
  const {pose,actor,face,detail}=dressed(id,dye)
  const root=new Group()
  root.position.set(x,h,z)
  root.rotation.y=yaw
  root.add(actor)
  parent.add(root)
  under(root,0,0,.923,.867)
  const hand=reaching(pose),plant=footingPose(pose)
  const grip=new Vector3()
  const {head,pelvis,spine,chest,sides}=pose
  function poseAt(t:number,d:number,up:number,lean:number,hold:number,z:number,phase?:number){
    detail(d)
    const walk=phase!==undefined
    const sample=motion(phase??0,.912,0)
    const turn=walk?sample('yaw')*.821:.044*sin(2*t)
    const sway=walk?sample('sway'):sin(t*.72)*.021
    pelvis.bone.position.set(sway,up,-.026)
    pelvis.bone.rotation.set(.035,turn,-.27*sway)
    spine.bone.rotation.set(lean,-.728*turn,.051*sway)
    chest.bone.rotation.set(lean*.24,.021*sin(t*.61)-.31*turn,-.236*sway)
    head.bone.rotation.set(-lean*.447+.082*sin(t*1.019),.132*sin(t*.872)-turn*.37,-.021*sin(t))
    const weights=face.morphTargetInfluences
    if(weights&&face.visible){
      const blink=Math.abs(t%3.814-1.907)
      weights[0]=Math.max(0,1-blink/.101)
      weights[2]=.04+.13*min(1,lean+.32)*(.5+.5*sin(t*6.28))
      weights[3]=.27
    }
    for(const [i,{s,hem,train,hip}]of sides.entries()){
      if(phase!==undefined){
        const foot=landing(sample,s,(phase+(s<0?.5:0))%1,1.092,0,false)
        plant(i,foot.x,foot.lift,foot.z,foot.pitch,s*.078,1)
      }else plant(i,s*.176,.093,s*.147,0,s*.175,1)
      hem.bone.rotation.x=min(-.026,hip.bone.rotation.x*.74)
      train.bone.rotation.x=Math.max(.061,hip.bone.rotation.x*.739)
      hand(i,grip.set(s*.246,hold,z),cross)
    }
  }
  return poseAt
}
