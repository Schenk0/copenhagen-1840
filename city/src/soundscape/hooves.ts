import {random, type P} from '../geometry'
import {bridge} from '../world'
import {stoneLevel} from '../ridebane/plan'
import {sandUnderfoot} from '../ridebane/roomsPlan'
import {ridingSurface} from '../ridebane/arena'
import {decode,takes,type Sample} from './recordings'
import {tack,tackCuts} from './tack'
import {riding as rides,ridingCuts} from './riding'
import type {MountedBeat} from '../hoof'
import type {Clip} from './work'
import type {waterside} from './space'

type Strike=(name:Clip|Sample,gain:number,pan:number,pitch?:number,delay?:number,q?:P)=>void
const pairs={stone:'trotStone',bridge:'trotBridge',earth:'trotEarth'} as const
const strides={stone:'runStone',bridge:'runBridge',earth:'runEarth'} as const

export function horseSounds(ctx:AudioContext,hit:Strike,land:ReturnType<typeof waterside>){
  const rand=random(4752)
  const bank=decode(ctx,tack,'high')
  const mounted=takes(bank,tackCuts,512)
  const passing=takes(bank,tackCuts,9717)
  const grouped=decode(ctx,rides,'high')
  const beats=takes(grouped,ridingCuts,9271)
  const street=takes(grouped,ridingCuts,9462)
  let ready=false
  void grouped.then(()=>{ready=true},()=>{})
  const pavement=['hoof0','hoof1','hoof2','hoof3','hoof4','hoof5','hoof6','hoof7'] as const
  let next=0
  function surface(q:P,soft=false){
    // The approaches are earth. The planks crossing the ditch take
    // precedence even where the road continues across the same polygon.
    return bridge(q)&&stoneLevel(q)===undefined?'bridge':
      soft||land.footing(q)||sandUnderfoot(q)||ridingSurface(q)!==undefined?'earth':'stone'
  }
  function foot(q:P,choose:typeof mounted,soft=false){
    return choose(surface(q,soft))??pavement[next=(next+3)%pavement.length]
  }
  let coveredUntil=-1,breath=0,call=0,reins=0,seat=0
  let pace:number|undefined
  function riding(t:number,speed?:number){
    if(speed===undefined){pace=undefined;return}
    if(pace===undefined){
      coveredUntil=-1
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
  function hoof(t:number,q:P,{left,front,soft,trot,gallop,late}:MountedBeat){
    // Both diagonal shoes are in one recorded trot pair. The gallop
    // starts on the left hind and includes all four shoes, then flight.
    const run=ready&&gallop>.56,pair=trot>.82&&gallop<.18
    const strike=t-late
    if(strike<coveredUntil||pair&&front||run&&(front||!left))return
    const pan=(left?-1:1)*(.081+.049*rand())
    // Schedule relative to touchdown inside the frame so rendering jitter
    // doesn't move each entire stride back and forth in the audio.
    const delay=Math.max(0,.023-late)
    if(run||pair){
      const clip=beats((run?strides:pairs)[surface(q,soft)])
      const pitch=(run?.992:left?.961:.993)+.048*(rand()-.5)
      const weight=(run?.50:left?.444:.389)*(.94+.12*rand())
      hit(clip??foot(q,mounted,soft),weight,run?(rand()-.5)*.084:pan,pitch,delay)
      // Don't replay a shoe already heard when dropping to a slower gait.
      coveredUntil=strike+(run?.317:.115)/pitch
    }else{
      hit(foot(q,mounted,soft),(.377+.082*trot)*(.91+.19*rand()),pan,.946+.106*rand(),delay)
    }
    const contacts=run?4:pair?2:1
    if((reins-=contacts)<=0){
      hit(mounted('harness')??'buckle',.035+.013*trot,-pan,.94+rand()*.123,delay+.04+(.042+.193*gallop)*rand())
      reins=3+Math.floor(rand()*4+3*gallop)
    }
    if((seat-=contacts)<=0){
      hit(mounted('saddle')??'stitch',.048+.025*trot,pan*.57,.887+rand()*.173,delay+.078+.114*gallop)
      seat=2+Math.floor(rand()*3+2*gallop)
    }
  }
  function team(q:P,gain:number,pan:number,delay:number,trot=false,left=false){
    const pair=trot&&street(pairs[surface(q)])
    if(pair)hit(pair,gain*(left?.339:.316),pan,(left?.955:.989)+.049*(rand()-.5),delay,q)
    else hit(foot(q,passing),(.241+rand()*.097)*gain,pan,.939+rand()*.123,delay,q)
    if(rand()<.24)hit(passing('harness')??'buckle',gain*.047,pan,.929+rand()*.151,delay+.059,q)
  }
  return {riding,hoof,team,passing}
}
