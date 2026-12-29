import * as T from 'three'
import type {armature} from '../costume'
import {reaching} from '../handwork'
import {footingPose} from '../posture'
import {pot,scoop,tub} from './scoop'

const {sin,cos,PI}=Math
const {smoothstep,lerp,clamp}=T.MathUtils
const period=14.129,tap=8.279
const clock=(time:number)=>time+.249*sin(.721*time)+.537*sin(.292*time)+.186*sin(1.063*time)

function cue(at:number){
  return (time:number)=>{
    const elapsed=clock(time),age=elapsed%period-at
    if(age>=0&&age<.154)return 1+Math.floor(elapsed/period)
  }
}

export const soapLift=cue(2.662)
export const soapDrop=cue(6.699)
export const soapTap=cue(tap)

export function trader(root:T.Group,pose:ReturnType<typeof armature>){
  const {ladle,load}=scoop(root)
  const {pelvis,spine,chest,head,sides}=pose
  const reach=reaching(pose),plant=footingPose(pose)
  const aim=new T.Vector3(),wrist=new T.Euler(),grip=new T.Quaternion()
  const along=new T.Quaternion(),offset=new T.Quaternion().setFromEuler(new T.Euler(-.458,-.1,0))
  const finish=new T.Vector3()
  let t=0
  function gesture(a:number,b:number,c:number,d:number){
    return smoothstep(t,a,b)*(1-smoothstep(t,c,d))
  }
  function hand(i:number,curl:number,end:number){
    reach(i,aim,grip)
    const {knuckle,tips,s}=sides[i]
    knuckle.bone.rotation.z=-s*curl
    tips.bone.rotation.z=-s*end
  }
  return (time:number)=>{
    const elapsed=clock(time)
    t=elapsed%period
    const pause=Math.floor(elapsed/period)%3!==1
    const breath=sin(1.627*time),sway=sin(.817*time)
    const dig=gesture(.486,1.475,1.923,2.788)
    const drag=gesture(1.287,2.75,3.714,5.691)
    const raise=gesture(2.203,3.534,11.967,13.319)
    const carry=gesture(3.533,5.834,pause?10.065:9.081,12.171)
    const tip=gesture(5.653,6.744,7.369,8.041)
    const rim=gesture(7.399,8.006,8.361,9.497)
    const knock=t<tap?clamp(1+(t-tap)/.252,0,1)**1.62:1-smoothstep(t,tap,tap+.368)
    const brace=gesture(2.735,4.474,8.551,9.589)
    const greet=gesture(8.636,9.469,pause?10.627:9.817,pause?11.468:10.414)
    const voice=pause?gesture(9.368,9.657,10.392,10.818):0
    const turn=.371*carry-.135*(1-carry)+.271*drag+.038*sway
    const lean=.289+.068*(1-raise)+.09*dig+.156*brace+.068*tip-.176*greet+.015*breath
    pelvis.bone.position.set(.051*carry-.014+.011*sway,.914-.021*dig-.013*tip,-.039-.012*dig)
    pelvis.bone.rotation.set(0,.162*turn,.032*dig)
    spine.bone.rotation.set(.681*lean,.42*turn,-.05*carry+.043*dig)
    chest.bone.rotation.set(.319*lean,.351*turn,-.051*carry+.018*sway)
    const nod=gesture(9.793,10.078,10.167,10.489)
    head.bone.rotation.set(lerp(.682-.584*lean-.091*raise+.249*tip+.189*rim,-.155,greet)+.142*nod,
      -.197-.168*drag+.086*carry-.493*greet+.03*sway,.063*tip-.06*dig)
    for(const [i,{s,hem,train}] of sides.entries()){
      plant(i,s*.132,.093,s*.067,0,s*.164,1)
      hem.bone.rotation.set(-.081-.042*dig,0,-.038*turn)
      train.bone.rotation.set(.034,0,.038*carry)
    }

    // Dig under the paste, bring the bowl level before crossing the rim,
    // tip the load forward, then draw the empty ladle back for the tap.
    const yaw=lerp(-.138+.436*drag+.147*sway,.578+.047*breath,carry)
    const pitch=(.501+.248*dig+.023*breath)*(1-raise)+(.106+.039*breath)*raise*(1-rim)+.844*tip+.426*rim
    const roll=(.156*dig-.104*drag+.043*sway)*(1-rim)
    const x=tub.x-.039+.093*drag+.016*sway
    const z=tub.z-.027-.048*drag+.014*breath
    const high=1.191+.016*breath+.081*carry*(1-carry)
    const h=lerp(1.051-.046*dig+.007*breath,lerp(high,1.038,tip),raise)-.069*rim
    const slip=smoothstep(t,6.416,7.256)
    const back=(.021+.031*slip)*tip+.1435*rim
    ladle.position.set(lerp(x,pot.x,carry)-back*sin(yaw),lerp(h,1.05948,knock),lerp(z,pot.z,carry)-back*cos(yaw))
    ladle.rotation.set(pitch,yaw,roll,'YXZ')
    along.setFromEuler(wrist.set(-PI+.953,0,.058+.142*carry,'XZY')).premultiply(ladle.quaternion)
    grip.multiplyQuaternions(along,offset)
    aim.set(-.013,-.023,0).applyQuaternion(along)
    const handle=.158
    aim.add(finish.set(0,.002+.815*handle,-.055-.579*handle).applyQuaternion(ladle.quaternion)).add(ladle.position)
    hand(0,.97,1.39)

    aim.set(.258+.043*greet,1.097+.127*greet+.015*breath,.276+.102*greet)
    aim.lerp(finish.set(pot.x+.115,.9845,pot.z-.018),brace)
    aim.y+=.214*brace*(1-brace)
    grip.setFromEuler(wrist.set(-1.207-.079*brace-.473*greet,-.361+.222*brace+.986*greet,-.251+.662*brace,'XZY'))
    hand(1,.312-.132*brace-.164*greet,.43-.22*brace)

    // The soft portion rides inside the bowl, folds over its lip, and
    // flattens into the previous spoonfuls while she addresses the buyer.
    const full=smoothstep(t,1.511,2.235)
    const settle=smoothstep(t,7.341,10.465)
    load.visible=full>0&&settle<1
    if(load.visible){
      load.position.set(0,.011+.017*slip+.015*sin(PI*slip),.004+.057*slip).applyQuaternion(ladle.quaternion).add(ladle.position)
      load.position.lerp(finish.set(pot.x+.021,.986-.021*settle,pot.z+.035),slip)
      load.rotation.set(pitch*(1-slip),yaw,roll,'YXZ')
      load.scale.set(.042+.006*slip,.033-.012*slip-.009*settle,.055-.013*slip).multiplyScalar(full)
    }
    return voice*(.75+.17*sin(4.278*time))
  }
}
