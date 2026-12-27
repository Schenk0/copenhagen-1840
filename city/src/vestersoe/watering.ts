import * as T from 'three'
import {Activity} from '../exercits/activity'
import {floor} from '../faelled/yard'
import {performer,piece,smooth,tau,unit} from '../gadeliv/stage'
import {dist,random,type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {outsideHeight} from './flowers'
import {cycle,pour,spray,sprayAt} from './rhythm'
import {gardener} from './site'

const {sin,cos}=Math
const lip=.537,rise=.267,copper=0xac643e,rim=0xd2995d,dark=0x663827
const back=new T.Vector3(-.174,.006,-.091),bail=new T.Vector3(.058,.258,-.034)

function can(b:Batch){
  turnings(b,copper,unit,0,0,[[-.128,0],[-.128,.128],[-.116,.138],
    [.114,.123],[.137,.109],[.14,.094],[.089,.091]],20)
  for(const [h,r] of [[-.121,.137],[.093,.129],[.133,.118]]){
    turnings(b,rim,unit,0,0,[[h,r-.005],[h,r],[h+.009,r],[h+.009,r-.005]],20)
  }
  b.post(0x483a29,[0,0],.084,.092,.096,.096,20)
  const handle:V[]=[[-.128,.071,0],[-.147,.204,0],[-.114,.246,-.029],[-.078,bail.y,bail.z],
    [.078,bail.y,bail.z],[.114,.246,-.029],[.147,.204,0],[.128,.071,0]]
  const rear:V[]=[[-.116,-.071,-.058],[-.154,-.078,-.081],[back.x,-.056,back.z],
    [back.x,.064,back.z],[-.157,.092,-.082],[-.105,.11,-.053]]
  for(const line of [handle,rear])for(let i=1;i<line.length;i++)rod(b,dark,line[i-1],line[i],.014,7)
  const a:V=[0,-.081,.109],e:V=[0,rise+.025,lip-.05]
  rod(b,copper,a,e,.023,10)
  rod(b,rim,[0,-.081,.112],[0,-.022,.182],.031,9)
  rod(b,rim,[0,.089,.129],[0,.197,.395],.006)
  // Wide perforated rose at the end of the spout.
  const circle=(a:number,r:number,d=0):V=>[r*cos(a),rise+.899*r*sin(a)+.437*d,lip+.437*r*sin(a)-.899*d]
  for(let i=0;i<16;i++){
    const a=tau*i/16,d=tau*(i+1)/16
    b.quad(copper,circle(a,.019,.058),circle(a,.053,.008),circle(d,.053,.008),circle(d,.019,.058))
    b.quad(dark,circle(a,.053,.008),circle(a,.054),circle(d,.054),circle(d,.053,.008))
    b.tri(rim,circle(0,0),circle(a,.054),circle(d,.054))
    b.tri(0x473926,circle(a,.032,-.001),circle(a-.134,.043,-.001),circle(a+.134,.043,-.001))
  }
}

function aim(t:number,k:T.Object3D){
  const u=pour(t),lift=u*u*(3-2*u)
  const wave=-cos(tau*smooth(cycle(t),.847,7.52))*lift
  k.rotation.set(-.096+.751*lift+.014*sin(t*4.11),.425*wave-.075,0,'YXZ')
  k.position.set(.136*wave-.015,.896+.301*lift+.014*cos(2.84*t),.423-.053*wave*wave)
  return wave
}

function shower(root:T.Group){
  const r=random(18520610),pose=new T.Object3D()
  const geo=new T.OctahedronGeometry(1),mat=new T.MeshStandardMaterial({
    roughness:.138,metalness:.292,color:0xd9e8e9,opacity:.747,depthWrite:false,transparent:true,
    emissive:0x9ebfb9,emissiveIntensity:.47
  })
  mat.userData.actor=true
  const mesh=new T.InstancedMesh(geo,mat,256)
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,.86,1),.974)
  mesh.name='Vanddraaber'
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  root.add(mesh)
  const spread=Array.from({length:16},(_,i)=>{
    const a=2.4*i,k=Math.sqrt(r())
    return {dx:k*cos(a),dz:k*sin(a),speed:.864+.361*r(),width:.0027+.0021*r()}
  })
  const matrix=new T.Matrix4(),nozzle=new T.Vector3()
  return (time:number,distance:number)=>{
    mesh.visible=false
    if(distance>17)return
    let count=0
    // Each band of drops leaves a slightly earlier position of the can.
    for(let i=0;i<16;i++){
      const age=((i+time*54)%16)*.018
      const t=time-age,pressure=spray(t)
      if(pressure<.01)continue
      aim(t,pose)
      nozzle.set(0,rise,lip).applyQuaternion(pose.quaternion).add(pose.position)
      const reach=.043+.257*age,head=pressure*.376*age
      for(const {dx,dz,speed,width}of spread){
        const y=nozzle.y-pressure*age*speed-4.905*age*age+dz*.018
        if(y<outsideHeight+.27+.063*dx)continue
        const scale=width*Math.sqrt(pressure)
        matrix.makeScale(scale,scale*(2.33+age*7),scale)
        matrix.setPosition(nozzle.x+head*sin(pose.rotation.y)+dx*reach,y,
          nozzle.z+head*cos(pose.rotation.y)+dz*reach)
        mesh.setMatrixAt(count++,matrix)
      }
    }
    mesh.count=count
    mesh.visible=count>0
    if(count)mesh.instanceMatrix.needsUpdate=true
  }
}

export function watering(parent:T.Group){
  const root=new Activity('Gartnerens Vandkande')
  const h=floor(gardener)
  root.position.set(gardener.x,h,gardener.z)
  root.rotation.y=-Math.atan2(gardener.dz,gardener.dx)
  parent.add(root)
  under(root,0,.03,.84,.784)
  const {pose,plant,grasp,expression}=performer(root,1)
  const {pelvis,head,spine,chest}=pose,fingers=shapeFingers(pose,false,true)
  const metal=new T.MeshStandardMaterial({roughness:.359,metalness:.44,vertexColors:true,side:T.DoubleSide})
  metal.userData.actor=true
  const jug=piece(root,can,metal),grip=new T.Vector3()
  jug.name='Vandkande'
  const jets=shower(root)
  const feet=pose.sides.map(({s})=>floor(gardener,s*.146,s*.126)-h)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(sprayAt,eye)
    root.visible=d<74
    if(!root.visible){last=-1;return}
    if(d>20&&last>=0&&time-last<(d>43?.139:.055))return
    last=time
    const sway=aim(time,jug)
    const rest=1-pour(time)
    pelvis.bone.position.set(.067*sway,.889+.024*rest,-.025)
    spine.bone.rotation.set(.16-.093*rest,.218*sway,-.071*sway)
    chest.bone.rotation.set(.078-.058*rest,.109*sway-.08,.018*sway)
    head.bone.rotation.set(.311-.147*rest+.03*sin(1.71*time),.294*sway+.641*rest,-.016*cos(2*time))
    for(const [i,{s}]of pose.sides.entries()){
      const y=feet[i]
      plant(i,s*.146,y+.093,-s*.126,0,s*.163,1)
      grip.copy(i?bail:back).applyQuaternion(jug.quaternion).add(jug.position)
      grasp(i,grip.x,grip.y,grip.z,i?-1.262:-1.479,jug.rotation.y+(i?-.163:.125),i?1.291:.084)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.221,d,.182+.297*rest,.356)
    jets(time,d)
  }
}
