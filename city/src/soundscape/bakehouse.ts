import {stroke} from '../bager/knead'
import {hearth} from '../bager/plan'
import {dist,random,type P} from '../geometry'
import {faber} from '../shopfront'
import type {Hit} from './work'

const mouth=faber.pt(hearth.x,hearth.n+.31)
const blows=['dough0','dough1','dough2','dough3'] as const

export function bakehouse(hit:Hit,embers:(gain:number,pan?:number)=>void,
  near:(q:P,r:number)=>number,bearing:(q:P)=>number){
  const rng=random(124)
  let settleAt=0,lastBlow=0
  let lastPress:number|undefined

  function oven(t:number,p:P){
    if(dist(p,mouth)>10){
      embers(0)
      settleAt=0
      return
    }
    const level=near(mouth,10),pan=bearing(mouth)
    embers(.506*level,pan)
    if(!settleAt)settleAt=t+1.6+rng()*4
    if(t>settleAt){
      hit('settle',level*(.11+.098*rng()),pan,.76+rng()*.49,0,mouth)
      settleAt=t+3.83+rng()*8.9
    }
  }

  // The palms compress the dough just before the end of the forward
  // stroke. Skip missed contacts if we arrive mid-stroke from the map.
  function knead(q:P,t:number){
    const press=t/stroke-.425
    if(lastPress!==undefined&&press-lastPress<.15&&Math.floor(press)>Math.floor(lastPress)){
      const power=near(q,10)
      if(power>.01){
        lastBlow=(lastBlow+1+Math.floor(rng()*(blows.length-1)))%blows.length
        const pan=bearing(q)
        hit(blows[lastBlow],power*(.211+rng()*.118),pan,.64+rng()*.162,0,q)
        hit('board',power*.053,pan,.719+rng()*.153,.056,q)
      }
    }
    lastPress=press
  }
  return {oven,knead}
}
