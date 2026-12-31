import {type Group,Vector3} from 'three'
import {walkingLine} from '../company'
import {under} from '../contact'
import {clamp,dist,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {ease} from '../hoof'
import {townDog} from '../hound'
import {dogStride} from '../houndRig'

const {sin,atan2,hypot}=Math
const child:P=[162.681,80.432]

// Holm placed a dog a few paces ahead of the children. Let it turn
// through the free ground between the riders and run back to one boy.
export function outing(parent:Group){
  onDuty([161.32,79.346],[160.538,80.168],5,'talk')
  onDuty([160.538,80.168],[161.32,79.346],10,'watch')
  onDuty([161.892,81.201],child,6,'watch')
  onDuty(child,[164.418,81.23],19,'greet')
  const {root,pose}=townDog()
  const scale=.986
  root.name='Drengens Hund'
  root.scale.setScalar(scale)
  under(root,0,0,1.219,.63)
  parent.add(root)

  const path=walkingLine([
    [163.551,80.845],[163.288,81.407],[163.738,82.394],[165.577,84.057],
    [168.268,85.299],[170.7,85.872],[171.502,85.485],[171.001,84.35],
    [168.571,83.54],[166.261,82.237],[164.425,81.313]
  ])
  const span=path.getLength(),p=new Vector3(),v=new Vector3()
  let pace=0,metres=0,phase=0,wait=2.18

  return (time:number,eye:P,dt:number):P|undefined=>{
    const range=dist(child,eye)
    root.visible=range<61
    if(!root.visible)return
    path.getPointAt(metres/span,p)
    path.getTangentAt(metres/span,v)
    const x=eye[0]-p.x,z=eye[1]-p.z
    // Slow down for a boot in front. Stop by the child and lift a paw
    // before setting off again. The toes travel at the scaled stride.
    const ahead=v.x*x+v.z*z,side=v.x*z-v.z*x
    const free=ahead>0&&Math.abs(side)<.77?ease(ahead,.783,1.836):1
    const bend=Math.min(metres,span-metres)
    const target=wait>0?0:free*(.78+1.32*ease(bend,.362,2.6))*ease(span-metres,0,.68)
    pace+=clamp(target-pace,-dt*4.4,dt*2.9)
    const step=pace*dt
    metres+=step
    phase+=step/(scale*dogStride(pace/scale))
    wait=Math.max(0,wait-dt)
    if(metres>span-.061){metres=0;wait=3.37;pace=0}
    const look=clamp(-side,-1,1)*ease(hypot(x,z),2.72,.931)
    root.position.set(p.x,0,p.z)
    // Turn to the boy as the paw comes up. His greeting uses this
    // same position to bend down and reach for the dog's head.
    const facing=atan2(p.z-child[1],child[0]-p.x),yaw=atan2(-v.z,v.x)
    const turn=facing-yaw
    root.rotation.y=yaw+atan2(sin(turn),Math.cos(turn))*ease(bend,.63,.091)
    const beg=ease(wait,.114,.61)*ease(wait,3.37,2.73)
    const sniff=ease(Math.abs(metres-span*.52),1.977,.177)*.69
    pose(time,phase,pace/scale,sniff,look+.161*sin(2.26*time),0,range,beg)
    return [p.x,p.z]
  }
}
