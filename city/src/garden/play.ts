import * as T from 'three'
import type {armature} from '../costume'
import {dist,type P} from '../geometry'
import {reaching} from '../handwork'
import {pt} from '../rosenborg/site'

export const players=[pt(170.886,46.13),pt(172.039,51.207)]
export const stature=[.741,.818]
const flight=[1.11,.84],hold=[1.13,.774],out=flight[0]+hold[1],cycle=out+flight[1]+hold[0]
const span=dist(players[0],players[1]),extension=.579,high=1.332

// The same clock drives the ball, both pairs of hands and the catch
// sound, including the first frame when the walkers come into earshot.
function phase(clock:number){
  const turn=clock%cycle
  const side=turn<out?0:1
  const time=turn-(side?out:0),duration=flight[side]
  return {side,time,duration}
}
export function catchAt(clock:number){
  const {side,time,duration}=phase(clock)
  return time>=duration?1-side:-1
}

function throwFrom(t:number){
  const dip=Math.sin(Math.PI*t)
  const scoop=.5-.5*Math.cos(Math.PI*t)
  return {forward:extension-.267*dip,y:high-dip*(.114+.414*scoop),lean:.141*dip}
}

export function game(parent:T.Group){
  const ball=new T.Mesh(new T.SphereGeometry(.082,18,14),
    new T.MeshStandardMaterial({color:0xac5534,roughness:.689}))
  ball.name='Boldspil i Haven'
  ball.castShadow=ball.receiveShadow=true
  ball.material.userData.actor=true
  const band=new T.Mesh(new T.TorusGeometry(.081,.0032,5,24),new T.MeshStandardMaterial({color:0xd9b57a}))
  band.rotation.x=.72
  ball.add(band)
  parent.add(ball)
  return (clock:number,p:P)=>{
    ball.visible=dist(p,players[0])<50
    if(!ball.visible)return
    const {side:i,time,duration}=phase(clock)
    const j=1-i
    const a=players[i],b=players[j]
    const t=Math.min(1,time/duration)
    const grip=throwFrom(Math.max(0,time-duration)/hold[j])
    const z=time<duration?(1-t)*extension*stature[i]+t*(span-extension*stature[j]):span-grip.forward*stature[j]
    const y=time<duration?high*((1-t)*stature[i]+t*stature[j])+4.905*time*(duration-time):grip.y*stature[j]
    ball.position.set(a[0]+(b[0]-a[0])*z/span,y+.015,a[1]+(b[1]-a[1])*z/span)
    ball.rotation.z=(i?-1:1)*Math.PI*2*t
  }
}

export function playing(pose:ReturnType<typeof armature>,index:number){
  const hands=reaching(pose),grip=new T.Vector3(),orient=new T.Quaternion(),tilt=new T.Euler()
  const {smoothstep}=T.MathUtils
  const scale=stature[index]
  pose.head.bone.scale.setScalar(1.09)
  return (clock:number)=>{
    const {side,time,duration}=phase(clock)
    const receiving=index!==side
    const caught=receiving&&time>=duration
    const t=receiving?(time-duration)/hold[index]:0
    const weight=receiving?smoothstep(time/duration,.19,.972):1-smoothstep(time,.04,.57)
    const scoop=caught?throwFrom(t):{forward:extension,y:high,lean:0}
    const look=Math.max(0,Math.sin(Math.PI*Math.min(1,time/duration)))
    const brace=.064*look*weight
    pose.pelvis.bone.position.y-=brace
    pose.chest.bone.rotation.x=.044+scoop.lean-.074*look
    pose.head.bone.rotation.set(.091-.435*look+.26*scoop.lean,.027*Math.sin(2.694*clock),.034)
    for(const [i,{s}] of pose.sides.entries()){
      const x=s*((1-weight)*.223+weight*(.062/scale+.087*look))
      const y=.944+(scoop.y-.963)*weight+.112*look
      const z=.244+(scoop.forward-.267)*weight
      grip.set(x,y,z)
      orient.setFromEuler(tilt.set(-.892-.298*weight,s*.526,.414*s))
      hands(i,grip,orient)
    }
  }
}
