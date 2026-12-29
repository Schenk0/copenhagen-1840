import * as T from 'three'
import type {armature} from './costume'
import {reaching} from './handwork'
import {footingPose} from './posture'

const {sin,cos}=Math
const {clamp,smoothstep,lerp}=T.MathUtils

// The hands are fixed to the moulding. His lower right hand bears
// the weight, while the other steadies the top as he turns it.
const grips=[
  {at:new T.Vector3(-.281,-.051,.038),rotation:new T.Quaternion().setFromEuler(new T.Euler(-1.512,.069,-.41,'YXZ')),curl:.936,end:.72},
  {at:new T.Vector3(.275,.063,.0034),rotation:new T.Quaternion().setFromEuler(new T.Euler(-1.877,-.058,.114,'YXZ')),curl:.28,end:.6},
]
const period=17.486
const landing=10.692
const tempo=(time:number)=>time+.284*sin(.482*time)+.196*sin(.813*time)+.421*sin(.127*time)

export function pictureTap(time:number){
  const t=tempo(time)
  const age=t%period-landing
  if(age>=0&&age<.15)return 1+Math.floor(t/period)
}

// The two residents use the street clock. They can come into view at
// different moments without missing each other's change of attention.
export function picturePose(pose:ReturnType<typeof armature>,frame?:T.Group){
  const {pelvis,spine,chest,head,sides}=pose
  const reach=reaching(pose),plant=footingPose(pose)
  const point=new T.Vector3(),wrist=new T.Euler(),grip=new T.Quaternion()
  let t=0
  function gesture(a:number,b:number,c:number,d:number){
    return smoothstep(t,a,b)*(1-smoothstep(t,c,d))
  }
  function hand(i:number,curl:number,end=curl*1.11){
    reach(i,point,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*end
  }
  return (time:number)=>{
    const elapsed=tempo(time)
    t=elapsed%period
    const brief=Math.floor(elapsed/period)%3===1
    const lower=brief?8.195:9.18
    const fall=clamp((t-lower)/(landing-lower),0,1)
    // Leave a little speed at contact for the hollow knock on the plank.
    const lift=smoothstep(t,1.538,3.349)*(1-fall*fall*(2.6-1.6*fall))
    const light=gesture(1.567,2.833,3.527,5.619)+gesture(7.352,8.514,8.957,10.629)*(brief?.1:.57)
    const turn=gesture(3.616,5.58,7.237,8.799)
    const detail=gesture(4.837,5.843,6.859,8.119)
    const price=gesture(7.257,7.993,8.729,9.534)
    const bargain=gesture(12.072,12.827,13.725,14.835)
    const reply=price+bargain
    const inspect=gesture(11.25,12.895,13.31,14.777)
    const ask=gesture(.372,.71,1.187,1.636)+gesture(5.71,6.105,6.569,6.985)+reply
    const offer=gesture(1.983,2.467,3.648,4.027)+gesture(4.461,4.763,5.186,5.622)
      +gesture(9.351,9.761,10.254,10.539)+gesture(14.135,14.551,15.46,16.029)
    const breath=sin(1.622*time),sway=sin(.781*time)
    const voice=(frame?offer:ask)*(.731+.137*sin(6.414*time)+.129*cos(3.483*time))
    if(frame){
      // At rest the lower moulding bears on the middle plank. Rock the
      // top about that contact before lifting the whole frame into light.
      const show=lift*(brief?.749:1)
      const pitch=-.232+.067*show-.146*detail+.131*inspect+.019*breath
      const yaw=.047-.342*light+.388*turn+.028*sway*lift
      const roll=lift*(.041*light-.058*turn+.025*breath)
      const rest=.192*cos(pitch)-.0129*sin(pitch)
      const edge=-.192*sin(pitch)-.0129*cos(pitch)
      frame.position.set(-.008-.031*light+.071*turn-edge*sin(yaw),
        .906+rest+show*(.193+.016*breath)+.012*turn,.512-edge*cos(yaw)+show*.032)
      frame.rotation.set(pitch,yaw,roll,'YXZ')
      const lean=.216-.136*show+.057*inspect+.012*breath
      const look=gesture(.429,1.199,2.617,3.329)+gesture(4.407,5.415,8.734,9.624)+gesture(10.741,11.419,15.468,16.843)
      const nod=gesture(7.883,8.241,8.308,8.704)+gesture(14.352,14.733,14.838,15.198)
      pelvis.bone.position.set(.014*turn+.009*sway,.929-.018*(1-lift),-.019)
      pelvis.bone.rotation.set(0,.046*turn,0)
      spine.bone.rotation.set(.669*lean,.143*turn-.097*light,-.041*turn+.015*sway)
      chest.bone.rotation.set(.331*lean,.083*turn-.066*light,.024*breath)
      head.bone.rotation.set(lerp(.639-.279*lift,-.21+.135*lift,look)+.155*nod+.047*voice,
        -.034+.526*look-.167*turn+.043*sway,.034*breath-.074*detail)
      for(const [i,{at,rotation,curl,end}] of grips.entries()){
        point.copy(at).applyQuaternion(frame.quaternion).add(frame.position)
        grip.multiplyQuaternions(frame.quaternion,rotation)
        hand(i,curl,end)
      }
    }else{
      const look=gesture(.201,.893,1.546,2.384)+gesture(6.653,7.657,8.639,9.283)+gesture(11.909,12.749,15.435,16.691)
      const lean=.119+.199*detail+.121*inspect+.065*light+.018*breath
      const pointOut=gesture(3.952,5.171,5.941,7.189)
      const agree=gesture(14.747,15.035,15.173,15.488)
      pelvis.bone.position.set(-.018*pointOut+.016*sway,.929-.019*detail,-.033-.019*detail)
      pelvis.bone.rotation.set(0,-.076*reply,-.01*sway)
      spine.bone.rotation.set(.723*lean,-.068*reply+.095*pointOut,.049*detail+.02*sway)
      chest.bone.rotation.set(.277*lean,-.047*reply+.11*pointOut,-.03*breath)
      head.bone.rotation.set(lerp(.482-.161*lift,.018-.022*lift,look)-.851*lean+.134*agree,
        .052-.197*look-.167*pointOut+.151*reply+.037*sway,-.095*light+.131*detail)
      point.set(-.193+.041*pointOut,1.113+.074*pointOut+.018*breath,.241+.263*pointOut)
      grip.setFromEuler(wrist.set(-.963-.894*pointOut,.108-.035*pointOut,.416-.215*pointOut,'XZY'))
      hand(0,.338-.211*pointOut)
      // Open the left palm to ask the price, then keep the counteroffer close.
      point.set(.191+.027*(price-bargain),1.057+.123*price+.111*bargain+.018*sway,.232+.191*price+.114*bargain)
      grip.setFromEuler(wrist.set(-.83-.738*price-.351*bargain,.094+1.267*price+.651*bargain,
        -.371+.585*price+.269*bargain,'XZY'))
      hand(1,.317-.177*reply)
    }
    for(const [i,{s}] of sides.entries())plant(i,s*.139,.093,s*.062,0,s*.188,1)
    return voice
  }
}
