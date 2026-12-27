import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {Yard} from '../faelled/yard'
import {dist,type P} from '../geometry'
import {apple} from './apple'
import {caller} from './call'
import {gatherer,keeper} from './catch'
import {shelter} from './frame'
import {meadow} from './meadow'
import {bend,cycle,stirred,swarmAt} from './rhythm'
import {level,orchard} from './site'
import {swarm} from './swarm'

export function buildAmagerbier(parent:Group){
  const yard=new Yard()
  shelter(yard)
  meadow(yard)
  const hinge=apple(yard.body.group)
  yard.finish(parent,'Under Æbletræet',orchard,236,64)

  const root=new Activity('En Bisværm paa Amager')
  root.position.set(orchard.x,level,orchard.z)
  parent.add(root)
  const lift=keeper(root),shake=gatherer(root),ring=caller(root),fly=swarm(root)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(swarmAt,eye)
    root.visible=d<96
    if(!root.visible){
      if(last>=0){
        last=-1
        hinge.rotation.z=0
      }
      return
    }
    if(d>26&&last>=0&&time-last<(d>58?.111:.05))return
    last=time
    const t=time%cycle,shock=stirred(t),angle=bend(t)
    hinge.rotation.z=angle
    lift(time,d,t,shock)
    shake(time,d,t)
    ring(time,d,t)
    fly(time,d,t,shock,angle)
  }
}
