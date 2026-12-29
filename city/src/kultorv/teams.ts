import {Group,Matrix4,Quaternion,Vector3} from 'three'
import {line} from '../cord'
import {draught} from '../draught'
import {box} from '../faelled/site'
import {performer,smooth} from '../gadeliv/stage'
import {dist,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {shapeFingers} from '../posture'
import {groundContact} from '../traffic'
import {under} from '../wain'
import {prop} from '../world'
import {wagon} from './site'

const {sin,cos,atan2}=Math

function boy(root:Group){
  const k=.777
  const {actor,grasp,plant,pose,expression}=performer(root,19,0,k)
  const {head,pelvis,spine}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(4.752,0,.151)
  actor.rotation.y=-1.613
  prop(box(wagon,4.752,-.151,.46,.452))
  under(actor,0,.049,.757,.663)
  const turn=new Quaternion().copy(actor.quaternion).invert()
  const touch=new Vector3()
  return (time:number,d:number,skull:Matrix4)=>{
    const t=time%8.68
    const pet=smooth(t,.591,1.809)-smooth(t,5.384,6.391)
    const stroke=(.5+.5*cos((t-3.142)*3.563))*pet
    // Follow the moving bridge of the nose between the leather straps
    // and the nostrils, even as the horse nods and turns towards him.
    touch.set(.352-.079*stroke,-.297+.116*stroke,.033)
      .applyMatrix4(skull).sub(actor.position).applyQuaternion(turn).multiplyScalar(1/k)
    pelvis.bone.position.set(.008,.871+.019*pet,.047*pet)
    spine.bone.rotation.set(.013+.057*pet+.173*stroke,.027,.014*cos(time*2.35))
    head.bone.rotation.set(-.263-.085*pet-.078*stroke-.074*sin(time*1.52),-.372+.391*pet,.099*sin(time))
    for(let i=0;i<2;i++){
      const s=pose.sides[i].s
      plant(i,s*.119,.093,-s*.079,0,.148*s,1)
    }
    grasp(0,pet*touch.x-.258*(1-pet),pelvis.bone.position.y*(1-pet)+touch.y*pet,
      touch.z*pet+.146*(1-pet),-.651-1.305*pet,.042,.146)
    grasp(1,.304+.026*pet,.814+.082*stroke,.053-.146*pet,-.236,.134,.162)
    for(const {s,knuckle,tips} of pose.sides){
      knuckle.bone.rotation.z=-s*(s<0?.35-.226*pet:.431)
      tips.bone.rotation.z=-s*(s<0?.456-.309*pet:.487)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.631,d,.437+.456*pet,.341*pet)
  }
}

// Shafts are fixed to the wagon. The collar moves with the barrel,
// and the last part of each slack rein follows the bit independently.
export function team(parent:Group,f:Frame,coat:number){
  const cart=new Group()
  cart.position.set(f.x,0,f.z)
  cart.rotation.y=-atan2(f.dz,f.dx)
  parent.add(cart)
  const horse=draught(coat)
  horse.root.position.x=3.123
  horse.root.updateMatrix()
  cart.add(horse.root)
  const groom=f===wagon?boy(cart):undefined
  const head=new Matrix4(),body=new Matrix4()
  const tack=new Group()
  cart.add(tack)
  const cords=sides.map(s=>{
    const trace=line(tack,3,.021,true),rein=line(tack,4,.013,true)
    trace.points[0].set(1.798,.72,.533*s)
    rein.points[0].set(1.127,1.515,s*.596)
    for(const x of [3.624+.044*s,2.403-.044*s])
      groundContact(f.point(x,-s*.153),-cart.rotation.y,.302,.232,.906)
    return {s,trace,rein}
  })
  const at=f.point(3.123,0)
  return (time:number,eye:P)=>{
    const d=dist(at,eye)
    horse.update(time,0,0,d,0,groom?-.071-.064*sin(1.65*time):.137*sin(.676*time+coat))
    tack.visible=d<43
    if(!groom&&!tack.visible)return
    horse.body.updateMatrix()
    horse.neck.updateMatrix()
    horse.head.updateMatrix()
    body.multiplyMatrices(horse.root.matrix,horse.body.matrix)
    head.multiplyMatrices(body,horse.neck.matrix).multiply(horse.head.matrix)
    if(groom)groom(time,d,head)
    if(!tack.visible)return
    for(const {s,trace,rein} of cords){
      const [a,b,c]=trace.points
      c.set(.307,.096,.389*s).applyMatrix4(body)
      b.lerpVectors(a,c,.634)
      b.z=.451*s
      trace.update(.054)
      const [,ring,loop,bit]=rein.points
      ring.set(.111,.269,.255*s).applyMatrix4(body)
      loop.set(.364,.203,.388*s).applyMatrix4(body)
      bit.set(.206,-.354,.111*s).applyMatrix4(head)
      rein.update(.052+.009*sin(time*1.14+s))
    }
  }
}
