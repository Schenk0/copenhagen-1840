import {dist,type P} from '../geometry'
import {cycle,muzzle,nibbles} from '../rodhoppe/rhythm'
import {wagon} from '../silkegade/plan'
import {period,release} from '../silkegade/seat'
import {drop,seatX} from '../silkegade/wagon'
import type {Hit} from './work'

const seat=wagon.point(seatX,0)
const quarter=Math.PI*.5*Math.sqrt(drop/9.81)
const creaks=[release-.445,release+quarter,release+3*quarter]

export function hearSales(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19)return
    function passed(period:number,t:number){
      return Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    }
    if(dist(p,muzzle)<7){
      for(const [i,t] of nibbles.entries()){
        if(!passed(cycle,t))continue
        const level=near(muzzle,7),pan=bearing(muzzle)
        hit('grain',level*.413,pan,.889+.125*Math.sin(i*1.72),0,muzzle)
        if(i===2||i===5)hit('tap',level*.053,pan,.662,.112,muzzle)
      }
    }
    if(dist(p,seat)<8){
      for(const [i,t] of creaks.entries()){
        if(!passed(period,t))continue
        hit('stitch',near(seat,8)*[.241,.162,.083][i],bearing(seat),.607+i*.086,0,seat)
      }
    }
  }
}
