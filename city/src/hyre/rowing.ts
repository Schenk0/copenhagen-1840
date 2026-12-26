import * as T from 'three'
import {dist,type P} from '../geometry'
import {rowingHull} from '../harbour'
import {waterline} from '../landing'
import {ferryman,passenger} from '../nyhavn/ferryman'
import {wake} from '../nyhavn/wake'
import {shipwright} from '../vessel'
import {boatMotion} from './channel'
import {firstCourse,joinCourse,pilot,voyages} from './voyage'
import {stages,comeAlongside,type Stage} from './stages'
import {oarSound} from './signals'

const {sin,cos,PI}=Math

export function hireBoat(scene:T.Scene){
  const timer={value:0},wood=shipwright(timer)
  wood.userData.actor=true
  const root=new T.Group(),guest=new T.Group()
  root.name='Hyrebaad'
  root.userData.moving=true
  const hull=new T.InstancedMesh(rowingHull(),wood,1)
  hull.setColorAt(0,new T.Color(0x295a5d))
  hull.castShadow=hull.receiveShadow=true
  hull.layers.enable(1)
  root.add(hull,guest)
  const row=ferryman(root,2),sit=passenger(guest,0,false,0)
  scene.add(root)

  const motion=boatMotion(),guide=pilot()
  let bearing=0
  let aboard=false
  let tied:Stage|undefined
  let lastCheck=-1
  let start:Stage|undefined
  let blockedUntil=0
  let resumeAt:P|undefined,nearby:Stage|undefined

  function board(from:Stage){
    start=from
    tied=undefined
    aboard=true
    bearing=firstCourse(from)
    motion.start(from.berth,bearing)
    return bearing
  }

  function leave(){
    lastCheck=-1
    if(!aboard)return
    aboard=false
    guide.stop()
    start=undefined
    blockedUntil=-1
    wake(4,-4096,-4096,0,0,0,0,1)
  }

  function update(time:number,dt:number,p:P,thrust:number,steer:number,fast:boolean,eye:boolean){
    if(!aboard&&time>=lastCheck){
      lastCheck=time+.34
      tied=stages.find(s=>dist(s.berth,p)<77)
      if(tied)motion.start(tied.berth,tied.heading)
    }
    root.visible=aboard||!!tied
    if(!root.visible)return
    timer.value=time
    if(thrust||steer)guide.stop()
    const auto=guide.control(p,bearing)
    const {pos,heading,speed,phase,period,stroke,rudder,blocked}=motion.steer(dt,
      auto?.ahead??(aboard?thrust:0),auto?.turn??(aboard?steer:0),fast)
    bearing=heading
    const [x,z]=pos
    const wave=1.311*time
    root.position.set(x,waterline+.027*sin(wave)+.011*cos(wave*1.731),z)
    root.rotation.set(.013*cos(wave*.971)-.019*rudder,PI/2-heading,
      .007*sin(wave*1.121)+.007*sin(phase*PI*2),'YXZ')
    guest.visible=aboard&&!eye
    if(guest.visible)sit(time,0)
    row(time,speed<0?1-phase:phase,rudder,aboard?0:dist(pos,p))
    if(!aboard)return
    if(blocked){
      blockedUntil=time+.85
      guide.stop()
    }
    if(stroke){
      oarSound.at=time
      oarSound.heading=heading
      oarSound.hard=fast
    }
    wake(4,x,z,sin(heading),-cos(heading),Math.abs(speed),((phase+.604)%1)*period,period)
    return {pos,heading,held:time<blockedUntil}
  }
  function crossing(p:P){
    const landing=comeAlongside(p)
    if(guide.to)guide.stop()
    else if(landing)guide.begin(landing)
    else guide.resume(p)
  }
  function prompt(p:P){
    if(guide.to)return 'Take the helm'
    const landing=comeAlongside(p)
    if(landing){
      const leg=voyages.find(v=>v.from===landing)
      if(leg)return 'Row to '+leg.to.place
    }
    if(!resumeAt||dist(p,resumeAt)>2.57){
      resumeAt=p
      nearby=joinCourse(p)?.to
    }
    return nearby?'Row to '+nearby.place:''
  }
  return {board,leave,update,crossing,prompt,guide,get aboard(){return aboard},get from(){return start}}
}
