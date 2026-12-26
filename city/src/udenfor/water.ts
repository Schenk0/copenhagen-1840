import * as T from 'three'
import {Activity} from '../exercits/activity'
import {dressed} from '../costume'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {Batch,dist,frame,type Frame,type P} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {stand} from '../placement'
import {footingPose} from '../posture'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {angle,iron,oak,pine,rails,tar} from './rural'
import {well as f} from './site'

const {sin,cos}=Math
const high=3.463,hub=-2.337,arm=4.368,tail=3.081,water=1.778
const flat=frame([0,0],1,0)

export function trough({body,trim}:YardWork,f:Frame){
  const p=f.pos
  contact(f,0,0,5.451,1.718)
  prop(box(f,0,0,4.818,1.038))
  for(const s of sides){
    body.wood.box(tar,f,s*1.711,.168,0,.231,.316,1.159)
    body.wood.box(oak,f,0,.591,.454*s,4.714,.637,.131)
    body.wood.box(tar,f,s*2.351,.551,0,.158,.697,1.061)
    for(const x of [-2.143,-.728,.711,2.184])
      trim.iron.box(iron,f,x,.586,s*.514,.071,.644,.041)
    rod(trim.iron,iron,p(2.162*s,.834,.527),p(2.162*s,.834,-.527),.021)
  }
  body.get('water').quad(0xc2b692,p(-2.328,.754,-.454),p(-2.328,.754,.454),p(2.328,.754,.454),p(2.328,.754,-.454))
}

export function lift(w:YardWork){
  const {body,trim}=w,p=f.pos
  const place=stand(f)
  contact(f,water,0,2.61,2.61)
  prop(box(f,water,0,1.988,1.987))
  prop(box(f,hub,0,.544,.813))
  prop(box(f,hub-tail,0,.51,.464))
  turnings(body.stone,0x8e7257,f,water,0,[[.001,.897],[.815,.941],[.817,.786],[.059,.774]],20)
  body.iron.post(0x28251c,f.point(water,0),.062,.087,.778,.777,16)
  for(let i=0;i<16;i++){
    const a=2*Math.PI*i/16
    const at=(d:number,r:number,y:number)=>p(water+r*cos(a+d),y,r*sin(a+d))
    const b=at(-.188,.866,.894),d=at(.188,.866,.894)
    beam(body.stone,i%2?0xa38a66:0xbda577,b,d,.301,.178,.028)
  }
  body.wood.post(tar,f.point(hub,0),-.117,high-.48,.229,.148)
  for(const s of sides){
    beam(body.wood,oak,p(hub,high-.871,0),p(hub,high+.169,.218*s),.159,.163)
    beam(body.wood,tar,p(hub,.051,.618*s),p(hub,1.681,0),.162,.128)
  }
  rod(trim.iron,iron,p(hub,high,-.371),p(hub,high,.371),.057)
  trough(w,frame(f.point(4.642,-1.018),f.dz,-f.dx))
  rails(w,frame(f.point(2.643,-5.237),f.dx,f.dz),11.372)
  place('waterPail',3.263,1.51,.821)
  place('tub',1.117,2.263,-.327)
  onDuty(f.point(2.479,2.146),f.point(2.093,.261),7,'stoop')
  onDuty(f.point(5.481,1.456),f.point(5.688,.607),2,'talk')
  onDuty(f.point(5.798,.551),f.point(5.432,1.297),3,'watch')
}

function sweep(){
  const b=new Batch()
  rod(b,oak,[-tail,0,0],[arm,0,0],.123,8)
  for(const x of [-2.438,-2.089,-.208,.216,3.911,4.216])
    rod(b,iron,[x-.064,0,0],[x+.063,0,0],.143,9)
  for(const i of [0,1])
    b.box(i?0x74624c:0x968571,flat,-2.327,-.231-.237*i,0,.791,.227,.432)
  for(const x of [-2.587,-2.098])b.box(iron,flat,x,-.289,0,.058,.607,.453)
  return b
}

function pail(){
  const b=new Batch()
  turnings(b,oak,flat,0,0,[[0,.174],[.386,.241],[.386,.215],[.04,.158]],12)
  b.post(0x59645f,[0,0],.219,.315,.187,.217,14)
  for(const y of [.062,.317])b.post(iron,[0,0],y,y+.036,.181+y*.183,.183+y*.183,12)
  ring(b,iron,flat,0,.383,0,.238,.012)
  rod(b,pine,[0,.613,0],[0,4.124,0],.033)
  return b
}

// A well sweep gains height at the bucket as the man takes in the line.
// The pail stays plumb while its suspension point follows an arc.
export function sweepWell(parent:T.Group){
  const group=new Activity('Brøndvippen')
  group.position.set(f.x,.031,f.z)
  group.rotation.y=-angle(f)
  parent.add(group)
  const mat=new T.MeshStandardMaterial({roughness:.89,vertexColors:true,side:T.DoubleSide,
    userData:{actor:true}})
  const beam=sweep().mesh(group,mat)!,bucket=pail().mesh(group,mat)!
  const b=new Batch()
  rod(b,0x997e55,[0,0,0],[0,1,0],.019)
  const cord=b.mesh(group,mat)!
  beam.position.set(hub,high,0)
  for(const m of [beam,bucket,cord])m.layers.enable(1)
  const {actor,detail,pose}=dressed(4)
  const hands=reaching(pose),plant=footingPose(pose)
  const palm=new T.Vector3(),axis=new T.Vector3(0,1,0)
  actor.position.set(hub-tail+.156,0,-.483)
  under(actor,0,.078,.884,1.149)
  group.add(actor)
  const centre=f.point(0,0)
  let previous=-1
  return (time:number,p:P)=>{
    const range=dist(p,centre)
    group.visible=range<142
    if(!group.visible||range>43&&time-previous<.097)return
    previous=time
    const t=time%16.176
    const k=T.MathUtils.smoothstep(t,1.043,8.118)*(1-T.MathUtils.smoothstep(t,10.793,15.283))
    const a=-.091+.632*k
    beam.rotation.z=a
    bucket.position.set(hub+arm*cos(a),high+arm*sin(a)-4.073,0)
    cord.position.x=hub-tail*cos(a)
    cord.scale.y=high-tail*sin(a)
    detail(range)
    const cycle=t*3.183,sway=.978*sin(cycle)
    pose.pelvis.bone.position.y=.887-.041*k+.026*sway
    pose.pelvis.bone.rotation.y=.076*sway
    pose.spine.bone.rotation.set(.165+.117*sway,.081*sway,.067*k)
    pose.head.bone.rotation.set(-.262-.103*k,.272+.102*sin(.84*time),.024*cos(cycle))
    for(const [i,{s}] of pose.sides.entries()){
      plant(i,s*.177,.093,.132*s,0,.112*s,1)
      hands(i,palm.set(cord.position.x-actor.position.x,
        1.174+.139*s+.131*sin(cycle+s*.773)-.181*k,.481),axis)
    }
  }
}
