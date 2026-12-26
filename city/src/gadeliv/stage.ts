import * as T from 'three'
import {resident} from '../crowd'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {Batch,dist,frame,type P} from '../geometry'
import {reaching} from '../handwork'
import {Work} from '../mason'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {footingPose} from '../posture'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import {prop} from '../world'
import type {Pitch} from './plan'

export const bone=0xeeddb8,gilt=0xd6a548,cream=0xe5c990,blue=0x30475a,red=0xa63826,
  green=0x37534a,black=0x2a2826,oak=0x865434,umber=0x503626,iron=0x514b44
export const unit=frame([0,0],1,0)
const {PI,sin,cos}=Math
const paint=new T.MeshStandardMaterial({roughness:.659,side:T.DoubleSide,vertexColors:true})
paint.userData.actor=true

export function piece(parent:T.Object3D,model:(b:Batch)=>void,material:T.Material=paint){
  const b=new Batch()
  model(b)
  const mesh=b.mesh(parent,material)!
  mesh.layers.enable(1)
  return mesh
}
export function oval(b:Batch,c:number,x:number,h:number,z:number,r:number,y=r,n=12){
  sphere(b,c,unit,x,h,-z,r,n,y)
}
export function box(b:Batch,c:number,x:number,h:number,z:number,w:number,y:number,d:number){
  b.box(c,unit,x,h,-z,w,y,d)
}

export function performer(group:T.Group,id:number,variant=0,scale=1){
  const {actor,detail,face,pose}=dressed(id,variant)
  group.add(actor)
  actor.scale.setScalar(scale)
  const grip=reaching(pose),plant=footingPose(pose)
  const palm=new T.Vector3(),hand=new T.Quaternion(),tilt=new T.Euler()
  function grasp(i:number,x:number,y:number,z:number,pitch=-.71,yaw=0,roll=0){
    hand.setFromEuler(tilt.set(pitch,yaw,roll,'YXZ'))
    grip(i,palm.set(x,y,z),hand)
  }
  function expression(t:number,range:number,smile:number,attention:number){
    detail(range)
    const w=face.morphTargetInfluences
    if(!face.visible||!w)return
    const blink=Math.abs((t+.21*sin(t*1.72))%3.88-1.94)
    w[0]=1-T.MathUtils.smoothstep(blink,.014,.089)
    w[1]=Math.min(smile,.95)
    w[2]=attention*.48
    w[3]=attention*.76
  }
  return {actor,pose,plant,grasp,grip,expression}
}
export type Tick=(t:number,d:number)=>void

export function staging(parent:T.Group,pitch:Pitch,name:string){
  const {f,p,at,yaw}=pitch
  const root=new Activity(name)
  parent.add(root)
  root.position.set(p[0],0,p[1])
  root.rotation.y=yaw
  const work=new Work(),cloth=new MarketCloth(),set=stand(f),put=dress(f)
  function occupy(x:number,z:number,w:number,d:number,contact=.66){
    prop(rectangle(f,x,-z,w,d))
    groundContact(at(x,z),-yaw,w,d,contact)
  }
  function crowd(...places:[number,number,number][]) {
    for(const [x,z,id] of places){
      const look=yaw+Math.atan2(-x,-z)
      resident(at(x,z),look,id,'watch')
    }
  }
  const tasks:Tick[]=[]
  function cue(tick:Tick){tasks.push(tick)}
  function finish(){
    cloth.mesh(work.group)
    work.finish(parent,name,p,193)
    let last=-1
    return (time:number,eye:P)=>{
      const d=dist(eye,p)
      root.visible=d<106
      if(!root.visible){last=-1;return}
      if(d>39&&last>=0&&time-last<(d>64?.116:.052))return
      last=time
      for(const tick of tasks)tick(time,d)
    }
  }
  return {f,at,root,work,cloth,set,put,occupy,crowd,cue,finish}
}
export type Stage=ReturnType<typeof staging>

// Move one spectator's palms together at each audible clap. Children
// rock forward first, then spring back onto their heels in surprise.
export function applause(stage:Stage,x:number,z:number,id:number,period:number,claps:number[],child=false){
  const {actor,pose,plant,expression,grasp}=performer(stage.root,id,2,child?.793:1)
  actor.position.set(x,0,z)
  actor.rotation.y=Math.atan2(-x,-z)
  groundContact(stage.at(x,z),0,.512,.347)
  stage.cue((time,d)=>{
    let gap=10
    for(const beat of claps){
      const offset=(time-beat+period*1.5)%period-period*.5
      gap=Math.min(gap,Math.abs(offset))
    }
    const hit=1-T.MathUtils.smoothstep(gap,.008,.105)
    const lift=1-T.MathUtils.smoothstep(gap,.152,.531)
    const pulse=.5+.5*cos(time*1.73)
    const high=lift*(.5+.5*hit)
    pose.head.bone.rotation.set(-.138-.084*lift,.046*cos(2.16*time),-.082*pulse)
    pose.spine.bone.rotation.x=.038+.066*pulse-.135*hit
    pose.pelvis.bone.position.y=.907-.066*lift+.046*high
    for(const [i,{s}] of pose.sides.entries()){
      const y=1.013+.287*lift+.059*high
      grasp(i,s*(.184-.126*hit),y,.328+.052*lift,-1.741,-s*.25,s*.23)
      plant(i,s*.132,.093,s*.066,0,s*.14,1)
    }
    expression(time+.47,d,.436+lift*.481,lift)
  })
}
export const smooth=T.MathUtils.smoothstep
export const tau=2*PI
