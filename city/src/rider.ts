import {fromHighBridge,byTheQuay} from './slotstrafik/road'
import {standingHorse} from './footpaths'
import {fladerneRide} from './fladerne/site'
import {guardRide} from './vestervold/site'
import {hussarRide} from './oestervold/site'
import {exerciseCanter,exerciseWalk} from './exercise/site'
import {promenade,escort} from './kongens/traffic'
import * as T from 'three'
import {clamp,type P} from './geometry'
import {dressed} from './costume'
import {draught} from './draught'
import type {HoofContact,PassingBeat} from './hoof'
import {reaching} from './handwork'
import {line,under} from './wain'
import {paint} from './materials'
import {pt} from './ridebane/site'
import {schoolCircuit,floor} from './ridebane/roomsPlan'
import type {Obstacle} from './teams'

const {hypot,sin,cos,atan2,PI}=Math
const tau=2*PI
type Rider=20|21|22

// Move the pelvis with the seat. The back absorbs the two beats of a
// sitting trot while the hands follow the nod of the horse's head.
export function mount(id:Rider,coat?:number){
  const aside=id===21,trot=id===20
  const horse=draught(coat??(aside?5:trot?6:0),aside?'sidesaddle':'saddle',trot?'trot':'walk')
  const {root,body,neck,head}=horse
  const {actor,detail,pose,face}=dressed(id)
  const {pelvis,spine,chest,sides}=pose
  const reach=reaching(pose)
  const grip=new T.Vector3(),axis=new T.Vector3()
  const leather=new T.Group()
  root.add(leather)
  const reins=sides.map(()=>line(leather,6,.01,true))
  const loop=line(leather,5,.009,true)
  const widths=[.168,.233,.217,.158]
  actor.rotation.y=PI/2
  actor.position.set(-.087,.681-1.146,0)
  actor.updateMatrix()
  body.add(actor)
  under(root,0,0,2.77,1.076)
  function update(time:number,metres:number,speed:number,distance:number,steer:number,look:number,seated=true,trotting=trot?1:0,
                  gallop=0,onContact?:HoofContact){
    const step=horse.update(time,metres,speed,distance,steer,look,trotting,gallop,onContact)
    actor.visible=seated
    if(!seated){leather.visible=false;return step}
    detail(distance)
    const phase=horse.phase*tau
    const t=time+id*2.761
    const moving=clamp(speed/.76,0,1)
    const balance=sin(phase)*moving
    const thrust=((1-gallop)*sin(2*phase-.36)+gallop*sin(phase-1.31))*moving
    const rise=((1-gallop)*cos(2*phase+.86)+gallop*cos(phase-.7))*moving
    // Rise a little through the stirrups on compression. Fold from the
    // hips to keep the feet under the rider and the gaze over the ears.
    const forward=gallop*(.081-.035*thrust)
    const ease=.015*sin(t*1.292)
    pelvis.bone.position.y=.937+(trot?.007:.004)*(moving-rise)+gallop*(.019-.006*rise)
    pelvis.bone.rotation.set(.033+(trot?.054:.023)*thrust+forward,.021*balance,aside?.024:-.018*balance)
    spine.bone.rotation.set(.036-(trot?.091:.051)*thrust+ease,.17*steer-.027*balance,-.018*balance)
    chest.bone.rotation.set(-.019+.013*rise-ease*.59,.186*steer+.03*sin(t*.71),.071*steer)
    pose.head.bone.rotation.set(-.016+.038*sin(t*1.318)+.022*thrust+.117*Math.abs(look),
      .42*steer+.096*sin(t*.81)+look*.312,-.025*sin(t*1.37))
    if(gallop>0){
      spine.bone.rotation.x+=gallop*(.308+.049*thrust+.52*body.rotation.z)
      chest.bone.rotation.x+=gallop*(.089+.026*thrust)
      pose.head.bone.rotation.x-=gallop*(.426-.36*body.rotation.z)
    }
    if(face.visible&&face.morphTargetInfluences){
      const blinks=Math.abs((t+.211*sin(t))%4.071-2.054)
      face.morphTargetInfluences[0]=1-T.MathUtils.smoothstep(blinks,.014,.103)
      face.morphTargetInfluences[1]=.215+.116*sin(t*.52)
      face.morphTargetInfluences[3]=.153+.221*Math.max(0,sin(t*.962))
    }
    const near=distance<57
    leather.visible=near
    if(near){
      body.updateMatrix()
      neck.updateMatrix()
      head.updateMatrix()
    }
    for(const [i,{s,hip,train,hem,eye}] of sides.entries()){
      eye.bone.rotation.y=.28*steer+.041*sin(t*1.46)
      hip.bone.rotation.x=-.023*thrust-.012*balance*s-forward
      train.bone.rotation.x=(.061+.04*sin(t*2.3)+.036*balance)*moving+gallop*(.193+.083*sin(phase-1.7+s*.4))
      train.bone.rotation.z=s*(.038+.026*sin(t*2.68)+.021*rise)
      hem.bone.rotation.x=(.028+.03*sin(t*2.55)-.032*balance)*moving+gallop*(.079-.045*rise)
      hem.bone.rotation.z=-s*.026*sin(t*1.357)
      const hand=grip.set(s*(aside?.061:.082)+.053*steer,
        1.047-.011*s+.009*rise+.012*sin(t*2.11+s),
        .413+.019*thrust+.008*sin(t*1.775+s)+.046*steer*s)
      hand.z+=gallop*(.129-.18*neck.rotation.z)
      hand.y+=gallop*(-.016+.24*neck.rotation.z)
      reach(i,hand,axis.set(-s*.106,.981,.063).normalize())
      sides[i].knuckle.bone.rotation.z=-s*1.037
      sides[i].tips.bone.rotation.z=-s*1.164
      if(!near)continue
      const rein=reins[i]
      const [a,,,,,d]=rein.points
      a.copy(hand).addScaledVector(axis,-.012)
      a.z-=.006
      a.applyMatrix4(actor.matrix).applyMatrix4(body.matrix)
      const upper=loop.points[4*i]
      upper.copy(hand).addScaledVector(axis,.039)
      upper.z-=.005
      upper.applyMatrix4(actor.matrix).applyMatrix4(body.matrix)
      d.set(.181,-.336,-s*.111).applyMatrix4(head.matrix).applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
      // Let the leather glide round the bending crest of the neck.
      for(let j=1;j<=4;j++){
        const point=rein.points[j]
        const u=j/5
        point.lerpVectors(a,d,u)
        axis.set(.811*u-.122,point.y-1.345,-s*widths[j-1])
          .applyMatrix4(neck.matrix).applyMatrix4(body.matrix)
        point.z=axis.z
        point.y-=(.034-.014*moving)*sin(PI*u)
      }
      rein.update(.001)
    }
    if(near){
      const [a,b,c,d,e]=loop.points
      b.lerpVectors(a,e,.18)
      c.lerpVectors(a,e,.52)
      d.lerpVectors(a,e,.83)
      b.x-=.081
      c.x-=.128
      d.x-=.072
      b.y-=.036
      c.y-=.124+.013*balance
      d.y-=.043
      loop.update(.002)
    }
    return step
  }
  // A trot recording already contains the opposite forefoot.
  function passing(time:number,metres:number,speed:number,distance:number,steer:number,look:number,
                   dt:number,p:P,hear?:PassingBeat){
    const step:HoofContact|undefined=hear&&distance<34?(left,front,elapsed)=>{
      if(!trot||!front)hear(p,trot,left,elapsed*dt)
    }:undefined
    update(time,metres,speed,distance,steer,look,true,undefined,0,step)
  }
  return {root,feet:horse.feet,actor,passing,update,get phase(){return horse.phase}}
}

// Independent tracks keep the horses clear of one another, even when a
// walker interrupts a lesson. The inner horse changes rein across the yard.
function track(id:Rider,route?:P[],{ground=.052,coat,range=192}:{ground?:number;coat?:number;range?:number}={}){
  const course:P[]=id===20?
    [[2,243],[21,242],[32,232],[34,212],[34,181],[31,166],[21,156],[0,155],[-21,156],[-29,168],[-34,187],[-34,216],[-32,231],[-21,242]]:
    id===21?[[0,235],[-13,232],[-23,223],[-26,204],[-24,180],[-15,167],[4,164],[19,172],[26,189],[26,210],[18,229]]:
    [[-11,219],[0,221],[11,218],[15,210],[8,202],[-9,194],[-14,185],[-8,177],[5,176],[14,182],[14,192],[2,199],[-12,206],[-15,213]]
  const path=new T.CatmullRomCurve3((route??course).map(([u,d])=>{
    const [x,z]=route?[u,d]:pt(u,d)
    return new T.Vector3(x,0,z)
  }),true)
  path.arcLengthDivisions=1024
  const length=path.getLength()
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  const at=(d:number,q:T.Vector3)=>path.getPointAt(((d/length)%1+1)%1,q)
  const pace=id===20?2.871:id===21?1.187:1.291
  const rider=mount(id,coat)
  return {rider,pace,range,ground,speed:pace,metres:0,
    position(d:number){
      at(d-1.24,a)
      at(d,b)
      at(d+1.24,c)
      const yaw=atan2(a.z-c.z,c.x-a.x)
      const turn=atan2(b.z-c.z,c.x-b.x)-atan2(a.z-b.z,b.x-a.x)
      return {x:b.x,z:b.z,yaw,steer:atan2(sin(turn),cos(turn))}
    }
  }
}

type Stall={
  p:P
  horse:ReturnType<typeof draught>
  box:Obstacle
}
const stalls:Stall[]=[]

export function horseBox(x:number,z:number,yaw:number):Obstacle{
  const dx=cos(yaw),dz=-sin(yaw)
  return {x:x+.132*dx,z:z+.132*dz,dx,dz,l:1.379,w:.524}
}

export function stableHorse(parent:T.Object3D,p:P,y:number,yaw:number,variant:number,saddle=false){
  const horse=draught(variant,saddle?'saddle':false)
  const {root}=horse
  root.name='Stable horse'
  root.position.set(p[0],y,p[1])
  root.rotation.y=yaw
  parent.add(root)
  const box=horseBox(p[0],p[1],yaw)
  standingHorse(()=>box)
  under(root,0,0,2.77,1.076)
  stalls.push({horse,p,box})
}

// Each shoe throws a little dry sand as its heel comes up at the trot.
// The dust stays at the push-off, in world space, as the horse moves on.
export function sand(scene:T.Scene,{root,feet}:ReturnType<typeof mount>){
  const map=paint(64,64,c=>{
    const tint=c.createRadialGradient(32,32,1,32,32,31)
    tint.addColorStop(0,'#cba77aec')
    tint.addColorStop(.41,'#ddbc8b89')
    tint.addColorStop(1,'#ecd5a600')
    c.fillStyle=tint
    c.fillRect(0,0,64,64)
  })
  const marks=feet.map(foot=>{
    const cloud=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
    cloud.visible=false
    scene.add(cloud)
    return {cloud,foot,ground:false,t:-1,x:0,z:0}
  })
  return function kick(time:number,speed:number,distance:number){
    for(const mark of marks){
      const {foot,cloud}=mark
      const planted=foot.position.y<.107
      if(mark.ground&&!planted&&speed>1.8&&distance<43){
        const {x,z}=foot.position,dx=cos(root.rotation.y),dz=-sin(root.rotation.y)
        mark.x=root.position.x+x*dx-z*dz
        mark.z=root.position.z+x*dz+z*dx
        mark.t=time
      }
      mark.ground=planted
      const age=(time-mark.t)*1.57
      cloud.visible=age>=0&&age<1
      if(!cloud.visible)continue
      const w=.132+.617*age
      cloud.position.set(mark.x+.122*age,root.position.y+.081+.113*age,mark.z-.061*age)
      cloud.scale.set(w,.54*w,1)
      cloud.material.opacity=.413*(1-age)**2
    }
  }
}

export function riders(scene:T.Scene){
  const school=[track(20),track(21),track(22),track(21,promenade),track(22,escort),track(20,exerciseCanter),track(22,exerciseWalk),track(20,hussarRide),track(20,guardRide),track(20,fladerneRide),
    track(20,schoolCircuit,{ground:floor,coat:1,range:68}),
    track(20,fromHighBridge,{ground:.008,coat:2}),track(21,byTheQuay,{ground:.008,coat:3})]
  for(const {rider} of school)scene.add(rider.root)
  const kick=sand(scene,school[0].rider)
  return function update(time:number,dt:number,p:P,obstacles:Obstacle[],close:Obstacle[],
      hoof:PassingBeat){
    for(const [i,stall] of stalls.entries()){
      const {horse,box}=stall
      const x=p[0]-stall.p[0],z=p[1]-stall.p[1]
      const distance=hypot(x,z)
      horse.root.visible=distance<76
      if(!horse.root.visible)continue
      const look=(box.dz*x-box.dx*z)*clamp(2-distance*.38,0,1)
      horse.update(time+i*3.921,0,0,distance,0,look)
      if(distance<38)obstacles.push(box)
      if(distance<16)close.push(box)
    }
    for(const [i,m] of school.entries()){
      const {rider,pace}=m
      const here=m.position(m.metres)
      const x=p[0]-here.x,z=p[1]-here.z
      const distance=hypot(x,z)
      let speed=pace*(1-.78*Math.abs(here.steer))
      const side=x*sin(here.yaw)+z*cos(here.yaw)
      const front=x*cos(here.yaw)-z*sin(here.yaw)
      if(distance<10&&front>0&&Math.abs(side)<1.45){
        speed*=clamp((front-2.43)*.363,0,1)
      }
      m.speed+=clamp(speed-m.speed,-dt*2.84,dt*1.12)
      m.metres+=m.speed*dt
      const {root}=rider
      root.visible=distance<m.range
      if(i===0&&!root.visible)kick(time,0,distance)
      if(!root.visible)continue
      const q=m.position(m.metres)
      root.position.set(q.x,m.ground,q.z)
      root.rotation.y=q.yaw
      const attention=clamp((5.56-distance)*.457,0,1)*clamp((front+2.42)*.47,0,1)
      rider.passing(time,m.metres,m.speed,distance,q.steer,clamp(-side*.319,-1,1)*attention,dt,[q.x,q.z],hoof)
      if(i===0)kick(time,m.speed,distance)
      if(distance>38)continue
      const body=horseBox(q.x,q.z,q.yaw)
      obstacles.push(body)
      if(distance<16)close.push(body)
    }
  }
}
