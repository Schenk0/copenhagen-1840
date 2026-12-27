import {type Group,Quaternion,Vector3} from 'three'
import {performer,smooth} from '../gadeliv/stage'
import {shapeFingers} from '../posture'
import {rake,skep} from './basket'
import {back,climb,rail,support,tread} from './frame'
import {bend} from './rhythm'
import {orchard,step} from './site'

const {sin,cos}=Math
export const fork=[-1.268,3.371,-.069] as const

// Hold the open mouth of the skep below the cluster. Both hands ride
// the same shaft, even as the keeper draws it down to inspect the bees.
export function keeper(group:Group){
  const {actor,grasp,plant,pose,expression}=performer(group,1,3)
  const {pelvis,head,spine,chest,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(.592,step,.207)
  actor.rotation.y=-1.571
  const invert=new Quaternion().copy(actor.quaternion).invert()
  const basket=skep(group)
  basket.name='Halmkube'
  const hand=new Vector3()
  return (time:number,d:number,t:number,shock:number)=>{
    const up=smooth(t,.032,2.117)-smooth(t,5.118,7.292)
    const lean=smooth(t,6.373,8.231)-smooth(t,9.743,11.507)
    const tip=.069*lean-.031*up
    basket.position.set(.04-.039*up+.019*sin(time*1.387),2.849+.225*up-.018*shock,
      .094-.101*up+.005*lean)
    basket.rotation.set(.061-.058*up,.063*sin(time*.979),tip+.016*cos(time*1.711))
    pelvis.bone.position.set(.027*sin(time),.851+.045*up-.036*lean,.022*lean)
    spine.bone.rotation.set(.191*lean-.098*up,.071+.096*up,.021*sin(time*1.786))
    chest.bone.rotation.x=-.076*up
    head.bone.rotation.set(-.426-.328*up-.146*lean,.124+.197*lean,.026+.029*cos(time))
    for(let i=0;i<2;i++){
      const {s}=sides[i]
      plant(i,s*.138,.093,-s*.075,0,s*.199,1)
      const reach=i?1.491:1.131
      hand.set(.104+.237*(reach-.867),-reach,.05+.119*(reach-.867))
        .applyQuaternion(basket.quaternion).add(basket.position)
        .sub(actor.position).applyQuaternion(invert)
      grasp(i,hand.x,hand.y,hand.z,i?-.651-.52*up:-1.491-.456*up,-.167*s,.293*s)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.139,d,.136+.242*lean,.21+.394*up)
  }
}

export function gatherer(group:Group){
  const {actor,grasp,plant,pose,expression}=performer(group,17,0)
  const {pelvis,head,spine,chest,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(climb[0]-orchard.x,tread,climb[1]-orchard.z)
  actor.rotation.y=1.892
  const invert=new Quaternion().copy(actor.quaternion).invert()
  const rest=support.point(rail,back(2.162))
  const hold=new Vector3(rest[0]-orchard.x,2.162,rest[1]-orchard.z)
    .sub(actor.position).applyQuaternion(invert)
  const tool=rake(group)
  tool.name='Rive'
  const hand=new Vector3()
  const pivot=new Vector3(...fork)
  const down=new Vector3(0,0,1)
  const soles=sides.map(({s})=>{
    const p=support.point(.036+s*.144,back(tread)-.142+.012*s)
    return new Vector3(p[0]-climb[0],.093,p[1]-climb[1]).applyQuaternion(invert)
  })
  return (time:number,d:number,t:number)=>{
    const set=smooth(t,.71,2.56)-smooth(t,5.741,7.263)
    const reach=1-set
    const strike=bend(t)
    const nod=smooth(t,6.428,7.391)-smooth(t,9.024,10.313)
    tool.position.set(-.519,3.571,.046).sub(pivot).applyAxisAngle(down,strike).add(pivot)
    tool.position.y-=.318*reach
    tool.position.z+=.229*reach
    tool.rotation.z=.041*strike+.046*reach
    hand.set(-1.174,-.993,.49).applyQuaternion(tool.quaternion).add(tool.position)
      .sub(actor.position).applyQuaternion(invert)
    pelvis.bone.position.set(.027,.865+.018*set,.022*set)
    spine.bone.rotation.set(.071+.089*set,.209-.126*set,-.057)
    chest.bone.rotation.y=.126-.21*set
    head.bone.rotation.set(-.41-.173*set+.296*nod,-.235+.183*nod,.077+.036*cos(time*1.026))
    for(let i=0;i<2;i++){
      const p=soles[i]
      plant(i,p.x,p.y,p.z,0,i===0?-.826:.438,1)
    }
    grasp(0,hand.x,hand.y,hand.z,-1.632-.219*set,-.031,.126)
    grasp(1,hold.x,hold.y,hold.z,-.594,.92,-.561)
    if(d<9)fingers(time,0,0)
    expression(time+.842,d,.185+.393*nod,.218+.266*set)
  }
}
