import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {Yard} from '../faelled/yard'
import {dist,type P} from '../geometry'
import {grade} from '../glacis/site'
import {basin} from './basin'
import {linen} from './linen'
import {cycle,sheetAt} from './rhythm'
import {rolls} from './rolls'
import {field} from './site'
import {washer} from './wash'
import {water} from './water'

export function buildBlegdamme(parent:Group){
  const yard=new Yard()
  basin(yard)
  rolls(yard)

  const root=new Activity('Lærred paa Blegen')
  root.position.set(field.x,grade,field.z)
  root.rotation.y=Math.atan2(-field.dz,field.dx)
  parent.add(root)
  const lift=linen(root),beat=washer(root),splash=water(yard,root)
  yard.finish(parent,'Blegdammen ved Søen',field,184,68)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(sheetAt,eye)
    root.visible=d<106
    if(!root.visible){
      last=-1
      return
    }
    if(d>22&&last>=0&&time-last<(d>58?.105:.046))return
    last=time
    const t=time%cycle
    lift(time,t,d)
    beat(time,t,d)
    splash(t,d)
  }
}
