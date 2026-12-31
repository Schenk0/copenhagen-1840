import {clamp,dist,type P} from '../geometry'
import {cycleLength,ease,strideLength} from '../hoof'
import {footing,headroom,move,open} from '../world'
import type {Post} from './plan'

const {sin,cos,abs}=Math
const walk=1.591,trot=4.383,gallop=11.5
// Metres along the Amager circuit. Leave the starting rail behind,
// collect the horse at the grille and stop clear of the inner arch.
export const entry={start:41,chase:108,grille:125,arch:165,end:208}
const ahead=(p:P,a:number,d:number,side=0):P=>[
  p[0]+sin(a)*d+cos(a)*side,p[1]-cos(a)*d+sin(a)*side
]
type Blocked=(p:P)=>boolean

// Sweep the hindquarters, saddle and chest. Test intermediate headings
// when pivoting on the spot, including the rear of the horse in reverse.
function room(p:P,a:number,q:P,b:number,ground:number,blocked:Blocked){
  for(const d of [1.126,.491,-.224,-.842]){
    const s=ahead(p,a,d),t=ahead(q,b,d)
    const result=move(s,t[0]-s[0],t[1]-s[1],ground)
    if(dist(result,t)>.003||blocked(t))return false
  }
  return true
}

export function ridingHorse(home:Post){
  let pos=home.origin,angle=home.forward,ground=footing(pos)
  let progress=0,speed=0,steer=0,metres=0,lap=false
  let grade=0,trotting=0,galloping=0,step=0,arriving=false

  function stop(){
    lap=arriving=false
    speed=steer=step=0
  }
  function returnToRail(){
    stop()
    progress=0
    pos=home.origin
    angle=home.forward
    ground=footing(pos)
    grade=trotting=galloping=0
  }
  function rideIn(){
    progress=entry.start
    pos=home.at(progress)
    angle=home.heading(progress)
    ground=footing(pos)
    speed=step=gallop
    trotting=galloping=1
    arriving=lap=true
  }
  function getDown(blocked:Blocked){
    // Step down to either side. Require continuous ground to put
    // both boots on, even beside a rail or the lip of a quay.
    for(const s of [-1,1])for(const offset of [0,-.52,.68,-1.154,1.367]){
      const q=ahead(pos,angle,offset,s*1.234)
      if(!open(q)||blocked(q)||abs(footing(q,ground)-ground)>.326)continue
      if(dist(move(pos,q[0]-pos[0],q[1]-pos[1],ground),q)>.005)continue
      stop()
      return q
    }
  }
  function toggle(){
    if(lap){lap=arriving=false;return}
    if(dist(pos,home.at(progress))>.09||abs(sin((angle-home.heading(progress))*.5))>.058||progress>=home.distance){
      returnToRail()
    }
    speed=Math.max(0,speed)
    lap=true
  }
  function advance(dt:number,forward:number,turn:number,fast:boolean,blocked:Blocked){
    if(forward||turn)lap=arriving=false
    const finish=arriving?entry.end:home.distance
    const pace=arriving?gallop+(trot-gallop)*ease(progress,entry.grille,entry.arch):
      fast?(lap?trot:gallop):walk
    let goal=lap?Math.min(pace,Math.sqrt(Math.max(0,5.1*(finish-progress)))):forward*(forward<0?.944:pace)
    // Keep an interval behind carts. The horses pulling them look
    // ahead too, so both can come to rest in the same lane.
    const brake=4.74
    // See at least a stopping distance past the muzzle at every gait.
    const checks=Math.max(5,Math.ceil(speed*speed/(2*brake*.657))+1)
    if(goal>0)for(let i=1;i<=checks;i++){
      const d=1.245+i*.657
      const nose=lap?home.at(Math.min(progress+d,home.distance)):ahead(pos,angle,d)
      if(blocked(nose)){
        goal=Math.min(goal,Math.sqrt(2*brake*(i-1)*.657))
        break
      }
    }
    speed+=clamp(goal-speed,-dt*brake,dt*(goal>0?2.16:3.64))
    const spin=turn*Math.min(1.676-clamp(abs(speed)*.132,0,.526),5.2/Math.max(1,speed))
    const n=Math.max(1,Math.ceil(dt*(abs(speed)+abs(spin)*1.13)/.16))
    const start=pos,from=angle
    let held=false
    for(let i=0;i<n;i++){
      const ds=speed*dt/n
      const next=Math.min(finish,progress+ds)
      const yaw=lap?home.heading(next):angle+spin*dt/n
      const q=lap?home.at(next):ahead(pos,(angle+yaw)*.5,ds)
      if(!ds&&yaw===angle)break
      const h=footing(q,ground)
      if(abs(h-ground)>.222||!headroom(q,h)||!room(pos,angle,q,yaw,ground,blocked)){
        if(!lap&&spin&&room(pos,angle,pos,yaw,ground,blocked))angle=yaw
        speed=0
        held=true
        break
      }
      pos=q
      angle=yaw
      ground=h
      if(lap){
        progress=next
        if(progress===finish){stop();break}
      }
    }
    const change=Math.atan2(sin(angle-from),cos(angle-from))
    const travel=dist(start,pos)
    step=(travel+.49*abs(change))/dt
    steer+=(clamp(-change/dt*.213,-.315,.315)-steer)*(1-Math.exp(-7*dt))
    trotting+=(ease(step,1.753,3.682)-trotting)*(1-Math.exp(-8*dt))
    galloping+=(ease(step,trot,8.8)-galloping)*(1-Math.exp(-7*dt))
    metres+=step*dt*strideLength.trot/cycleLength(trotting,galloping)
    if(travel>.001){
      const high=footing(ahead(pos,angle,.52),ground),low=footing(ahead(pos,angle,-.727),ground)
      grade+=(clamp((high-low)/1.247,-.22,.22)-grade)*(1-Math.exp(-13*dt))
    }
    return held
  }
  return {advance,getDown,toggle,stop,returnToRail,rideIn,home,
    get pos(){return pos},get angle(){return angle},get ground(){return ground},
    get metres(){return metres},get speed(){return step},get steer(){return steer},get grade(){return grade},
    get lap(){return lap},get progress(){return progress},get trotting(){return trotting},
    get galloping(){return galloping},get arriving(){return arriving}}
}
export type Horse=ReturnType<typeof ridingHorse>
