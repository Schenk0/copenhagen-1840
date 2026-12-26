import {type P} from '../geometry'
import type {Hit} from '../soundscape/work'
import {punt,rope,half} from './passage'

export const strokeTime=2.329
export const cutterPosition:P=[1843,-600]

// The ferry may be recalled from shore. Keep the sources on the hull
// during the empty return as well as when the listener is aboard it.
export function soundsOnWater(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  let before=punt.distance,way=punt.way
  return (time:number,delta:number,[x,z]:P)=>{
    if(Math.abs(x-rope.x)<61&&Math.abs(z-rope.z)<61){
      const o=rope.point(punt.distance,-1.318)
      if(!way&&punt.way){
        hit('pulley',.186*near(o,27),bearing(o),.876,.085,o)
        hit('hull',.12*near(o,21),bearing(o),.936,.32,o)
      }else if(way&&!punt.way){
        const edge=rope.point(punt.distance+way*half,.223)
        hit('maul',.172*near(edge,23),bearing(edge),.629,0,edge)
        hit('swirl',.166*near(edge,17),bearing(edge),.818,.113,edge)
      }
      const beat=Math.floor(punt.distance/.837)
      if(punt.way&&beat!==Math.floor(before/.837)){
        hit('cloth',.091*near(o,12),bearing(o),.755+.08*(beat%4),0,o)
        if(beat%3===0){
          const bow=rope.point(punt.distance+punt.way*3.47,1.14)
          hit('swirl',.162*near(bow,17),bearing(bow),.79+.092*(beat%4),.072,bow)
        }
      }
    }
    way=punt.way
    before=punt.distance
    if(Math.abs(x-1872)>148||Math.abs(z+588)>174)return
    if(time%strokeTime<delta){
      const q:P=[...cutterPosition]
      const gain=near(q,46)
      hit('swirl',gain*.289,bearing(q),.941,0,q)
      hit('swirl',gain*.144,bearing(q),.746,.128,q)
      hit('maul',gain*.078,bearing(q),1.267,.034,q)
    }
  }
}
