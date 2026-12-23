import * as T from 'three'
import {type P,clamp,dist} from './geometry'
import {move} from './world'
import {boyAt,type neighbours} from './crowd'
import type {teams} from './teams'
import {under} from './wain'
import {loadModel} from './models'
import {ease} from './hoof'
import {houndRig,dogStride} from './houndRig'
import dog from '../assets/fair/hound.glb'

let parts:T.Object3D
export async function makeHound(){parts=await loadModel(dog)}

// From the sunny threshold to the pigeons, the handcart and the flowers.
// Stops give the dog time to pick up a scent or watch somebody passing.
type Mark=[x:number,z:number,pace:number,wait?:number]
const visit:Mark=[boyAt[0]+.939,boyAt[1]+.307,.96,4.14]
const marks:Mark[]=[
  [-207.116,-215.839,.94,1.17],
  [-207.738,-217.369,1.04],[-207.26,-219.17,1.16],[-205.92,-221.54,1.91],
  [-205.29,-223.78,1.86],visit,[-206.03,-225.86,1.09],
  [-204.52,-227.41,1.09],[-202.73,-227.39,1.22],[-201.14,-225.16,1.57],
  [-201.98,-223.68,1.08,4.52],[-203.59,-221.79,.93],[-203.56,-219.53,1.17],
  [-204.13,-218.67,.75,2.7],[-203.72,-216.17,1.21],[-205.97,-215.47,1.51],
]
const {sin,cos,atan2,hypot}=Math
function turn(a:number){return atan2(sin(a),cos(a))}

export function marketHound(scene:T.Scene,crowd:ReturnType<typeof neighbours>,horses:ReturnType<typeof teams>,camera:T.Camera){
  const {root,pose}=houndRig(parts)
  under(root,-.031,0,1.247,.521)
  scene.add(root)
  let p:P=[marks[0][0],marks[0][1]],yaw=2.926
  let next=1,hold=marks[0][3]!,age=0
  let pace=0,phase=0,sniff=0,look=.471,lean=0,beg=0
  const nearby:P[]=[]
  return (time:number,dt:number,eye:P)=>{
    const range=dist(p,eye)
    root.visible=range<59
    if(!root.visible){crowd.greetHound(undefined);return}
    nearby.length=0
    if(range<3.1)nearby.push(eye)
    let boy=false
    for(const {p:q,person} of crowd.people.values()){
      if(!person.root.visible||dist(p,q)>=3.1)continue
      if(dist(q,boyAt)<.023)boy=true
      else nearby.push(q)
    }
    const [x,z,speed,pause]=marks[next]
    const greeting=boy&&hold>0&&marks[next-1]===visit&&dist(p,boyAt)<1.36
    const tx=x-p[0],tz=z-p[1]
    const distance=hypot(tx,tz)
    let target=atan2(-tz,tx)
    let urgency=0
    const motion=1-Math.exp(-dt*5.61)
    // Choose a side before a meeting and look around the moving boot,
    // leaving a safe gap for the nose as well as the centre of the body.
    let shift=0
    for(const q of nearby){
      const dx=q[0]-p[0],dz=q[1]-p[1]
      const along=dx*cos(target)-dz*sin(target)
      const side=dx*sin(target)+dz*cos(target)
      if(along<-.26||along>2.42||Math.abs(side)>1.16)continue
      const amount=(1.16-Math.abs(side))*ease(along,2.38,.26)
      if(amount>Math.abs(shift))shift=amount*(side>0?1:-1)
      urgency=Math.max(urgency,ease(hypot(dx,dz),1.04,.58))
    }
    target+=shift*1.52
    if(greeting)target=atan2(p[1]-boyAt[1],boyAt[0]-p[0])
    const delta=turn(target-yaw)
    const foot=hold>0?0:Math.min(speed,pause?distance*2.15:speed)
    const desired=Math.max(foot*(1-.64*ease(Math.abs(delta),.61,1.86)),urgency*.972)
    pace+=clamp(desired-pace,-dt*2.43,dt*1.91)
    const rotation=clamp(delta*(1-Math.exp(-dt*5.916)),-dt*2.967,dt*2.967)*(greeting?.571:ease(pace,.015,.33))
    yaw+=rotation
    lean+=(clamp(delta,-.57,.57)*ease(pace,.06,.65)-lean)*motion
    const before=p
    p=move(p,cos(yaw)*pace*dt,-sin(yaw)*pace*dt)
    p=horses.separate(p,horses.obstacles)
    for(const q of nearby){
      const dx=p[0]-q[0],dz=p[1]-q[1],d=hypot(dx,dz)
      if(d<.0001||d>.895)continue
      const forward=Math.abs(dx*cos(yaw)-dz*sin(yaw))/d
      const k=(.522+.333*forward**2)/d-1
      if(k>0)p=move(p,dx*k,dz*k)
    }
    if(boy&&dist(p,boyAt)<.84){
      const k=.84/Math.max(.001,dist(p,boyAt))-1
      p=move(p,(p[0]-boyAt[0])*k,(p[1]-boyAt[1])*k)
    }
    phase=(phase+dist(before,p)/dogStride(pace))%1
    age+=dt
    hold-=dt
    if(hold<=0&&(distance<(marks[next]===visit?.086:pause?.14:.57)||age>8.5)){
      age=0
      hold=pause??0
      next=(next+1)%marks.length
    }
    const follow=turn(atan2(p[1]-eye[1],eye[0]-p[0])-yaw)
    const notice=ease(range,3.24,1.13)*ease(Math.abs(follow),1.46,1.02)
    const greet=greeting?ease(hold,.14,.67)*ease(age,.0,.53):0
    beg+=(greet-beg)*motion
    const nose=next!==1&&!greeting?ease(hold,.07,.63)*ease(age,.27,1.02)*(1-urgency):0
    sniff+=(nose-sniff)*motion
    const idle=.426*sin(time*1.791)+.192*sin(time*3.82)
    const gaze=(idle*(1-notice)+clamp(follow,-.86,.86)*notice)*(1-.813*ease(pace,.2,1.11))
    look+=(gaze*(1-.817*sniff)*(1-beg)-look)*motion
    root.position.set(p[0],0,p[1])
    root.rotation.y=yaw
    const c=camera.position
    pose(time,phase,pace,sniff,look,lean,hypot(p[0]-c.x,p[1]-c.z,c.y-.366),beg)
    crowd.greetHound(p)
    return p
  }
}
