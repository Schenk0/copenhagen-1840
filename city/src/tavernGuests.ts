import * as T from 'three'
import type {armature} from './costume'
import {reaching} from './handwork'
import {movableTankard} from './vaertshuus/vessels'

const {sin,cos,PI}=Math
const {lerp,smoothstep}=T.MathUtils
const period=18.7,down=6.126
const clock=(time:number)=>time+.221*sin(.752*time)+.631*sin(.273*time)
const across=new T.Vector3(1,0,0),up=new T.Vector3(0,1,0)
const place=new T.Vector3(.009,.789,.589)

// Use the same street time as the pair, even when only one bench is visible.
export function tavernTap(time:number){
  const beat=clock(time)
  const t=beat%period
  if(t>=down&&t<down+.28)return Math.floor(beat/period)
}

export function tavernGuests(root:T.Group,pose:ReturnType<typeof armature>,drink:boolean){
  const {pelvis,spine,chest,head,sides}=pose
  const torso=[spine,chest,head]
  const free=drink?1:0,s=sides[free].s
  const mug=drink?movableTankard(root):null
  const reach=reaching(pose)
  const point=new T.Vector3(),rim=new T.Vector3(),lip=new T.Vector3()
  const grip=new T.Quaternion(),q=new T.Quaternion(),tilt=new T.Quaternion(),wrist=new T.Euler()
  let t=0
  function gesture(a:number,b:number,c:number,d:number){
    return smoothstep(t,a,b)*(1-smoothstep(t,c,d))
  }
  function say(a:number,b:number){
    return gesture(a,a+.204,b-.179,b)*(.737+.152*sin(5.3*t)+.104*cos(3.69*t))
  }
  function hand(i:number,pitch:number,yaw:number,roll:number,curl:number){
    grip.setFromEuler(wrist.set(pitch-PI/2,yaw,0,'YXZ')).multiply(q.setFromAxisAngle(up,roll))
    reach(i,point,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*curl*1.07
  }

  return (time:number,_distance:number)=>{
    const now=clock(time)
    t=now%period
    // On the second exchange he acknowledges her with the tankard
    // and a nod, keeping his eyes on her instead of taking a drink.
    const pause=Math.floor(now/period)%3===1
    const sway=sin(.873*time),breath=sin(1.947*time)
    const voice=mug?say(6.649,8.357)+say(8.691,9.823)+say(12.581,14.04)+say(16.728,17.704)
      :say(.291,2.284)+say(2.567,3.825)+say(4.282,6.17)+say(10.349,12.158)
    const beat=voice*sin(5.173*time)
    const door=pause?0:mug?gesture(14.573,15.187,15.852,16.788):gesture(14.037,14.659,15.733,16.312)
    const nod=mug?gesture(11.423,11.704,11.805,12.183)+(pause?gesture(3.43,3.713,3.791,4.173):0)
      :gesture(7.21,7.521,7.587,7.864)+gesture(9.062,9.411,9.448,9.857)
    const remark=mug?gesture(12.327,12.95,13.674,14.609):gesture(4.711,5.251,5.713,6.583)
    const offer=remark+(mug?gesture(6.363,7.156,9.225,10.43):gesture(.134,.839,3.271,4.383))
    const explain=mug?0:gesture(10.098,10.833,11.573,12.718)
    const raise=gesture(.769,1.774,5.093,down)
    const salute=pause?gesture(1.935,2.84,3.782,5.071):0
    const sip=pause?0:gesture(1.935,2.734,4.331,5.071)
    const tip=pause?0:gesture(2.768,3.737,4.046,4.732)
    const glance=mug?gesture(.238,.723,1.366,2.051)+gesture(4.858,5.589,6.078,6.709)
      :gesture(2.28,2.814,3.334,3.837)+gesture(9.954,10.492,10.854,11.368)
    const lean=(mug?.198-.149*tip-.102*raise+.048*glance:.088+.216*offer+.124*explain)
      +.027*beat+.041*nod+.012*breath
    const turn=(mug?-.248:.494)*door-.073+(mug?.056:-.059)*offer+.063*raise+.019*sway
    pelvis.bone.position.x=.009*sway-.017*offer
    spine.bone.rotation.set(lean*.718,turn*.49,.047*offer-.036*explain)
    chest.bone.rotation.set(lean*.282,turn*.51,-.034*nod+.022*breath)
    head.bone.rotation.set(-lean+.107*nod+.05*beat+.019*breath+.561*glance+(mug?.164*sip-.389*tip:0),
      -.182-turn+(mug?-.928:.987)*door+.043*sway+(mug?.246*glance+.175*sip:0),.044*sway-.06*explain)

    // Lift before reaching across the table edge. His free hand comes
    // up from the left knee, hers from the apron on her right.
    const show=smoothstep(offer,.311,.99)
    point.set(s*(.159+.046*offer-.056*beat*offer-.038*remark),
      lerp(mug?.643:.666,1.002+.056*beat-.023*remark,offer),.294+.243*show+.034*beat*offer-.108*remark)
    hand(free,.068-.469*offer-.14*beat*offer,-s*(.296+.274*offer),
      s*(2.117*offer-1.301-.954*remark),.299-.144*offer)
    if(mug){
      // Start the lift vertically. At contact the near rim follows his
      // lower lip as his head tips back, with the thumb beside the handle.
      lip.copy(pelvis.bone.position)
      q.copy(pelvis.bone.quaternion)
      for(const joint of torso){
        lip.add(point.copy(joint.bone.position).applyQuaternion(q))
        q.multiply(joint.bone.quaternion)
      }
      lip.add(point.set(0,.014,.106).applyQuaternion(q))
      q.multiply(tilt.setFromAxisAngle(across,-.427-.201*tip))
      mug.quaternion.setFromAxisAngle(across,-.086*raise).slerp(q,sip)
      rim.set(0,.19314,-.066).applyQuaternion(mug.quaternion)
      point.set(-.058+.019*sway,.913+.011*breath+.075*salute,.421+.018*sway+.077*salute)
      mug.position.copy(place).lerp(point,raise).lerp(lip.sub(rim),sip)
      mug.position.y+=.038*raise*(1-raise)
      // Roll the handle towards his right elbow. Turning the round
      // tankard around its own axis leaves the rim against the lip.
      mug.quaternion.multiply(q.setFromAxisAngle(up,.423*raise))
      grip.setFromEuler(wrist.set(-PI/2-.353*raise-.145*sip,.306-.311*raise+.277*sip,0,'YXZ')).premultiply(mug.quaternion)
      mug.quaternion.multiply(q.setFromAxisAngle(up,PI))
      point.set(-.012,-.046,.011).applyQuaternion(grip).add(mug.position)
      point.add(rim.set(.119,.103,0).applyQuaternion(mug.quaternion))
      reach(0,point,grip)
      sides[0].knuckle.bone.rotation.z=.795
      sides[0].tips.bone.rotation.z=1.214
    }else{
      point.set(.164+.084*explain,.835+.203*explain+.034*beat*explain,.546-.093*explain)
      hand(1,.052-.527*explain,-.334-.296*explain,-1.47+2.344*explain,.231-.077*explain)
    }
    return voice
  }
}
