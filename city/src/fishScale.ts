import * as T from 'three'
import type {armature} from './costume'
import {footingPose} from './posture'
import {reaching} from './handwork'
import {weighing} from './weighing'

const {sin,cos,exp,PI}=Math
const {smoothstep,lerp}=T.MathUtils
const period=14.912,load=3.191,unload=9.423
const clock=(time:number)=>time+.163*sin(.796*time)+.438*sin(.273*time)
const up=new T.Vector3(0,1,0)

// A single brass-on-brass tap as the last weight touches the pan.
export function scaleTap(time:number){
  const now=clock(time),t=now%period
  if(t>=load&&t<load+.246)return Math.floor(now/period)
}

export function fishScale(root:T.Group,pose:ReturnType<typeof armature>){
  const balance=weighing(root),reach=reaching(pose),plant=footingPose(pose)
  const {pelvis,spine,chest,head,sides}=pose
  const aim=new T.Vector3(),pinch=new T.Vector3(),wrist=new T.Euler()
  const grip=new T.Quaternion(),roll=new T.Quaternion()
  let t=0
  function gesture(a:number,b:number,c:number,d:number){
    return smoothstep(t,a,b)*(1-smoothstep(t,c,d))
  }
  function hand(i:number,bend:number,yaw:number,turn:number,curl:number,contact:number){
    grip.setFromEuler(wrist.set(bend-PI/2,yaw,0,'YXZ')).multiply(roll.setFromAxisAngle(up,turn))
    // Offset from the palm to the thumb and index finger, or the two resting fingertips.
    if(i)pinch.set(.0266,.002,-.0365)
    else pinch.set(-.0435,.050,-.01)
    aim.addScaledVector(pinch.applyQuaternion(grip),contact)
    reach(i,aim,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*curl*1.14
  }
  return (time:number)=>{
    t=clock(time)%period
    // The heavier pan rests on the case. A small weight brings the
    // beam past level and back. The hanging pans lag the beam.
    const age=Math.max(0,t-load),out=Math.max(0,t-unload)
    const level=exp(-1.169*age)*(cos(3.783*age)+.309*sin(3.783*age))
    const drop=smoothstep(out,0,.543)
    const swing=.058*exp(-1.72*age)*sin(5.14*age)-.044*exp(-2.31*out)*sin(5.14*out)
    const transfer=gesture(1.48,load,unload,11.076)
    const lift=4*transfer*(1-transfer)
    const knob=balance.move(.316*lerp(level,1,drop),swing,transfer,lift)
    const take=gesture(.456,1.334,load+.132,4.157)+gesture(8.224,9.281,11.167,12.068)
    const brace=gesture(.226,1.159,4.452,5.475)+gesture(7.993,8.781,11.362,12.266)
    const check=gesture(3.792,4.936,5.265,6.293)
    const glance=gesture(5.518,6.264,7.798,8.518)+gesture(11.869,12.743,13.966,14.897)
    const voice=gesture(6.221,6.551,7.266,7.576)+gesture(12.673,12.983,13.632,13.887)
    const breath=sin(1.87*time),sway=sin(1.01*time)
    const lean=.214+.388*take+.11*take*(1-transfer)+.217*check+.178*brace-.138*glance+.013*breath
    const turn=-.16+.148*transfer+.048*sway
    pelvis.bone.position.set(.024*take+.012*sway,.909-.054*take,-.039-.04*take)
    pelvis.bone.rotation.set(.053*take,turn*.286,.031*brace)
    spine.bone.rotation.set(.672*lean,.48*turn,-.048*take+.037*check)
    chest.bone.rotation.set(.328*lean,.234*turn,-.061*take+.022*sway)
    const follow=.864-.693*lean-.802*glance-.407*check+take*(.056-.104*transfer+.115*lift)
    const look=.126+take*(-.217+.237*transfer-.086*lift)-.191*check+(t<9?-.453:.292)*glance
    head.bone.rotation.set(follow+.045*voice*sin(5.48*time),look+.038*sway,.061*check-.049*take)
    for(const [i,{s,hem,train}] of sides.entries()){
      plant(i,s*.134,.093,s*.094,0,.18*s,1)
      hem.bone.rotation.set(-.094-.094*take,0,-.015*sway)
      train.bone.rotation.set(.029,0,.032*brace)
    }

    // Steady the finial with one hand while the other brings the
    // knobbed weight in through the gap between the two rear cords.
    aim.set(-.327+.024*sway,.938+.165*voice+.028*breath,.247+.194*voice)
    aim.lerp(balance.finial,brace)
    aim.y+=.21*brace*(1-brace)
    hand(0,lerp(.266-.21*voice,-.064,brace),lerp(.203,.342,brace),.14+1.573*brace-.87*voice,.273-.098*brace,brace)
    aim.set(.297+.026*sway,.949+.033*breath+.171*glance,.271+.127*glance)
    aim.lerp(knob,take)
    aim.y+=.214*take*(1-take)
    const bend=lerp(.21-.184*glance,.828-.41*transfer-.438*lift,take)
    const yaw=lerp(-.171,-.64+.319*transfer-.211*lift,take)
    hand(1,bend,yaw,-.351-1.615*take,.257+.383*take,take)
    return voice*(.718+.177*sin(time*4.616))
  }
}
