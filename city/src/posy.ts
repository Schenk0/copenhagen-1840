import * as T from 'three'
import type {P} from './geometry'
import type {armature} from './costume'
import {reaching} from './handwork'

// Keep both sets of hands in the seated woman's frame. The buyer stands
// a little to the side of the roses so she can lean across the bare gap.
export const flowerSeat:P=[-201.05,-221.841]
export const stallAngle=-1.314
const up=new T.Vector3(0,1,0)
const customer=new T.Vector3(-.397,0,1.374)
const turn=Math.atan2(-customer.x,-customer.z)
const place=customer.clone().applyAxisAngle(up,stallAngle)
export const flowerBuyer:[number,number,number]=[
  flowerSeat[0]+place.x,flowerSeat[1]+place.z,stallAngle+turn
]

const {sin,cos}=Math
const {smoothstep,lerp}=T.MathUtils
const across=new T.Quaternion().setFromAxisAngle(up,turn)
const back=across.clone().invert()
const ahead=new T.Vector3(0,0,1)

/** One binding and two grips. The posy stays on the stall's root even
 * while the buyer has it. Both women sample the same path from street
 * time, independently of when their rigs entered the camera's range. */
export function chooseFlowers(pose:ReturnType<typeof armature>,posy?:T.Group){
  const {head,pelvis,chest,spine,sides}=pose
  const reach=reaching(pose)
  const stem=new T.Vector3(),axis=new T.Vector3(),point=new T.Vector3(),target=new T.Vector3()
  const grip=new T.Quaternion(),closed=new T.Quaternion(),wrist=new T.Euler()
  const expression={voice:0,scent:0}
  let beat=0
  function gesture(a:number,b:number,c:number,d:number){
    return smoothstep(beat,a,b)*(1-smoothstep(beat,c,d))
  }
  function hand(i:number,curl:number){
    reach(i,point,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*curl*1.07
  }
  // The thumb lies above the other fingers. Seat the binding in the
  // crook of the hand, leaving the cut ends clear of the lower fist.
  function grasp(i:number,hold:number,height:number,curl:number){
    target.copy(stem).addScaledVector(axis,height)
    target.z+=.023
    point.lerp(target,hold)
    grip.slerp(closed.setFromUnitVectors(ahead,axis),hold)
    hand(i,lerp(curl,.94,hold))
  }
  return (time:number)=>{
    const t=time+.42*sin(time*.521)+.74*sin(time*.191)+.86*sin(time*.106)
    beat=t%16.8
    // Break up the exchange with a longer look at the roses on display.
    const compare=Math.floor(t/16.8)%3===1
    const show=gesture(1.38,2.964,10.52,11.878)*(compare?.43:1)
    const roses=compare?gesture(2.779,3.664,5.617,6.412):gesture(13.716,14.54,15.137,16.341)
    const buyer=compare?0:gesture(2.214,3.166,9.968,10.827)
    const seller=compare?1:1-gesture(3.51,4.278,8.825,9.631)
    const inspect=compare?0:gesture(4.05,5.291,8.191,9.433)
    const smell=compare?0:gesture(5.637,6.53,7.236,7.907)
    const support=compare?0:gesture(4.65,5.517,7.277,8.091)
    const ask=gesture(7.927,8.41,8.863,9.264)+gesture(12.74,13.191,13.925,14.624)
      +(compare?gesture(3.21,3.655,4.23,4.742):0)
    const offer=gesture(.512,.984,2.235,2.672)+gesture(4.968,5.411,5.936,6.27)
      +gesture(11.282,11.648,12.055,12.582)+gesture(15.226,15.53,15.951,16.478)
    const nod=gesture(11.59,11.932,12.035,12.329)
    const breathe=sin(1.726*time),sway=sin(.924*time)
    const voice=(posy?offer:ask)*(.721+.15*sin(t*5.87)+.118*cos(t*3.47))
    expression.voice=voice
    expression.scent=posy?0:smoothstep(smell,.41,.979)

    // Raise the stems first. Hold them still between the two hands
    // before either lets go, then tip the flowers towards her face.
    stem.set(-.081+.028*sway,.829+.013*breathe,.364)
    stem.lerp(point.set(-.194,1.103,.703),show)
    point.set(-.096+.042*smell+.029*sway*(1-smell),
      1.085+.145*smell+.008*breathe,.43-.053*smell)
    stem.lerp(point.applyQuaternion(across).add(customer),inspect)
    axis.set(-.06+.096*sway,1,.147+.052*breathe)
    point.set(.133+.284*cos(1.717*time)*(1-smell),1,.128-.374*smell)
    axis.lerp(point.applyQuaternion(across),inspect).normalize()

    if(posy){
      posy.position.copy(stem)
      posy.quaternion.setFromUnitVectors(up,axis)
      const lean=show*(.53+.47*seller)
      const look=gesture(.344,1.294,9.316,10.664)+gesture(11.316,11.986,14.153,15.721)
      pelvis.bone.position.x=-.023*lean+.011*sway
      spine.bone.rotation.set(.103+.229*lean,-.135*lean,.024*sway)
      chest.bone.rotation.set(.068+.029*voice,-.102*lean,.028*lean)
      head.bone.rotation.set(.251-.643*look-.31*lean+.051*voice,-.093-.151*look+.043*sway,.061*breathe)
      point.set(-.186,.717+.044*voice,.422+.034*sway)
      grip.setFromEuler(wrist.set(-1.165,-.48,.21,'XZY'))
      grasp(0,seller,-.051,.316)
      // The free hand straightens the spray, then opens towards the tray.
      point.set(.051+.151*show,.871-.144*show+.051*voice+.012*sway,.359+.057*voice+.041*show)
      grip.setFromEuler(wrist.set(-1.189-.237*show,.21+1.062*show,-.869+.661*show,'XZY'))
      hand(1,.296-.157*voice)
    }else{
      stem.sub(customer).applyQuaternion(back)
      axis.applyQuaternion(back)
      const lean=show*(1-inspect)
      const tilt=.106+.344*lean+.063*smell+.06*voice+.109*roses
      pelvis.bone.position.set(.022*sway,.912-.024*lean,-.028-.023*lean)
      pelvis.bone.rotation.set(0,.044*lean,.024*sway)
      spine.bone.rotation.set(tilt,.101*lean,.047*lean)
      chest.bone.rotation.set(.041+.044*lean,.063*lean-.081*ask-.195*roses,-.017*sway)
      head.bone.rotation.set(.248+.231*inspect+.178*smell+.151*nod-.72*tilt+.241*roses,
        -.106*inspect-.107*lean+.073*sway-.522*roses,-.067*inspect+.041*breathe)
      point.set(-.211-.205*roses,.977+.126*show+.017*breathe+.118*roses,.182+.187*show+.277*roses)
      grip.setFromEuler(wrist.set(-.896-.411*roses,-.387+.918*roses,.426-.793*roses,'XZY'))
      grasp(0,buyer,.047,.26-.166*roses)
      const close=inspect*(1-ask)
      point.set(.193+.125*ask-.133*close+.035*lean,.978+.145*ask+.164*close+.053*lean,
        .167+.286*ask+.209*close+.11*lean)
      grip.setFromEuler(wrist.set(-.631-.766*ask-.617*close-.343*lean,.09+1.137*ask,-.697+.851*ask,'XZY'))
      grasp(1,support,-.047,.263-.169*ask)
    }
    return expression
  }
}
