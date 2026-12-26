import type {P} from '../geometry'
import type {Hit} from '../soundscape/work'

export const oarSound={at:-1,heading:0,hard:false}

export function hearOars(hit:Hit,bearing:(p:P)=>number){
  let last=-1
  return (time:number,[x,z]:P)=>{
    const {at,heading,hard}=oarSound
    if(last===at||time-at>.18)return
    last=at
    const dx=Math.cos(heading),dz=Math.sin(heading)
    const speed=hard?1.132:.932
    for(const s of [-1,1]){
      const blade:P=[x+dx*2.83*s,z+dz*2.83*s]
      hit('swirl',hard?.213:.164,bearing(blade),speed+s*.116,s<0?0:.044,blade)
    }
    hit('hull',.105,0,.92,.16,[x,z])
    hit('maul',.056,0,1.43,.037,[x,z])
  }
}
