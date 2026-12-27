import {Group,Vector3} from 'three'
import {Activity} from '../exercits/activity'
import {turn} from '../faelled/site'
import {floor} from '../faelled/yard'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import {dist,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {party} from './site'

const {sin,cos,PI}=Math
const stool=turn(party,.866,.794,1.054),centre=stool.point(0,0)

// The right hand keeps the loop of a little flared cup. Its near rim
// meets the lips as the head tips, then the gaze returns to the swing.
export function coffee(parent:Group){
  const guest=new Activity('En Kop i det Grønne')
  guest.position.set(stool.x,floor(stool),stool.z)
  guest.rotation.y=-Math.atan2(stool.dz,stool.dx)
  parent.add(guest)
  under(guest,0,.146,.894,1.272)
  const {pose,plant,grasp,expression}=performer(guest,3)
  const {pelvis,head,spine,chest}=pose,fingers=shapeFingers(pose,false,false)
  const cup=piece(guest,b=>{
    const pale=0xffebbb
    turnings(b,pale,unit,0,0,[[0,.03],[.01,.028],[.028,.044],[.069,.052],[.074,.05],[.069,.046],[.044,.041]],14)
    turnings(b,0x354c6d,unit,0,0,[[.057,.05],[.061,.051]],14)
    turnings(b,0x4a2d16,unit,0,0,[[.051,.045],[.051,0]],14)
    const handle=(a:number):V=>[-.042-.038*sin(a),.04+.024*cos(a),0]
    for(let i=0;i<8;i++)rod(b,pale,handle(i*PI/8),handle((i+1)*PI/8),.006)
  })
  const feet=pose.sides.map(({s})=>{
    const x=.129*s,z=.403+.076*s
    return {x,z,h:.093+floor(stool,x,-z)-floor(stool)}
  })
  const lip=new Vector3(),point=new Vector3()
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(eye,centre)
    guest.visible=d<64
    if(!guest.visible){last=-1;return}
    if(d>21&&last>=0&&time-last<(d>45?.094:.046))return
    last=time
    const t=(time+.316*sin(.41*time))%12.614
    const lift=smooth(t,1.134,2.526)-smooth(t,4.117,5.483)
    const taste=smooth(t,2.532,3.396)-smooth(t,3.511,4.109)
    const watch=1-lift,turn=watch*(.358+.136*cos(.924*time))
    pelvis.bone.position.y=.521
    spine.bone.rotation.set(.053+.092*lift,.232*turn,-.033*lift)
    chest.bone.rotation.set(.041-.123*taste,.269*turn,.018)
    head.bone.rotation.set(.022-.099*taste+.061*sin(1.482*time),turn,-.031)
    for(const [i,{s}]of pose.sides.entries()){
      const {x,z,h}=feet[i]
      plant(i,x,h,z,0,.121*s,1)
    }
    head.bone.updateWorldMatrix(true,false)
    lip.set(0,.026,.099).applyMatrix4(head.bone.matrixWorld)
    guest.worldToLocal(lip)
    cup.rotation.x=-.418*taste
    lip.sub(point.set(0,.071,-.049).applyQuaternion(cup.quaternion))
    cup.position.set(-.087,.824+.017*cos(time*1.541),.286+.011*sin(1.38*time)).lerp(lip,lift)
    point.set(-.067,.037,0).applyQuaternion(cup.quaternion).add(cup.position)
    grasp(0,point.x,point.y,point.z,-1.444-.776*lift,.323+.17*lift,-.057)
    grasp(1,.132,.634,.353,-1.437,-.529,-1.099)
    for(const {s,knuckle,tips}of pose.sides){
      if(s>0){
        knuckle.bone.rotation.z=-.307
        tips.bone.rotation.z=-.282
      }
    }
    fingers(time,0,0)
    expression(time+.387,d,.147+.36*watch,.232+.193*watch)
  }
}
