import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,oval,performer,piece,smooth,unit} from '../gadeliv/stage'
import {position} from '../gates/site'
import {dist,type P} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {beam} from '../timbers'
import {under} from '../wain'
import {fall,hinge,pull} from './cabinet'
import {axis,desk,joiner,showman} from './plan'
import {board,shaving} from './workshop'

const {sin,cos,PI}=Math
export const cabinetCycle=8.957,cabinetContacts=[2.638,7.621] as const
const start=.057,stop=.726,period=6.51,stroke=1.52

function strokePhase(beat:number){
  return beat<3*stroke?beat%stroke:0
}

// Normalised speed of the cutting edge. The lifted return is silent.
export function planeStroke(time:number){
  const u=(strokePhase(time%period)-start)/(stop-start)
  return u>0&&u<1?4*u*(1-u):0
}

function demonstrate(parent:Group){
  const root=new Activity('Chatollets skriveklap')
  parent.add(root)
  root.position.set(desk.x,0,desk.z)
  root.rotation.y=-Math.atan2(desk.dz,desk.dx)
  const pivot=.041,cover=piece(root,b=>fall(b,unit))
  cover.position.set(0,hinge,-pivot)
  const runners=piece(root,b=>{
    for(const x of [-.462,.462]){
      box(b,0x6a351f,x,hinge-.047,.222,.056,.049,.444)
      box(b,0xcc9846,x,hinge-.047,0,.061,.047,.012)
    }
  })
  const [u,n]=position(desk,showman)
  const {actor,pose,plant,grasp,expression}=performer(root,1,2)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(u,0,-n)
  actor.rotation.y=PI/2
  under(root,u,-n,.759,.771)
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,showman)
    root.visible=range<51
    if(!root.visible||range>13&&time-last<.084)return
    last=time
    const t=time%cabinetCycle
    const turn=smooth(t,.753,cabinetContacts[0])-smooth(t,5.786,cabinetContacts[1])
    const look=smooth(t,2.864,3.737)-smooth(t,4.924,5.586)
    const a=turn*PI/2,wave=sin(1.862*time)
    cover.rotation.x=-a
    runners.position.z=-.048-.384*sin(a)
    // The hand follows the brass knob in an arc, passing below the
    // writing surface when the desk rests on its two sliding supports.
    const h=hinge+pull.y*cos(a)-pull.n*sin(a)
    const reach=pivot+pull.y*sin(a)+pull.n*cos(a)
    pelvis.bone.position.set(.007*wave+.046*turn,.925-.118*turn,.031*turn)
    spine.bone.rotation.set(.103+.294*turn,.089*look,-.058*turn)
    chest.bone.rotation.set(.047+.125*turn+.012*wave,.127*look,.023*wave)
    head.bone.rotation.set(.283+.132*turn-.71*look+.022*wave,
      -.217+.431*turn+.699*look,.023*wave-.074*look)
    plant(0,-.153,.093,-.132,0,-.216,1)
    plant(1,.143,.093,.083,0,.301,1)
    for(const {hem,hip,s} of pose.sides){
      hem.bone.rotation.x=Math.min(0,hip.bone.rotation.x*.926)
      hem.bone.rotation.z=s*.029+hip.bone.rotation.z
    }
    grasp(0,-.069-n,1.391,-.627-u,-1.182,-.341,-.235)
    grasp(1,reach-n,h,pull.x-u,-1.438-.155*turn,-.611-.515*turn,.199)
    expression(time,range,.134+.524*look,.454*(1-look))
    if(range<8)fingers(time,0,0)
  }
}

function planeStock(parent:Group){
  const root=new Activity('Ved Høvlebænken')
  parent.add(root)
  const floor=.019,z=board.d+position(axis,joiner)[1],yaw=-2.273
  root.position.set(joiner[0],floor,joiner[1])
  root.rotation.y=-Math.atan2(axis.dz,axis.dx)
  under(root,0,0,.986,.875)
  const {actor,pose,plant,grasp,expression}=performer(root,3,2)
  actor.rotation.y=yaw
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,false)
  const plane=piece(root,b=>{
    box(b,0x68351e,0,.009,0,.372,.018,.097)
    beam(b,0xbb7137,[-.186,.053,0],[.186,.053,0],.078,.097,.009)
    beam(b,0x413b32,[0,.019,0],[.074,.211,0],.018,.068,.003)
    beam(b,0xe2aa56,[-.029,.066,0],[.022,.164,0],.032,.073,.006)
    rod(b,0x682f19,[-.096,.074,0],[-.139,.152,0],.028,9)
    rod(b,0x682f19,[-.139,.151,0],[-.168,.181,0],.026,9)
    oval(b,0x75381c,-.166,.177,0,.029,.03,8)
    oval(b,0x7d3c21,.122,.089,0,.052,.041,9)
  })
  const curl=piece(root,b=>shaving(b,unit,0,0,0,.044))
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,joiner)
    root.visible=range<28
    if(!root.visible||range>11&&time-last<.08)return
    last=time
    const t=time%period,phase=strokePhase(t)
    const cut=smooth(phase,start,stop)-smooth(phase,.813,1.461)
    const lift=smooth(phase,stop,.909)-smooth(phase,1.288,1.483)
    const glance=smooth(t,4.497,5.044)-smooth(t,5.797,6.32)
    const lean=cut-.13*glance,breath=sin(time*2.67)
    pelvis.bone.position.set(-.065+.122*cut,.884-.075*lean,.023+.162*cut)
    spine.bone.rotation.set(.262+.261*lean,.063*cut-.054,-.057*cut)
    chest.bone.rotation.set(.131+.093*lean+.009*breath,.087*cut,.014*breath)
    head.bone.rotation.set(.624-.391*cut-.462*glance+.013*breath,
      -.167+.314*cut+.557*glance,-.057*cut)
    plant(0,-.168,.093,-.173,0,-.312,1)
    plant(1,.166,.093,.258,0,.139,1)
    const x=-.174-.493*cut,h=board.y-floor+.042*lift
    plane.position.set(x,h,z)
    for(const [i,{s}] of pose.sides.entries()){
      const u=x-.122*s
      grasp(i,u*cos(yaw)-z*sin(yaw),h+(i?.131:.108),u*sin(yaw)+z*cos(yaw),
        i?-.829:-.653,.448*s,-.233*s)
    }
    // The edge cuts only on the push. Let each ribbon fall free of the
    // bench from the same point, even when distant frames are skipped.
    const dt=Math.max(0,phase-stop)
    const radius=smooth(phase,.092,.628)-smooth(phase,1.166,1.247)
    curl.visible=radius>0
    if(curl.visible){
      curl.scale.setScalar(radius)
      curl.rotation.set(3.83*dt,1.77*dt,-1.919*cut-8.92*dt)
      curl.position.set(-.201-.493*(dt?1:cut)-.643*dt,
        board.y-floor+.093+.041*radius+.246*dt-4.905*dt*dt,z+.039+1.155*dt)
    }
    expression(time,range,.07+.169*glance,.639-.311*glance)
    if(range<8)fingers(time,0,0)
  }
}

export function overgadeActivity(parent:Group){
  const display=demonstrate(parent),stock=planeStock(parent)
  return (time:number,eye:P)=>{
    display(time,eye)
    stock(time,eye)
  }
}
