import {Activity} from './activity'
import * as T from 'three'
import {dist,type P} from '../geometry'
import {drum} from './drum'
import {recruit} from './kit'
import {drummer,sections,type Contact} from './signals'
import {laps,parade,pause,radius,step,tempo,track,yardCentre} from './site'

const {sin,cos,PI}=Math
const {smoothstep}=T.MathUtils
const direction=Math.atan2(parade.dx,parade.dz)
const period=laps+pause
const seconds=60/tempo
const spaces=[-2,-1,0,1,2]
const beatDelay=[0,.031,.067]

function publish(cue:Contact,time:number,beat:number,delay=0){
  const stamp=time-((beat-delay+1)%1)*seconds
  if(stamp>cue.at+.18)cue.at=stamp
}

export function detail(parent:T.Group){
  const group=new Activity('Exercits ved Provianthuset')
  parent.add(group)
  const party=sections.flatMap((cue,i)=>spaces.map(j=>({
    soldier:recruit(i*5+j+3,true),offset:j*1.418,at:(1-i)*1.917,rank:i,
    cue:j===0?cue:undefined,draw:null as ReturnType<typeof drum>|null,avoid:0
  })))
  const boy=recruit(17,false)
  party.push({soldier:boy,offset:0,at:4.152,rank:0,cue:drummer,draw:drum(boy),avoid:0})
  for(const {soldier} of party)group.add(soldier.root)
  let clock=period-8.086,previous=-1
  return function paradeGround(pos:P,time:number,dt:number){
    const range=dist(yardCentre,pos)
    group.visible=range<110
    if(!group.visible){previous=-1;return}
    const elapsed=previous<0?dt:time-previous
    if(range>48&&elapsed<(range>76?.111:.057))return
    previous=time
    clock+=elapsed/seconds
    const beat=clock%period
    const hold=beat<pause
    const begin=smoothstep(beat,pause,pause+.731)
    const end=1-smoothstep(beat,period-.731,period)
    const travelling=begin*end
    const halt=smoothstep(beat,1.039,2.973)*(1-smoothstep(beat,12.84,14.866))
    const present=smoothstep(beat,3.567,5.336)*(1-smoothstep(beat,10.113,11.878))
    const ease=smoothstep(beat,3.961,5.144)*(1-smoothstep(beat,10.523,11.622))
    const turn=sin(PI*halt)
    for(const member of party){
      const {soldier,cue,rank,offset,draw}=member
      const delay=beatDelay[rank]+.009*Math.abs(offset)
      const course=track(member.at+(hold?0:(beat-pause)*step))
      const {x,d,angle,curve}=course
      const dx=cos(angle),dz=sin(angle)
      const yaw=direction-angle
      const p=parade.point(x+offset*dz,-d+offset*dx)
      const px=pos[0]-p[0],pz=pos[1]-p[1]
      const along=sin(yaw)*px+cos(yaw)*pz
      const side=cos(yaw)*px-sin(yaw)*pz
      // Leave space for a walker crossing the file. The two nearest
      // ranks close the gap independently once the walker has passed.
      const front=smoothstep(along,-1.02,-.31)*(1-smoothstep(along,.52,1.832))
      const move=front*(side>0?-1:1)*Math.max(0,.733-Math.abs(side))
      member.avoid+=(move-member.avoid)*(1-Math.exp(-elapsed*9.652))
      const u=p[0]+member.avoid*cos(yaw),v=p[1]-member.avoid*sin(yaw)
      if(cue){
        cue.p[0]=u;cue.p[1]=v
        if(!hold&&beat>pause+delay)publish(cue,time,clock,delay)
      }
      const root=soldier.root
      root.position.set(u,.014,v)
      root.rotation.y=yaw-halt*PI/2
      const stride=2*step*(curve?1-offset/radius:1)
      const phase=((clock-delay)*.5)%1
      const bob=soldier.update(time,phase,stride,travelling,turn,present,ease,Math.hypot(px,pz))
      if(draw)draw(clock,bob,travelling)
    }
  }
}
