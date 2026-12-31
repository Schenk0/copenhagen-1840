import {blows,cycle,sheetAt,snaps,strikeAt} from '../blegdamme/rhythm'
import {dist,type P} from '../geometry'
import {paperPeriod,rustleAt} from '../ostergade/motion'
import {clerk} from '../ostergade/plan'
import type {Hit} from './work'

export function hearLinenAndPaper(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number){
  return (time:number,previous:number,p:P)=>{
    if(previous<0||time-previous>.19)return
    function cue(period:number,t:number){
      return Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    }
    if(dist(p,clerk)<10){
      for(const [i,t] of rustleAt.entries()){
        if(!cue(paperPeriod,t))continue
        const level=near(clerk,8)
        hit('paper',level*[.401,.314,.204,.463,.121][i],bearing(clerk),[.819,.95,1.119,.733,1.067][i],0,clerk)
        if(i===4)hit('tap',level*.084,bearing(clerk),.782,0,clerk)
      }
    }
    if(dist(p,sheetAt)>27)return
    for(const [i,t] of snaps.entries()){
      if(cue(cycle,t))hit('linen',near(sheetAt,17)*.583,bearing(sheetAt),.882+i*.097,0,sheetAt)
    }
    for(const [i,t] of blows.entries()){
      if(!cue(cycle,t))continue
      const gain=near(strikeAt,17),pan=bearing(strikeAt)
      hit('board',gain*.362,pan,.985+.093*Math.sin(i*3.51),0,strikeAt)
      hit('swirl',gain*.126,pan,1.521+.077*Math.cos(i*4.14),.037,strikeAt)
    }
  }
}
