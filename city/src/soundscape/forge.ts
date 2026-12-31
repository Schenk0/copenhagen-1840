import {dist,random,type P} from '../geometry'
import {axle,pump} from '../parkvej/plan'
import {blow,cycle,hammer,quench} from '../parkvej/motion'
import {forgeCycle,hitTimes} from '../rasphus/school/shoeing'
import type {Hit} from './work'

export const anvil=['anvil0','anvil1','anvil2','anvil3','anvil4','anvil5'] as const
type Loop=(gain:number,pan?:number,pitch?:number)=>void

export function forge(hit:Hit,near:(p:P,r:number)=>number,bearing:(p:P)=>number,coals:Loop,blast:Loop){
  const rand=random(847),last=new WeakMap<P,number>()
  let bench:P|undefined,index=0
  function strike(q:P,strength:number,pan:number,delay:number){
    index=(index+1+Math.floor(rand()*(anvil.length-1)))%anvil.length
    hit(anvil[index],strength*(.44+rand()*.134),pan,.843+rand()*.112,delay,q)
    hit('maul',strength*.215,pan,.889+rand()*.124,delay+.008,q)
  }
  function smith(q:P,time:number,p:P){
    const t=time%forgeCycle,previous=last.get(q)
    last.set(q,t)
    bench=q
    if(previous===undefined||t-previous>.22)return
    const i=hitTimes.findIndex(at=>previous<at&&t>=at)
    if(i<0)return
    // The lighter return stroke on the farrier's shoe barely rings.
    const power=near(q,25)*(i===3||i===0?1:i===5?.56:.779)
    strike(q,power,bearing(q),dist(p,q)/343)
  }
  function fire(p:P){
    const q=bench
    bench=undefined
    const power=q&&dist(p,q)<12?near(q,12):0,pan=q?bearing(q):0
    coals(.28*power,pan)
    blast(.158*power,pan)
  }
  function wheel(time:number,previous:number,p:P){
    if(previous<0||time-previous>.19||dist(p,axle)>28)return
    const crossed=(t:number,period=cycle)=>Math.floor((time-t)/period)!==Math.floor((previous-t)/period)
    if(hammer.some(at=>crossed(at)))strike(axle,near(axle,28),bearing(axle),dist(p,axle)/343)
    if(crossed(quench)){
      const strength=near(axle,16),pan=bearing(axle)
      hit('swirl',strength*.162,pan,1.172,0,axle)
      hit('steam',strength*.682,pan,.958,.012,axle)
    }
    if(crossed(0,blow))hit('sail',near(pump,12)*.236,bearing(pump),.623*4/blow,0,pump)
  }
  return {smith,fire,wheel}
}
