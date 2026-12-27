import {Euler,type Group,MathUtils,Quaternion,Vector3} from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {Batch,dist,frame,type P} from '../geometry'
import {reaching} from '../handwork'
import {solid} from '../materials'
import {rod} from '../moulding'
import {footingPose} from '../posture'
import {stableHorse} from '../rider'
import {under} from '../wain'
import {groom,horse,stall as f} from './plan'

const {sin,cos,PI}=Math

function curryBrush(group:Group){
  const b=new Batch(),p=frame([0,0],-1,0)
  const rim=(i:number,n:number,k=1)=>p.pos(.058*k*cos(i*PI/6),.102*k*sin(i*PI/6),n)
  for(let i=0;i<12;i++){
    b.tri(0x98603c,rim(i,.034),rim(i+1,.034),[0,0,.034])
    b.quad(0x845431,rim(i,.034),rim(i+1,.034),rim(i+1,.061),rim(i,.061))
    b.quad(i%2?0x624632:0x503826,rim(i,.06,.93),rim(i+1,.06,.93),rim(i+1,.107,1.08),rim(i,.107,1.08))
    b.tri(0x443329,rim(i,.107,1.08),rim(i+1,.107,1.08),[0,0,.107])
  }
  for(const s of [-1,1]){
    rod(b,0x714029,[s*.049,-.003,.042],[s*.036,.004,-.027],.012,5)
    b.box(0xc19656,p,s*.052,0,.036,.009,.022,.021)
  }
  b.box(0x673c25,p,0,.005,-.026,.082,.038,.009)
  const material=solid.clone()
  material.userData.actor=true
  const mesh=b.mesh(group,material)!
  mesh.name='Hestebørste'
  mesh.layers.enable(1)
  return mesh
}

// The horse's local x runs nosewards. The groom looks across its ribs,
// so his negative x runs in the same direction. Keep both soles planted
// while he follows each stroke, then lift the bristles on the return.
export function tend(parent:Group){
  stableHorse(parent,f.point(horse.x,horse.n),.013,Math.atan2(f.dx,f.dz),1)
  const here=f.point(groom.x,groom.n),root=new Activity('Staldkarlen')
  root.position.set(here[0],.014,here[1])
  root.rotation.y=Math.atan2(-f.dx,-f.dz)
  parent.add(root)
  const {actor,detail,pose,face}=dressed(1,3)
  root.add(actor)
  under(root,0,.024,.883,1.034)
  const plant=footingPose(pose),grip=reaching(pose),brush=curryBrush(root)
  const hold=new Vector3(),palm=new Quaternion(),rotation=new Euler()
  const rest=new Quaternion().setFromEuler(new Euler(-.292,1.017,-.352,'YXZ'))
  const range=groom.x-horse.x
  let last=-1
  return (time:number,pos:P)=>{
    const d=dist(here,pos)
    root.visible=d<54
    if(!root.visible||d>15&&time-last<.094)return
    last=time
    detail(d)
    const phase=time*4.697+.233*sin(time*1.721)
    const breathe=sin(time*2.59),glance=Math.max(0,cos(.677*time))**6
    const stroke=1-.86*glance
    const draw=stroke*sin(phase),lift=stroke*Math.max(0,-cos(phase))
    pose.pelvis.bone.position.set(draw*.023,.883+.008*breathe-.013*draw,.019)
    pose.pelvis.bone.rotation.set(.023,-.067+.053*draw,-.022*draw)
    pose.spine.bone.rotation.set(.162+.037*draw,-.039+.092*draw,.019*draw)
    pose.chest.bone.rotation.set(.037+.011*breathe,-.085+.059*draw,-.021)
    pose.head.bone.rotation.set(.336+.132*draw-.282*glance,-.249+.136*draw-.481*glance,.053)
    plant(0,-.17,.093,.092,0,-.218,1)
    plant(1,.154,.093,-.126,0,.164,1)
    brush.position.set(-.263+.113*draw,1.217-.136*draw+.028*sin(time*.737),range-.422-lift*.085)
    brush.rotation.set(-.121*draw,.09*draw,-.398+.131*draw)
    palm.setFromEuler(rotation.set(-.051,-1.038,brush.rotation.z,'ZXY'))
    grip(0,brush.position,palm)
    grip(1,hold.set(.184,1.296+.006*breathe,range-.344),rest)
    if(face.visible&&face.morphTargetInfluences){
      face.morphTargetInfluences[0]=1-MathUtils.smoothstep(Math.abs((time+1.347)%3.781-1.947),.014,.099)
    }
  }
}
