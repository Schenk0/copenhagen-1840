import * as T from 'three'
import type {armature} from '../costume'
import {reaching} from '../handwork'
import {bowl,counter,floor} from './plan'

export const mortarPeriod=7.84
export const taps=[1.035,1.678,2.447,5.726,6.357] as const
const smooth=T.MathUtils.smoothstep
const up=new T.Vector3(0,1,0)

function pestle(root:T.Group){
  const shape=new T.LatheGeometry([
    [0,-.032],[.019,-.027],[.029,-.014],[.032,.003],[.027,.023],[.019,.067],
    [.016,.101],[.018,.219],[.022,.259],[.024,.271],[.022,.283],[.012,.29],[0,.292]
  ].map(([r,h])=>new T.Vector2(r,h)),16)
  const stone=new T.MeshStandardMaterial({color:0xe6d7b8,roughness:.467})
  stone.userData.actor=true
  const p=new T.Mesh(shape,stone)
  p.name='Pistil'
  p.layers.enable(1)
  p.castShadow=p.receiveShadow=true
  root.add(p)
  return p
}

export function grinding(root:T.Group,pose:ReturnType<typeof armature>){
  const tool=pestle(root),grip=reaching(pose)
  const palm=new T.Vector3(),axis=new T.Vector3()
  const {head,chest,spine,pelvis}=pose
  const {offset,reach}=bowl
  const table=counter.y-floor
  return (time:number)=>{
    const t=time%mortarPeriod
    let rise=0,strike=0
    for(const at of taps){
      const dt=t-at
      if(dt<-.536||dt>.247)continue
      const lift=smooth(dt,-.512,-.171)*(1-smooth(dt,-.171,.001))
      rise+=lift*(at===taps[0]||at===taps[3]?1:.819)
      strike+=smooth(dt,-.439,-.176)*(1-smooth(dt,.047,.224))
    }
    const glance=smooth(t,2.911,3.396)*(1-smooth(t,4.421,4.936))
    const turn=t*Math.PI*10/mortarPeriod+.33*Math.sin(time*1.271)
    const sweep=Math.sin(turn)*(1-strike),roll=Math.cos(turn)*(1-strike)
    pelvis.bone.position.z=.006-.017*rise
    spine.bone.rotation.set(.257-.093*rise-.071*glance,.069+.084*glance,.042*rise+.013*sweep)
    chest.bone.rotation.set(.089-.034*rise,-.132+.046*glance,-.044+.044*rise)
    head.bone.rotation.set(.515-.67*glance+.037*roll,.588*glance-.071+.053*sweep,-.081*glance)

    // The rounded nose circles the inside wall between groups of taps.
    // Keep tool, fingers and the sound cue on the same stroke clock.
    tool.position.set(offset+.036*sweep,table+.101+.137*rise,reach+.036*roll)
    axis.set(-.196+.119*sweep,.973,-.144+.155*roll).normalize()
    tool.quaternion.setFromUnitVectors(up,axis)
    palm.copy(tool.position).addScaledVector(axis,.194)
    grip(0,palm,axis)
    palm.set(offset+.126,table+.157,reach-.01)
    grip(1,palm,up)
    const {knuckle,tips}=pose.sides[1]
    knuckle.bone.rotation.z=-.466
    tips.bone.rotation.z=-.337
  }
}
