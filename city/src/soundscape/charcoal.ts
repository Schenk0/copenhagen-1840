import {dist,type P} from '../geometry'
import {bitAt,cycle,first,pourAt,scoopAt,scrape,tap} from '../kultorv/rhythm'
import type {Hit} from './work'

export function hearMeasure(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19||dist(p,pourAt)>21)return
    const crosses=(t:number)=>Math.floor((time-t)/cycle)!==Math.floor((previous-t)/cycle)
    if(crosses(scrape)){
      hit('grain',near(scoopAt,10)*.145,bearing(scoopAt),1.346,0,scoopAt)
      hit('board',near(scoopAt,9)*.097,bearing(scoopAt),1.367,.172,scoopAt)
    }
    if(crosses(first)){
      hit('pieces',near(pourAt,14)*.642,bearing(pourAt),1,0,pourAt)
      hit('cloth',near(pourAt,7)*.105,bearing(pourAt),.86,.284,pourAt)
    }
    if(crosses(tap))hit('tap',near(scoopAt,11)*.158,bearing(scoopAt),.861,0,scoopAt)
    if(crosses(1.206)&&Math.floor(time/cycle)%2===0){
      hit('buckle',near(bitAt,8)*.194,bearing(bitAt),.886,0,bitAt)
    }
  }
}
