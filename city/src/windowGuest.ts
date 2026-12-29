import * as T from 'three'
import type {armature} from './costume'
import {reaching} from './handwork'
import {footingPose} from './posture'

const {sin,cos,PI}=Math
const {lerp,smoothstep}=T.MathUtils
const up=new T.Vector3(0,1,0),out=new T.Vector3(0,0,1)

function gesture(t:number,a:number,b:number,c:number,d:number){
  return smoothstep(t,a,b)*(1-smoothstep(t,c,d))
}

// Facing out from the room, local +X runs to the left along the sill.
// The board is .926 above the floor, from .15 to .69 ahead of the feet.
export function windowGuest(pose:ReturnType<typeof armature>,lane:boolean){
  const {pelvis,spine,chest,head,sides}=pose
  const torso=[head,chest,spine,pelvis]
  const reach=reaching(pose),plant=footingPose(pose)
  const point=new T.Vector3(),target=new T.Vector3(),wrist=new T.Euler()
  const grip=new T.Quaternion(),rotate=new T.Quaternion()
  function hand(i:number,bend:number,yaw:number,turn:number,curl:number,tilt=0){
    grip.setFromEuler(wrist.set(bend-PI/2,yaw,0,'YXZ')).multiply(rotate.setFromAxisAngle(up,turn))
    if(tilt)grip.premultiply(rotate.setFromAxisAngle(out,tilt))
    reach(i,point,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*curl*1.07
  }
  return (time:number,greeting=-1,towards=0)=>{
    const sway=sin(.851*time),breath=sin(1.895*time)
    const t=(time+.258*sin(.652*time)+.48*sin(.241*time))%(lane?19.671:26.087)
    // Only the player can prompt a wave. Unfold first if her right hand
    // is lying across the other wrist, and resume the idle pose afterwards.
    const notice=lane?gesture(greeting,0,.74,4.29,5.57):gesture(t,14.619,16.314,20.129,22.72)
    const lift=lane?gesture(greeting,.78,1.6,3.18,4.29):gesture(t,3.127,4.582,10.132,11.419)
    const rest=lane?gesture(t,8.291,10.354,13.139,14.716)*(1-notice):gesture(t,5.066,6.436,9.269,10.045)
    const fold=lane?gesture(t,7.739,9.418,13.745,15.151)*(1-notice):0
    const release=lane?0:gesture(t,12.05,13.631,20.775,22.949)
    const shade=lane?0:lift
    const lean=(lane?.86:.852)-.068*notice+.023*rest+.174*shade+.008*breath
    const turn=(lane?.018:.025)+.032*sway-.053*notice+.083*fold
    const glance=lane?lerp(.556*sin(.538*time),.876*towards,notice):
      lerp(.488*cos(.418*time)-.705*notice,.44+.136*sway,lift)
    const height=(lane?.905:.89)-.014*notice-.035*shade+.006*release
    pelvis.bone.position.set((lane?-.009:.018)+.025*rest+.011*sway,height,-.046)
    pelvis.bone.rotation.set(.288,.194*turn,0)
    spine.bone.rotation.set(.619*(lean-.288),.431*turn,-.012*rest+.009*shade)
    chest.bone.rotation.set(.381*(lean-.288),.375*turn,(lane?-.027:.033)*lift-.028*rest)
    const nod=lane?.074*gesture(greeting,.084,.331,.491,.903):0
    const pitch=lane?.641-.067*notice+nod:.449-.152*notice
    head.bone.rotation.set(pitch-lean+.123*rest+.028*breath,glance-turn,.042*sway-.155*rest)
    for(const [i,{s,hem,train}] of sides.entries()){
      plant(i,s*.142,.093,-.197+s*.029,0,s*.199,1)
      hem.bone.rotation.set(.03,0,0)
      train.bone.rotation.set(-.19,0,0)
    }

    if(lane){
      const wave=gesture(greeting,1.49,1.88,2.857,3.342)*sin((greeting-1.527)*(8.073+.627*sway))
      point.set(.132,.956,.658)
      hand(1,.067,-.312,-1.325,.162)
      point.set(-.167,.963,.624).lerp(target.set(-.223-.064*wave,1.496+.021*wave,.718),lift)
      point.lerp(target.set(.137,1.0355,.583),fold)
      point.y+=.224*fold*(1-fold)
      hand(0,lerp(.072,-1.303,lift),.193+.996*fold,1.406,.156-.083*lift+.037*fold,.338*wave)
    }else{
      // He steadies the jug by its rim. Carry his other hand with his
      // brow as he peers into the sun, then bring it clear of his nose.
      point.set(-.426,1.196,.462).lerp(target.set(-.097,.964,.614),release)
      point.y+=.493*release*(1-release)
      hand(0,lerp(-.339,.028,release),lerp(-.344,.47,release),1.625-.28*release,.43-.221*release)
      target.set(.017,.168,.148)
      for(const {bone} of torso)target.applyQuaternion(bone.quaternion).add(bone.position)
      point.set(.086,.96,.672).lerp(target,lift)
      point.z+=.28*lift*(1-lift)
      hand(1,lerp(.076,-.422,lift),lerp(-.422,-1.57+glance,lift),-1.25-.42*lift,.263-.107*lift)
    }
  }
}
