import type {P} from '../geometry'
import type {Hit} from '../soundscape/work'
import {rig} from './site'

export const stroke=3.657,release=2.761,drop=.692
const source=rig.point(0,-.674)

export function randenSounds(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,delta:number,[x,z]:P)=>{
    if(Math.abs(x-source[0])>76||Math.abs(z-source[1])>76)return
    const t=time%stroke
    if(t<delta)hit('pulley',.196*near(source,35),bearing(source),.733,.057,source)
    if(t>=release+drop&&t-delta<release+drop){
      const pan=bearing(source),gain=near(source,73)
      hit('ram',gain*.801,pan,.723,0,source)
      hit('maul',gain*.293,pan,.936,.034,source)
      hit('hull',gain*.167,pan,.787,.068,source)
    }
  }
}
