import {DoubleSide,type Group,MeshStandardMaterial,type Object3D,Vector3} from 'three'
import {box} from '../faelled/site'
import {oval,performer,piece,smooth,unit} from '../gadeliv/stage'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {prop} from '../world'
import {taps} from './rhythm'
import {orchard,pan,rise} from './site'

const {abs,sin,cos}=Math

function lid(parent:Object3D){
  const iron=new MeshStandardMaterial({
    vertexColors:true,side:DoubleSide,roughness:.632,metalness:.411,userData:{actor:true}
  })
  return piece(parent,b=>{
    turnings(b,0x726760,unit,0,0,[[.008,0],[.009,.078],[.018,.191],[.051,.198],[.055,.209],
      [.045,.214],[.035,.211],[.027,.203],[.019,.203],[.011,.168],[-.016,.056],[-.016,0]],28)
    for(const s of [-1,1]){
      rod(b,0x474137,[.065*s,0,0],[.052*s,-.073,0],.014,8)
      oval(b,0x8e7d59,.065*s,.011,0,.013,.009,7)
    }
    rod(b,0x554539,[-.061,-.073,0],[.061,-.073,0],.014)
  },iron)
}

// The sound of the spoon announced the pursuit of a swarm. Keep the
// spoon and lid moving in the same frame so each tap sits on the iron.
export function caller(group:Group){
  const {actor,grasp,plant,pose,expression}=performer(group,19,0,.768)
  const {pelvis,head,spine,chest,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(pan[0]-orchard.x,rise(-4.313,-1.509),pan[1]-orchard.z)
  actor.rotation.y=.443
  under(actor,0,.016,.733,.737)
  prop(box(orchard,-4.313,-1.509,.403,.384))
  const plate=lid(actor)
  const spoon=piece(actor,b=>{
    rod(b,0x99653a,[-.381,0,0],[-.048,0,0],.012,8)
    oval(b,0xae7c4a,-.383,0,0,.016,.014,7)
    turnings(b,0xb88548,unit,0,0,[[-.024,0],[-.022,.026],[-.007,.043],
      [.006,.049],[.011,.048],[.009,.042],[-.012,.025],[-.014,0]],14)
  })
  spoon.name='Træske'
  plate.name='Grydelåg'
  const hand=new Vector3()
  const shoes=sides.map(({s})=>{
    const foot=new Vector3(.133*s,0,-.074*s).applyQuaternion(actor.quaternion)
    return .093+(rise(-4.313+.768*foot.x,-1.509-.768*foot.z)-actor.position.y)/.768
  })
  return (time:number,d:number,t:number)=>{
    let gap=1
    for(const beat of taps)gap=Math.min(gap,abs(t-beat))
    const tap=1-smooth(gap,.002,.147)
    const ring=1-smooth(gap,.224,.571)
    const lift=1-smooth(gap,.334,1.219)
    const laugh=.5+.5*cos(time*2.844)
    plate.position.set(.252-.078*lift,1.012+.304*lift-.027*tap,.352+.079*lift)
    plate.rotation.set(1.151+.263*lift+.046*tap,-.095+.029*sin(time),-.18+.109*lift,'YXZ')
    hand.set(0,-.073,0).applyQuaternion(plate.quaternion).add(plate.position)
    const x=hand.x,y=hand.y,z=hand.z
    spoon.position.set(-.091,.037,-.042).applyQuaternion(plate.quaternion).add(plate.position)
    spoon.position.x-=(1-tap)*(.066+.026*lift)
    spoon.position.y+=(1-tap)*(.073+.198*ring)
    spoon.position.z+=(1-tap)*.047
    spoon.rotation.set(1.538,.038-.144*tap,.158+.579*ring-.259*tap,'YZX')
    hand.set(-.313,0,0).applyQuaternion(spoon.quaternion).add(spoon.position)
    pelvis.bone.position.set(.019*sin(2*time),.876+.019*lift-.024*tap,.021)
    spine.bone.rotation.set(.037-.09*ring+.077*tap,.206*(1-lift),-.048*cos(time))
    chest.bone.rotation.y=.293*(1-lift)
    head.bone.rotation.set(-.576+.401*lift+.059*tap,.713-.796*lift,.073*lift+.037*ring)
    for(let i=0;i<2;i++){
      const s=sides[i].s
      plant(i,s*.133,shoes[i],-s*.074,0,.174*s,1)
    }
    grasp(0,hand.x,hand.y,hand.z,-1.116-.211*ring,.114,-.143)
    grasp(1,x,y,z,-1.263,-.112,.175)
    if(d<9)fingers(time,0,0)
    expression(time+.713,d,.411+.393*laugh,.134+ring*.216)
  }
}
