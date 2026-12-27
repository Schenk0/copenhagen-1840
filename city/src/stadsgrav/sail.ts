import * as T from 'three'
import {Batch,dist,type P,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {MarketCloth} from '../marketCloth'
import {Work,sides} from '../mason'
import {rod} from '../moulding'
import {passenger} from '../nyhavn/ferryman'
import {timber} from '../siding'
import {skiff} from '../udenfor/strand'
import {ash,oak,tar} from './kit'
import {inlet,sound} from './site'

const {sin,cos,PI,atan2}=Math

function rig(hull:T.Group){
  const mast=new Batch(),spruce=0x9f7753
  const head:V=[1.23,6.879,0]
  rod(mast,oak,[1.23,0,0],head,.073,8)
  rod(mast,tar,[1.23,6.722,0],[1.23,6.971,0],.083,8)
  rod(mast,ash,head,[3.884,.639,0],.019)
  for(const s of sides)rod(mast,tar,head,[.814,.36,.95*s],.015)
  mast.mesh(hull,timber)

  const boom=new T.Group(),spars=new Batch(),sails=new MarketCloth()
  hull.add(boom)
  boom.position.x=1.23
  rod(spars,spruce,[.096,1.433,0],[-4.128,1.776,0],.047,7)
  rod(spars,oak,[-.072,1.031,0],[-3.72,6.514,0],.041,7)
  rod(spars,tar,[-.062,6.762,0],[-.084,5.138,0],.024)
  for(let i=0;i<6;i++)rod(spars,ash,[-.123,1.481+i*.69,0],[.074,1.481+i*.69,0],.026)
  spars.mesh(boom,timber)
  // The peak is held by the diagonal sprit. Shape a belly between the
  // spars and let the wind shader lift the loose edges of the linen.
  for(let bolt=0;bolt<7;bolt++)sails.patch(5,21,.544,{field:bolt%3?0xfff4da:0xf8ebd3,trim:0xbda381,braid:0},(s,v)=>{
    const u=(s+bolt)/7
    const draw=sin(PI*u),slack=sin(PI*v)
    const x=-.091-u*(3.548+.417*v-.181*slack)
    const luff=5.163+1.236*u-v*(3.692+.904*u)
    const belly=draw*slack*(.523+.061*sin(15*v+.23))+slack*u*.137
    return {p:[x,luff-.121*draw,.041+belly],grain:[-x,luff],slack:slack*(.47*u+.223*draw),hem:Math.min(v,1-v)*4.1}
  })
  sails.mesh(boom)
  const jib=new MarketCloth()
  jib.patch(14,15,2.1,{field:0xe9d8b8,trim:0xb8a787,braid:0},(u,v)=>{
    const spread=u*v,belly=.261*sin(u*PI)*sin(v*PI)
    const x=1.391+v*.039+spread*2.311
    const h=6.487-4.684*v-.911*spread
    return {p:[x,h,.024+belly],grain:[x,h],slack:.47*belly,hem:(1-v)*5.02}
  })
  jib.mesh(hull)
  return boom
}

function sail(parent:T.Group){
  const hull=skiff(2),boom=rig(hull)
  hull.name='Under Sejl · Sortedamssøen'
  hull.userData.moving=true
  parent.add(hull)
  const seats=new T.Group()
  hull.add(seats)
  seats.position.set(-.886,-.041,0)
  const helm=passenger(seats,3,false,14)
  const bow=new T.Group()
  hull.add(bow)
  bow.position.set(.785,-.069,0)
  const guest=passenger(bow,5,true,15)
  return (time:number,eye:P)=>{
    // The near tack passes behind the low gulls. Stay on the inside of
    // their return turn and well south of the rowing party at the pier.
    const a=time*.041+.019
    const pos=inlet.point(168+36*sin(a),41-11*cos(a))
    const range=dist(eye,pos)
    if(!(hull.visible=range<305))return
    const yaw=atan2(11*sin(a),36*cos(a))-atan2(inlet.dz,inlet.dx)
    hull.position.set(pos[0],waterline+.037*sin(1.047*time),pos[1])
    hull.rotation.set(.061*sin(yaw-.31)+.032*sin(.863*time),yaw,.014*cos(1.241*time),'YXZ')
    boom.rotation.y=.407*sin(yaw-.31)+.069*sin(.727*time)
    helm(time,range)
    guest(time,range)
  }
}

// Ropes keep a little slack as the skiff rides up and down between its
// stakes. Place the shore end of each line entirely beyond walking ground.
function moored(parent:T.Group){
  const group=new T.Group(),hull=skiff(0)
  group.name='Fortøjning ved den nordre Bred'
  group.userData.moving=true
  parent.add(group)
  group.add(hull)
  const scale=.823
  hull.scale.setScalar(scale)
  const anchor=sound.point(136.54,4.731)
  const timberwork=new Work()
  const line=new T.TubeGeometry(new T.CatmullRomCurve3([
    new T.Vector3(),new T.Vector3(.5,-.137,0),new T.Vector3(1,0,0)
  ]),10,.017,5)
  const hemp=new T.MeshLambertMaterial({color:0x968060})
  const ropes=sides.map(s=>{
    const mesh=new T.Mesh(line,hemp)
    group.add(mesh)
    const u=136.54+s*4.479,n=s>0?3.161:5.792,h=s>0?-.29:-.481
    const at=sound.point(u,n)
    timberwork.wood.post(tar,at,-1.69,h,.117,.086)
    for(let i=0;i<3;i++)timberwork.wood.post(ash,at,h-.173+.03*i,h-.147+.03*i,.107)
    mesh.position.set(at[0],h-.128,at[1])
    const offset=new T.Vector3()
    return ()=>{
      offset.set(s*scale*3.994,.557,0).applyQuaternion(hull.quaternion).add(hull.position).sub(mesh.position)
      mesh.scale.x=offset.length()
      mesh.rotation.set(0,-atan2(offset.z,offset.x),atan2(offset.y,Math.hypot(offset.x,offset.z)),'YXZ')
    }
  })
  timberwork.finish(parent,'Fortøjningspæle',anchor,185)
  onDuty(sound.point(139.37,-.63),anchor,4,'watch')
  onDuty(sound.point(138.11,-1.038),sound.point(139.37,-.63),19,'talk')
  return (time:number,eye:P)=>{
    if(!(group.visible=dist(anchor,eye)<182))return
    hull.position.set(anchor[0],waterline+.026*sin(time*1.14),anchor[1])
    hull.rotation.set(.041*cos(time*1.32),-atan2(sound.dz,sound.dx)-.163+.048*sin(time*.466),.023*sin(time*1.643),'YXZ')
    for(const lead of ropes)lead()
  }
}

export function lakeBoats(parent:T.Group){
  const passing=sail(parent),tethered=moored(parent)
  onDuty(inlet.point(162.66,-.469),inlet.point(170,13),9,'watch')
  onDuty(inlet.point(163.59,-.666),inlet.point(160,6),10,'talk')
  return (time:number,eye:P)=>{
    passing(time,eye)
    tethered(time,eye)
  }
}
