import * as T from 'three'
import {paint} from './materials'

// Skylight blocked just above the paving, also visible on the shady
// side of a street where there is no directional shadow to follow.
const plane=new T.PlaneGeometry(1,1)
let shade:T.MeshBasicMaterial|undefined
export function under(object:T.Object3D,x:number,z:number,w:number,d:number){
  shade??=new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,map:paint(128,128,c=>{
    const tint=c.createRadialGradient(64,64,0,64,64,64)
    tint.addColorStop(0,'#1b140bff')
    tint.addColorStop(.37,'#180f07a1')
    tint.addColorStop(.614,'#160f0741')
    tint.addColorStop(1,'#23140200')
    c.fillStyle=tint
    c.fillRect(0,0,128,128)
  })})
  const m=new T.Mesh(plane,shade)
  m.position.set(x,.016,z)
  m.rotation.x=-Math.PI*.5
  m.scale.set(w,d,1)
  object.add(m)
  return m
}

// Roll the patch of shade from heel to toe. The bones are in local
// space and already posed, before Three updates their world matrices.
export function shoes(root:T.Group,ankles:T.Bone[]){
  const soles=ankles.map(bone=>({bone,spot:under(root,0,0,1,1)}))
  const heel=new T.Vector3(),toe=new T.Vector3()
  return (distance:number)=>{
    for(const {bone,spot} of soles){
      // Beyond the close clothing tier the broad body shadow covers a step.
      spot.visible=distance<7.5
      if(!spot.visible)continue
      heel.set(0,-.092,-.025)
      toe.set(0,-.083,.148)
      for(let joint:T.Object3D|null=bone;joint&&joint!==root;joint=joint.parent){
        heel.applyQuaternion(joint.quaternion).add(joint.position)
        toe.applyQuaternion(joint.quaternion).add(joint.position)
      }
      const lift=Math.min(heel.y,toe.y)
      const pressure=(1-T.MathUtils.smoothstep(lift,.009,.092))*(1-T.MathUtils.smoothstep(distance,5,7.5))
      spot.visible=pressure>.02
      if(!spot.visible)continue
      const roll=T.MathUtils.clamp((heel.y-toe.y)/.117,-1,1)
      spot.position.lerpVectors(heel,toe,.5+.422*roll)
      spot.position.y=.016
      spot.rotation.set(-Math.PI/2,Math.atan2(toe.x-heel.x,toe.z-heel.z),0,'YXZ')
      spot.scale.set(.224*pressure,(.436-.197*Math.abs(roll))*pressure,1)
    }
  }
}
