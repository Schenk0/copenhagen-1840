import * as T from 'three'
import {dist,type P} from '../geometry'
import {ground} from '../faelled/yard'
import {under} from '../wain'
import {feeding} from './plan'
import {stork} from './pose'

const {sin,cos,PI,atan2}=Math
const tau=2*PI,smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp
const cycle=5.1,radius=.553*12/tau
const wrap=(a:number)=>atan2(sin(a),cos(a))
type Beat=(point:P,power:number)=>void

// Four short advances around a feeding patch. Leave the feet planted
// while the neck dips. Each advance is three full walking strides.
function stalk(at:P,clock:number,forward:number){
  const u=clock%cycle
  const walk=smooth(u,0,3.664)
  const stride=4*walk*(1-walk)
  const step=(Math.floor(clock/cycle)%4+walk)*3
  const yaw=forward+tau*step/12
  const p:P=[at[0]-radius*cos(yaw),at[1]+radius*sin(yaw)]
  const dip=smooth(u,3.47,4.118)*(1-smooth(u,4.269,4.897))
  return {p,yaw,step,stride,dip}
}

function journey(index:number,home:number,from:P,start:number){
  const at=feeding[index][1-home]
  const end=home===0?-.618:.592
  const q=stalk(at,0,end).p
  const approach=atan2(q[0]-from[0],q[1]-from[1])
  const into=approach+wrap(start-approach)*.204-(home===0?1:-1)*.49
  const point=([x,z]:P,yaw=0,d=0)=>new T.Vector3(x+d*sin(yaw),0,z+d*cos(yaw))
  const z=947+index*5
  const path=new T.CatmullRomCurve3([
    point(from),point(from,into,4.274),
    new T.Vector3(mix(from[0],q[0],.552),0,z),
    point(q,end,-6.451),point(q)
  ])
  return {path,start,into,end,duration:path.getLength()/(10.385-index*.41),time:0}
}

export function wader(parent:T.Group,index:number){
  const {mesh,pose}=stork(parent)
  const shade=new T.Group()
  under(shade,0,0,.667,.898)
  parent.add(shade)
  const here=new T.Vector3(),ahead=new T.Vector3()
  let flight:ReturnType<typeof journey>|undefined
  let home=0,stopped=0,walk=0,forward=0,alarm=0,wing=0
  function reset(){
    flight=undefined
    home=index===2?1:0
    stopped=alarm=0
    walk=[.872,3.331,1.688][index]
    forward=[-2.213,.327,-1.472][index]
  }
  reset()
  function update(clock:number,dt:number,eye:P,beat:Beat){
    const t=clock+index*27.39
    if(!flight){
      const at=feeding[index][home]
      const {p,yaw,step,stride,dip}=stalk(at,walk,forward)
      const d=dist(eye,p)
      alarm=T.MathUtils.damp(alarm,1-smooth(d,3.792,5.366),6,dt)
      pose(p,yaw,t,step,stride,dip*(1-alarm),alarm,0,0,0,0,0)
      shade.position.set(p[0],ground(p),p[1])
      shade.rotation.y=yaw
      shade.visible=true
      shade.scale.setScalar(1)
      walk+=dt*(1-.846*alarm)*(1-.041*index)
      stopped+=dt
      const returnHome=stopped>49+7*index&&home!==(index===2?1:0)&&d>21
      if(d<3.274+.155*index||returnHome&&dist(eye,feeding[index][1-home])>12){
        flight=journey(index,home,p,yaw)
        wing=0
      }
      return
    }

    const {path,duration,start,into,end}=flight
    const elapsed=flight.time+=dt
    const s=elapsed-.366,left=duration-s
    const u=T.MathUtils.clamp(s/duration,0,1)
    // Slow the run-in and flare to land. Keep most of the circuit at
    // cruising speed, with a bank into the bend over the rough grass.
    const progress=u-.673*sin(u*tau)/tau
    path.getPointAt(progress,here)
    path.getTangentAt(progress,ahead)
    const p:P=[here.x,here.z]
    const facing=atan2(ahead.x,ahead.z)
    const yaw=start+wrap(into-start)*smooth(elapsed,0,.411)+wrap(facing-into)
    path.getTangentAt(Math.min(1,progress+.029),ahead)
    const bank=-.528*Math.tanh(wrap(atan2(ahead.x,ahead.z)-facing)*2.825)*sin(PI*u)
    const clearance=Math.max(0,Math.min(s,left))
    const height=5.3*sin(PI*u)+.249*(1-Math.exp(-7*clearance))
    const fold=smooth(elapsed,.079,.354)*(1-smooth(-left,.018,.432))
    const spring=smooth(elapsed,0,.212)*(1-smooth(elapsed,.212,.46))
    const settle=smooth(-left,-.147,.099)*(1-smooth(-left,.099,.46))
    const phase=Math.max(0,s)*(2.418-.207*index)
    const power=1-smooth(clearance,.628,1.941)
    const stroke=Math.cos(phase*tau)*power*(1-smooth(-left,0,.179))
    if(phase>.109+wing){
      wing++
      if(power>.237&&left>.016)beat(p,power/(1+height*.31))
    }
    pose(p,yaw,t,0,0,0,1,height,fold,stroke,bank,spring+settle*.882)
    shade.visible=height<1.713
    shade.scale.setScalar(1-smooth(height,.088,1.713))
    shade.position.set(p[0],ground(p),p[1])
    if(left<-.464){
      home=1-home
      walk=stopped=0
      forward=end
      flight=undefined
    }
  }
  return {reset,update,position:mesh.position}
}
