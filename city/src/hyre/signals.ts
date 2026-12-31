import {Vector3,type Object3D} from 'three'
import {clamp,random,type P} from '../geometry'
import {waterline} from '../landing'
import type {oarCuts} from '../soundscape/oars'
import {hardPull} from './channel'

export type OarSound=(cue:keyof typeof oarCuts,at:P,gain:number,pitch:number,delay:number)=>void

export function sculls(play:OarSound){
  const tip=new Vector3()
  const entered=[-1,-1]
  const rng=random(585313)
  let creak=0
  let lastLift:number|undefined

  function board(){
    entered.fill(-1)
    creak=0
    lastLift=undefined
  }

  function stroke(blades:Object3D[],time:number,speed:number,turn:number){
    const effort=clamp(Math.abs(speed)/hardPull+.51*Math.abs(turn),0,1)
    for(let i=0;i<blades.length;i++){
      const blade=blades[i]
      // Follow the widest section of the blade, including the roll of
      // the boat. On a tight turn the inner scull can clear the water.
      blade.localToWorld(tip.set(0,0,2.116))
      const depth=waterline-tip.y
      const wet=entered[i]>=0
      if(wet?depth>-.021:depth<.009)continue

      const pitch=.877+.119*rng()+.088*effort
      const power=(.774+.311*effort)*(.907+.157*rng())
      const water:P=[tip.x,tip.z]
      if(!wet){
        entered[i]=time
        blade.getWorldPosition(tip)
        const pin:P=[tip.x,tip.z]
        play('catch',water,.238*power,pitch,0)
        play('pin',pin,.098*power,.835+.203*rng(),.038+.062*rng())
        if(time>=creak){
          play('hull',pin,.081*power,.908+.162*rng(),.173+.19*rng())
          creak=time+2.7+4.1*rng()
        }
      }else{
        const pull=clamp((time-entered[i])/.63,0,1)
        entered[i]=-1
        lastLift=time
        play('lift',water,.149*power*pull,pitch,0)
        if(rng()<.57)play('drip',water,.108*pull,.906+.166*rng(),.291+.22*rng())
      }
    }
    // The wake shader fades blade eddies completely by 3.8 seconds.
    return lastLift===undefined?4:time-lastLift
  }
  return {board,stroke}
}
