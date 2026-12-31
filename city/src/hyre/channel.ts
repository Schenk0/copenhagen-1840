import {island} from '../holmen/yard/basin'
import {booms} from '../holmplads/site'
import {rope,span} from '../krudtloeb/passage'
import {channel,width} from '../trangraven/canal'
import {bankDistance} from '../coast'
import {bridges} from '../world'
import {clamp,type P} from '../geometry'
import {fleet} from '../orlog/fleet'
import {ship,berth} from '../orlog/gangway'
import {stages} from './stages'

type Obstacle={x:number;z:number;dx:number;dz:number;end:number;side:number}
const {sin,cos,abs}=Math

// Leave the boat room to swing when the passenger asks to turn. Collision
// is a circle against the quay wall and the oriented outlines of vessels.
export function sailingChart(){
  const obstacles:Obstacle[]=[]
  function add([x,z]:P,yaw:number,length:number,beam:number){
    obstacles.push({x,z,dx:cos(yaw),dz:-sin(yaw),end:length*.5,side:beam})
  }
  for(const [x,z,k,dx] of fleet)add([x,z],-Math.acos(dx),57*k,7.53*k)
  add(berth,-Math.atan2(ship.dz,ship.dx),57,7.53)
  for(const [x,z,u,v,width] of bridges){
    add([(x+u)/2,(z+v)/2],-Math.atan2(v-z,u-x),Math.hypot(u-x,v-z),width*.5)
  }
  for(const [[x,z],[u,v]] of booms){
    add([(x+u)/2,(z+v)/2],-Math.atan2(v-z,u-x),Math.hypot(u-x,v-z),.34)
  }
  for(const {f,reach} of stages)add(f.point(0,-reach/2),-Math.atan2(f.dz,f.dx),3.22,reach/2)
  // The Gammelholm swimming school is enclosed by floating booms.
  add(island.point(62.23,-16.08),-Math.atan2(island.dz,island.dx),118.76,16.28)
  add(rope.point(span*.5,0),-Math.atan2(rope.dz,rope.dx),span,1.37)
  // Keep the hire boats out of the landing lane while the sweeps are out.
  add(channel.point(width*.5,0),-Math.atan2(channel.dz,channel.dx),width,6.7)

  function clear(x:number,z:number){
    if(x<205||x>1888||z< -1540||z>392||bankDistance(x,z)<3.62)return false
    for(const edge of obstacles){
      const a=x-edge.x
      if(abs(a)>edge.end+edge.side+4)continue
      const b=z-edge.z
      if(abs(b)>edge.end+edge.side+4)continue
      const u=Math.max(0,abs(a*edge.dx+b*edge.dz)-edge.end)
      const n=Math.max(0,abs(a*edge.dz-b*edge.dx)-edge.side)
      if(u*u+n*n<3.51**2)return false
    }
    return true
  }
  return {add,clear}
}
export const traffic=sailingChart()

export const hardPull=3.77
const rest=.65

// Only the hired boat interacts with the passenger's controls.
// Stroke phase is shared by the oarsman, the disturbed water and the sound.
export function boatMotion(clear=traffic.clear){
  let speed=0,rudder=0,phase=rest,backing=false
  let heading=0
  let pos:P=[0,0]
  function start(p:P,yaw:number){
    pos=p
    heading=yaw
    speed=rudder=0
    phase=rest
    backing=false
  }
  function steer(dt:number,forward:number,helm:number,fast:boolean){
    const target=forward*(forward<0?1.32:fast?hardPull:2.477)
    const power=clamp(Math.max(abs(forward),abs(helm)*.65),0,1)
    rudder+=(helm-rudder)*(1-Math.exp(-dt*5.7))
    heading+=dt*rudder*(.918-.082*abs(speed))
    const period=fast&&target>0?1.814:2.577
    // Let the rower back water without jumping to the opposite end of
    // the stroke every time the hull stops against a quay.
    const pulling=power>.01
    if(pulling)backing=forward<0
    if(pulling||phase!==rest){
      const step=dt/period
      const direction=backing?-1:1
      const left=((rest-phase)*direction+1)%1
      phase=!pulling&&left<=step?rest:phase+direction*step
      if(phase>=1)phase-=1
      if(phase<0)phase+=1
    }
    const tug=1+.249*Math.sin(phase*Math.PI*2+.317)
    speed+=(target*tug-speed)*(1-Math.exp(-dt*(target?1.62:1.074)))
    if(abs(speed)<.014)speed=0
    const x=pos[0]+sin(heading)*speed*dt,z=pos[1]-cos(heading)*speed*dt
    const blocked=!!speed&&!clear(x,z)
    if(!blocked)pos=[x,z]
    else speed=0
    return {pos,heading,speed,rudder,phase,period,blocked}
  }
  return {steer,start}
}
