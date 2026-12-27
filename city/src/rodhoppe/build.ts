import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {floor} from '../faelled/yard'
import {dist,type P} from '../geometry'
import {feeding} from './feeding'
import {muzzle} from './rhythm'
import {mare} from './site'
import {street} from './street'

export function buildRodhoppe(parent:Group){
  street(parent)
  const root=new Activity('En rød Hoppe')
  root.position.set(mare.x,floor(mare),mare.z)
  root.rotation.y=Math.atan2(-mare.dz,mare.dx)
  parent.add(root)
  const feed=feeding(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(muzzle,eye)
    root.visible=d<81
    if(!root.visible){last=-1;return}
    if(d>22&&last>=0&&time-last<(d>54?.106:.054))return
    last=time
    feed(time,d)
  }
}
