import * as T from 'three'
import type {P} from '../geometry'
import {rowingHull} from '../harbour'
import {waterline} from '../landing'
import {shipwright} from '../vessel'
import {passages} from './crossing'
import {ferryman,passenger} from './ferryman'
import {wake} from './wake'

const {sin,cos,PI}=Math

export function ferries(parent:T.Group){
  const clock={value:0},wood=shipwright(clock)
  wood.userData.actor=true
  function boat(id:number,offset:number,period:number,paint:number){
    const group=new T.Group()
    parent.add(group)
    group.userData.moving=true
    group.name='Færgebaad '+(id+1)
    const hull=new T.InstancedMesh(rowingHull(),wood,1)
    hull.setColorAt(0,new T.Color(paint))
    hull.castShadow=hull.receiveShadow=true
    hull.layers.enable(1)
    group.add(hull)
    const row=ferryman(group,id*2+1)
    const visitors=[passenger(group,[5,2,4][id],false,1+id)]
    if(!id)visitors.push(passenger(group,19,true,3))
    const path=passages[id===2?1:0]
    return (time:number,eye?:P)=>{
      const t=time/period+id*.349,beat=t%1
      const {p,head,speed,turn}=path.at(time+offset-.083*cos(t*PI*2-.683))
      const range=eye?Math.hypot(p.x-eye[0],p.z-eye[1]):0
      group.visible=range<262
      wake(id,p.x,p.z,head.x,head.z,speed,((beat+.604)%1)*period,period)
      if(!group.visible)return
      const wave=1.311*time+id*2.61
      group.position.set(p.x,waterline+.022*sin(wave)+.011*cos(wave*1.731),p.z)
      group.rotation.set(.019*cos(wave*.971)-.023*turn,-Math.atan2(head.z,head.x),
        .006*sin(wave*1.121)+.009*sin(t*PI*2),'YXZ')
      row(time,beat,turn,range)
      for(const visit of visitors)visit(time,range)
    }
  }
  const crew=[boat(0,.15,2.777,0x3e5a56),boat(1,326.337,2.691,0x884434),boat(2,7.636,2.88,0x725336)]
  return (t:number,eye?:P)=>{
    clock.value=t
    for(const move of crew)move(t,eye)
  }
}
