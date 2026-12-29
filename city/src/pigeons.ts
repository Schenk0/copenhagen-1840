import * as T from 'three'
import {clamp,dist,random,type P} from './geometry'
import {marketAxis} from './ulfeldt'
import {feeding} from './perches'
import {clearance as wheelGap, type Obstacle} from './teams'
import {footing} from './world'
import type {neighbours} from './crowd'
import {dove} from './dove'
import {flock} from './plumage'

const {sin,cos,atan2,PI}=Math
const smooth=T.MathUtils.smoothstep
const heading=(p:P,q:P)=>atan2(q[0]-p[0],p[1]-q[1])
const angle=(a:number)=>atan2(sin(a),cos(a))


const places:P[]=[[-.964,-.732],[.547,-.381],[-.172,.351],[1.107,.712],[-1.222,.822]]
function perch(site:number,patch:number,i:number):P{
  const [u,n]=feeding[site][patch],[x,z]=places[i]
  const {dx,dz}=marketAxis
  return [u+dx*x+dz*z,n+dz*x-dx*z]
}

function start(i:number){
  const {root,pose}=dove(i)
  const size=[1.038,.929,.991,.946,1.076][i]
  root.scale.setScalar(size)
  return {
    root,pose,size,i,at:perch(0,0,i),home:perch(0,0,i),yaw:4.017*i-.315,
    mode:i%3===0?'watch':'feed',remaining:.526+.171*i,duration:1.323,beats:i%3+1,
    stride:0,turn:0,notice:0,alarm:0,delay:0,flight:0,aloft:false,
    bend:0,peak:0,look:0,
    tint:new T.Color([0xe5edff,0xd1b7a3,0xb7b9c9,0xffffff,0xdee2ea][i]),
  }
}
type Bird=ReturnType<typeof start>

const axis=new T.Vector3(),pose=new T.Matrix4(),rotation=new T.Euler()
function airborne(bird:Bird,add:ReturnType<typeof flock>['add'],time:number,progress:number){
  const {at,home,bend,peak,i,size}=bird
  const p=progress
  const t=.31*p+.69*p*p*(3-2*p)
  const arc=4*p*(1-p)
  const dx=home[0]-at[0],dz=home[1]-at[1]
  const out=bend/Math.hypot(dx,dz)
  const x=at[0]+dx*t-dz*out*arc,z=at[1]+dz*t+dx*out*arc
  const turn=4*(1-2*p)*out/(.31+4.14*p*(1-p))
  const yaw=atan2(dx-dz*turn,-dz-dx*turn)
  const bank=-.231*bend*arc
  const lift=1-smooth(p,.047,.38),flare=smooth(p,.721,.94)
  const pitch=.659*lift+.466*flare-.122*smooth(p,.44,.74)
  const beat=2*PI*(6.62+.227*i)*time+1.981*i
  const stroke=1-.637*smooth(p,.38,.536)*(1-smooth(p,.626,.79))
  const y=.146+peak*arc*(1+.42*(1-arc))-.027*stroke*sin(beat)
  pose.makeRotationFromEuler(rotation.set(pitch,-yaw,bank,'YXZ'))
    .scale(axis.setScalar(size)).setPosition(x,y,z)
  add(pose,bird.tint,.231+stroke*sin(beat)*1.062,stroke*sin(beat-.756)*1.093,
    .306*stroke*(1+cos(beat)),1.09+lift*.445+flare*.688)
  if(p>.97)bird.yaw=yaw
}

export type Flush=(from:P,to:P,delay:number)=>void

export function pigeons(scene:T.Scene,people:ReturnType<typeof neighbours>['people']|undefined,traffic:Obstacle[],flush:Flush){
  const group=new T.Group()
  group.name='Street pigeons'
  group.userData.moving=true
  scene.add(group)
  const pool=places.map((_,i)=>start(i))
  for(const bird of pool)group.add(bird.root)
  const air=flock(group,'pigeon',pool.length)
  let birds=pool,site=0
  const rand=random(14921)
  let patch=0,settled=0
  const near:P[]=[]
  const teams:Obstacle[]=[]

  // Keep the five rigged birds as we move through the town. Feeding
  // places are sufficiently separated that we can change over out of sight.
  function relocate(to:number){
    site=to
    patch=settled=0
    const n=site===0?5:3+site%3
    birds=pool.slice(0,n)
    group.position.y=footing(feeding[site][0])
    for(const bird of pool){
      bird.root.visible=false
      bird.aloft=false
      bird.at=perch(site,0,bird.i)
      bird.home=[...bird.at]
      bird.mode=rand()<.66?'feed':'watch'
      bird.duration=bird.remaining=.42+rand()
      bird.turn=bird.alarm=bird.notice=0
      bird.yaw=rand()*2*PI
    }
  }

  function next(bird:Bird){
    const {at,home,yaw}=bird
    const radius=dist(at,home)
    const walk=bird.mode!=='pace'&&rand()<.654
    if(walk){
      const turn=radius>.235?angle(heading(at,home)-yaw):1.54*(rand()-.5)
      const steps=rand()>.631?2:1
      const x=at[0]+sin(yaw+turn)*steps*.158,z=at[1]-cos(yaw+turn)*steps*.158
      const free=birds.every(b=>b===bird||(x-b.at[0])**2+(z-b.at[1])**2>.137)
      if(free){
        bird.mode='pace'
        bird.turn=turn
        bird.beats=steps
        bird.duration=bird.remaining=steps*(.375+rand()*.16)+.173*Math.abs(turn)
        return
      }
    }
    bird.mode=rand()<.287?'watch':'feed'
    bird.beats=1+Math.floor(rand()*3)
    bird.duration=bird.remaining=.327+(.352+rand()*.217)*bird.beats
  }

  function feed(bird:Bird,clock:number,dt:number){
    const {at,i}=bird
    const t=clock+i*13
    const preparing=bird.aloft
    if(!preparing){
      bird.remaining-=dt
      if(bird.remaining<=0)next(bird)
    }
    const progress=1-bird.remaining/bird.duration
    const walk=!preparing&&bird.mode==='pace'
    const peck=!preparing&&bird.mode==='feed'
    const spin=preparing?angle(heading(at,bird.home)-bird.yaw):walk?bird.turn:0
    const rate=preparing?16:6
    const change=clamp(spin,-dt*rate,dt*rate)
    bird.yaw+=change
    if(walk)bird.turn-=change
    const pace=walk?smooth(progress,0,.076)*(1-smooth(progress,.893,1)):0
    if(walk){
      const step=dt*bird.beats/bird.duration
      bird.stride+=step
      at[0]+=.158*step*pace*sin(bird.yaw)
      at[1]-=.158*step*pace*cos(bird.yaw)
    }
    const q=(progress*bird.beats)%1
    const pecking=peck?smooth(q,0,.28)*(1-smooth(q,.42,.851)):0
    const watch=preparing?1:bird.notice
    bird.alarm+=(watch-bird.alarm)*(1-Math.exp(-dt*13))
    const scan=.59*(smooth(sin(2.51*t),-.21,.27)*2-1)+.268*sin(t*4.841)
    const look=preparing?0:scan
    bird.look+=(look-bird.look)*(1-Math.exp(-dt*16))
    bird.pose(t,pace,bird.stride,pecking*(1-bird.alarm),bird.alarm,bird.look,
      preparing?1-smooth(bird.delay,0,.143):0)
    bird.root.rotation.y=-bird.yaw
    bird.root.position.set(at[0],0,at[1])
  }

  function scatter(lead:Bird,to:number){
    patch=to
    settled=0
    for(const bird of birds){
      bird.aloft=true
      bird.delay=.084+.052*dist(bird.at,lead.at)+.09*rand()
      bird.home=perch(site,patch,bird.i)
      if(bird===lead)flush(bird.at,bird.home,bird.delay)
      const [x,z]=places[bird.i],{dx,dz}=marketAxis
      const u=bird.home[0]-bird.at[0],v=bird.home[1]-bird.at[1]
      // Fan out to the same side of the flock in either direction.
      bird.bend=.771*((x*dz-z*dx)*u-(x*dx+z*dz)*v)/Math.hypot(u,v)+.159*(rand()-.5)
      bird.peak=2.58+.87*rand()+.127*bird.i
      bird.flight=.81+dist(bird.at,bird.home)*(.126+.012*rand())
    }
  }

  return (time:number,dt:number,eye:P,hound?:P)=>{
    if(dist(eye,feeding[site][0])>56){
      const closest=feeding.findIndex(([p])=>dist(p,eye)<51)
      group.visible=closest>=0
      if(closest<0)return
      relocate(closest)
    }
    group.visible=true
    teams.length=0
    for(const t of traffic)if(wheelGap(feeding[site][0],t)<24)teams.push(t)
    near.length=0
    if(people)for(const {person,p} of people.values()){
      if(person.root.visible&&dist(p,birds[0].at)<26)near.push(p)
    }
    function clearance(p:P){
      let d=dist(eye,p)-1.81
      if(hound)d=Math.min(d,dist(hound,p)-2.34)
      for(const cart of teams)d=Math.min(d,wheelGap(p,cart)-1.51)
      for(const q of near)d=Math.min(d,dist(q,p)-1.21)
      return d
    }
    let fear=0,lead=birds[0]
    for(const bird of birds){
      const room=clearance(bird.at)
      bird.notice=1-smooth(room,0,1.112)
      if(room<fear){fear=room;lead=bird}
    }
    if(!birds.some(b=>b.aloft)){
      settled+=dt
      if(settled>.42&&(fear<0||patch!==0&&settled>31)){
        // Allow a passer-by to occupy one of the usual landing places.
        const first=patch===0?1:0
        const safe=birds.every(b=>clearance(perch(site,first,b.i))>.23)
        if(safe||fear<0)scatter(lead,safe?first:3-patch-first)
      }
    }
    for(const bird of birds){
      bird.root.visible=true
      if(bird.aloft){
        bird.delay-=dt
        const p=-bird.delay/bird.flight
        if(p>0&&p<1){
          bird.root.visible=false
          airborne(bird,air.add,time,p)
          continue
        }
        if(p>=1){
          bird.aloft=false
          bird.at=[...bird.home]
          bird.mode='watch'
          bird.remaining=bird.duration=.61+rand()*.536
        }
      }
      feed(bird,time,dt)
    }
    air.flush()
  }
}
