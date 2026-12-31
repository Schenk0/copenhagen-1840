import {Euler,Group,Quaternion} from 'three'
import type {armature} from '../costume'
import {reaching} from '../handwork'
import {propModel} from '../models'

// The handles are 32.5 cm above the bottom of the willow baskets.
// Set each grip from the same pivot as its load, with opposite swings.
export function fishBaskets(root:Group,pose:ReturnType<typeof armature>){
  const grasp=reaching(pose)
  const loads=pose.sides.map(({s},i)=>{
    const basket=new Group()
    const willow=propModel('wicker')
    willow.position.y=-.325
    basket.add(willow)
    for(const j of [-1,1]){
      const fish=propModel('plaice',true)
      fish.position.set(-j*.026,-.213+j*.017,j*.067)
      fish.rotation.set(j*.433,j<0?3.217:.162,0)
      basket.add(fish)
    }
    basket.scale.setScalar(i?.814:.928)
    root.add(basket)
    const wrist=new Quaternion().setFromEuler(new Euler(-.168,-1.34*s,.76*s,'YXZ'))
    return (time:number,phase:number,weight:number,bank:number)=>{
      const step=-s*weight*Math.cos(phase-.54)
      basket.position.set(s*(.408+.034*step),-.069+.046*i+.016*weight*Math.sin(2*phase),
        .177+.096*step+.016*Math.sin(time*1.41+i)).add(pose.pelvis.bone.position)
      basket.rotation.set(-.159*step,-s*1.403+.048*bank,.062*step+.055*bank,'YXZ')
      grasp(i,basket.position,wrist)
    }
  })
  return (time:number,phase:number,weight:number,bank:number)=>{
    for(const lift of loads)lift(time,phase,weight,bank)
  }
}
