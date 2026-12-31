import {random,type P} from '../geometry'
import {scaleTap} from '../fishScale'
import {weighStation} from '../strandGear'
import type {Hit} from './work'

export type TubAction='dip'|'drain'|'wring'
export const weights=['weight0','weight1','weight2'] as const
export const chains=['links0','links1','links2'] as const
const ripples=['dip0','dip1','dip2'] as const
const drops=['drain0','drain1','drain2'] as const
const hemp=['rope0','rope1','rope2'] as const
const boards=['frame0','frame1','frame2'] as const

export function fishTrade(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  const rng=random(2612)
  const next=(i:number)=>(i+1+Math.floor(2*rng()))%3
  let lastTap=-1,weight=0,chain=1,ripple=2,drain=0
  let lastHull=-1,rope=0,plank=1

  function weigh(time:number){
    const touch=scaleTap(time)
    if(touch===undefined||touch===lastTap)return
    lastTap=touch
    const q=weighStation.pan
    const gain=near(q,9.7),pan=bearing(q)
    weight=next(weight)
    chain=next(chain)
    hit(weights[weight],gain*(.204+.038*rng()),pan,.883+.114*rng(),0,q)
    hit(chains[chain],gain*.058,pan,.795+.176*rng(),.127+.068*rng(),q)
  }

  function splash(q:P,action:TubAction){
    if(action==='dip'){
      ripple=next(ripple)
      hit(ripples[ripple],near(q,7.6)*.218,bearing(q),.776+.196*rng(),0,q)
    }else{
      // Water trails from a lifted cloth or fishing net back into the tub.
      drain=next(drain)
      const cloth=action==='wring'
      hit(drops[drain],near(q,6.6)*(cloth?.091:.136),bearing(q),.867+.217*rng(),cloth?.406:.193,q)
    }
  }

  function strain(q:P,time:number){
    if(time>=lastHull&&time<lastHull+3.4)return
    const gain=near(q,14)
    if(gain<.09||rng()<.34)return
    lastHull=time
    const pan=bearing(q)
    if(rng()<.53){
      rope=next(rope)
      hit(hemp[rope],gain*.153,pan,.798+.34*rng(),0,q)
    }else{
      plank=next(plank)
      hit(boards[plank],gain*.147,pan,.812+.245*rng(),0,q)
    }
  }
  return {weigh,splash,strain}
}
