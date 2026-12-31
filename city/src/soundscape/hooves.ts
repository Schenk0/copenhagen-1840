import {random, type P} from '../geometry'
import {bridge} from '../world'
import {stoneLevel} from '../ridebane/plan'
import {sandUnderfoot} from '../ridebane/roomsPlan'
import {ridingSurface} from '../ridebane/arena'
import {decode,takes,type Sample} from './recordings'
import {tack,tackCuts} from './tack'
import type {Clip} from './work'
import type {waterside} from './space'

type Strike=(name:Clip|Sample,gain:number,pan:number,pitch?:number,delay?:number,q?:P)=>void

export function horseSounds(ctx:AudioContext,hit:Strike,land:ReturnType<typeof waterside>){
  const rand=random(4752)
  const bank=decode(ctx,tack,'high')
  const mounted=takes(bank,tackCuts,512)
  const passing=takes(bank,tackCuts,9717)
  const pavement=['hoof0','hoof1','hoof2','hoof3','hoof4','hoof5','hoof6','hoof7'] as const
  let next=0
  function foot(q:P,choose:typeof mounted,soft=false){
    // The approaches are earth. The planks crossing the ditch take
    // precedence even where the road continues across the same polygon.
    const surface=bridge(q)&&stoneLevel(q)===undefined?'bridge':
      soft||land.footing(q)||sandUnderfoot(q)||ridingSurface(q)!==undefined?'earth':'stone'
    return choose(surface)??pavement[next=(next+3)%pavement.length]
  }
  let last=-1,breath=0,call=0,reins=0,seat=0
  let pace:number|undefined
  function riding(t:number,speed?:number){
    if(speed===undefined){pace=undefined;return}
    if(pace===undefined){
      last=-1
      breath=t+1.6+rand()*1.8
      call=t+28+rand()*34
      reins=1+rand()*2
      seat=rand()*2
      hit(mounted('saddle')??'stitch',.141,-.17,.943)
    }else if(pace>1.3&&speed<=1.3&&t>breath-1.6){
      hit(mounted('snort')??'snort',.23,.172,.962+rand()*.094,.24)
      breath=t+4
    }else if(t>call&&speed<.1&&t>breath-.7){
      hit(mounted('whinny')??'breathe',.194,-.139,.986)
      call=t+36+rand()*56
      breath=t+4
    }else if(t>breath){
      const effort=Math.min(1,speed/4.38)+.68*Math.min(1,Math.max(0,(speed-4.38)/7))
      hit(mounted('breath')??'breathe',.125+.066*effort,(rand()-.5)*.24,.91+rand()*.15)
      breath=t+(3.74+rand()*1.96)/(1+1.78*effort)
    }
    pace=speed
  }
  function hoof(t:number,q:P,left:boolean,trot:number,soft:boolean,gallop:number,front:boolean){
    // The diagonal pair lands together at a trot. A frame boundary can
    // split a single contact into two callbacks a few milliseconds apart.
    if(trot>.8&&gallop<.15&&t-last<.04)return
    last=t
    const pan=(left?-1:1)*(.113+.074*rand())
    // At a gallop the leading forefoot takes more weight. Four recorded
    // contacts per stride leave room for the quiet interval in flight.
    const impact=(.377+.082*trot)*(1+gallop*(front?(left?-.13:.049):-.29))
    hit(foot(q,mounted,soft),impact*(.91+.19*rand()),pan,.946+.106*rand()-.052*gallop)
    if(--reins<=0){
      hit(mounted('harness')??'buckle',.035+.013*trot,-pan,.94+rand()*.123,.045+.042*rand())
      reins=3+Math.floor(rand()*4+3*gallop)
    }
    if(--seat<=0){
      hit(mounted('saddle')??'stitch',.048+.025*trot,pan*.57,.887+rand()*.173,.078)
      seat=2+Math.floor(rand()*3+2*gallop)
    }
  }
  function team(q:P,gain:number,pan:number,delay:number){
    hit(foot(q,passing),(.241+rand()*.097)*gain,pan,.939+rand()*.123,delay,q)
    if(rand()<.24)hit(passing('harness')??'buckle',gain*.047,pan,.929+rand()*.151,delay+.059,q)
  }
  return {riding,hoof,team,passing}
}
