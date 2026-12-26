import * as T from 'three'
import {dressed} from '../costume'
import {reaching} from '../handwork'
import {footingPose} from '../posture'
import {landing,motion} from '../stride'
import {under} from '../wain'

const {sin,cos,PI}=Math
const {lerp}=T.MathUtils

// The sentry model already includes the long arm, tagged 14 in watch.py.
// Move only that rigid part from the pelvis to the otherwise unused bag
// joint. Lighting, portrait, silhouette and all four levels share the rig.
// Other users of the sentry mesh retain their ordinary skin weights.
const articulated=new WeakMap<T.BufferGeometry,T.BufferGeometry>()
function kit(source:T.BufferGeometry,joint:number){
  const found=articulated.get(source)
  if(found)return found
  const tag=source.getAttribute('uv1')
  const skin=source.getAttribute('skinIndex').clone()
  for(let i=0;i<tag.count;i++)if(Math.floor(tag.getX(i)*32)===14)skin.setX(i,joint)
  const g=new T.BufferGeometry()
  g.setIndex(source.index)
  Object.assign(g.attributes,source.attributes)
  g.setAttribute('skinIndex',skin)
  articulated.set(source,g)
  articulated.set(g,g)
  return g
}

export function recruit(index:number,musket:boolean){
  const {actor,detail,pose,face}=dressed(12)
  const {bag,pelvis,head,chest,spine}=pose
  const shade=actor.children.find(c=>c instanceof T.SkinnedMesh&&c.castShadow)
  const grasp=reaching(pose),plant=footingPose(pose)
  const root=new T.Group()
  root.name=musket?'Geværgreb':'Tambour'
  root.add(actor)
  under(root,0,.026,.813,1.079)
  root.scale.setScalar(.979+.019*sin(2.987*index)+.012*cos(index*14.381))
  if(!musket)bag.bone.scale.setScalar(.00001)
  const inverse=new T.Quaternion(),rotate=new T.Quaternion(),roll=new T.Euler()
  const stock=new T.Vector3(),hand=new T.Vector3(),axis=new T.Vector3()
  const offset=new T.Vector3(.099,0,.318)
  const {sides}=pose
  for(const {s,digits,thumb,pad} of sides){
    for(const {base,hinge,nail} of digits){
      base.bone.rotation.z=-s*.771
      hinge.bone.rotation.z=-s*.832
      nail.bone.rotation.z=-s*.676
    }
    thumb.bone.rotation.z=-s*.684
    pad.bone.rotation.z=-s*.582
  }

  function bearer(lift:number,wave:number,bob:number,ease:number){
    const shift=.009*wave
    stock.set(lerp(.279+shift,.061,lift),lerp(.721,.187,lift)+bob,lerp(.227,.368,lift))
    rotate.setFromEuler(roll.set(lerp(-.314+wave*.028,.022,lift),.003,lerp(.058,.002,lift)))
    inverse.copy(pelvis.bone.quaternion).invert()
    bag.bone.position.copy(bag.position).sub(offset).applyQuaternion(rotate)
      .add(stock).sub(pelvis.bone.position).applyQuaternion(inverse)
    bag.bone.quaternion.copy(inverse).multiply(rotate)
    axis.set(0,1,-.027).applyQuaternion(rotate)
    const hold=(i:number,y:number)=>{
      hand.copy(stock).addScaledVector(axis,y)
      hand.z-=.014
      grasp(i,hand,axis)
    }
    hold(1,lerp(.166,.82,lift))
    const {shoulder,elbow,hand:right,knuckle,tips}=sides[0]
    shoulder.bone.rotation.set(-.379*wave+.024,0,-.074)
    elbow.bone.rotation.set(-.129+.058*wave,0,-.038)
    right.bone.rotation.set(.017,.039,-.102)
    knuckle.bone.rotation.z=.093
    tips.bone.rotation.z=.08
    if(ease<=0)return
    if(ease>=1){hold(0,1.072);return}
    const a=shoulder.bone.quaternion,b=elbow.bone.quaternion,c=right.bone.quaternion
    home[0].copy(a);home[1].copy(b);home[2].copy(c)
    hold(0,1.072)
    a.slerp(home[0],1-ease);b.slerp(home[1],1-ease);c.slerp(home[2],1-ease)
    knuckle.bone.rotation.z*=ease
    tips.bone.rotation.z*=ease
  }
  const home=[new T.Quaternion(),new T.Quaternion(),new T.Quaternion()]
  function update(time:number,phase:number,stride:number,amount:number,turn:number,
      lift:number,ease:number,distance:number){
    detail(distance)
    actor.geometry=kit(actor.geometry,bag.index)
    if(shade instanceof T.SkinnedMesh)shade.geometry=kit(shade.geometry,bag.index)

    // The rank shares a beat on the turn. Its inner file takes a shorter
    // step. Constrain the pelvis to the leg now carrying the weight.
    const sample=motion(phase,1.341,0)
    const strideLength=stride/root.scale.y
    const feet=sides.map(({s})=>landing(sample,s,(phase+(s<0?.5:0))%1,strideLength,0,false))
    const roll=sample('roll')*.739*amount
    const turnStep=.092*Math.abs(turn)
    const twist=sample('yaw')*.791*amount
    const sway=sample('sway')*amount
    const t=time+index*1.398
    let rise=lerp(.936,sample('rise')+.013,amount)
    for(const [i,foot] of feet.entries()){
      const {s}=sides[i]
      foot.pitch*=amount
      foot.x=lerp(.101*s,foot.x,amount)
      foot.z=lerp(.041*s,foot.z,amount)
      foot.lift=lerp(.093,foot.lift,amount)+(i===0?turnStep:0)
      const reach=(foot.x-sway-s*.092)**2+(foot.z+.011+s*.092*sin(twist))**2
      rise=Math.min(rise,foot.lift+Math.sqrt(Math.max(.02,.845**2-reach))-s*.092*sin(roll))
    }
    pelvis.bone.position.set(sway,rise,-.011)
    pelvis.bone.rotation.set(0,twist,roll)
    const wave=cos(phase*2*PI-.21)*amount
    spine.bone.rotation.set(.017+.013*amount,.047*wave-twist,-roll*.47)
    chest.bone.rotation.set(-.012+.006*sin(t*2.176),.039*wave+.022*sin(t*.71)-turn*.115,-.022*wave)
    head.bone.rotation.set(.013*sin(t*.937)+.022*wave,-.085*wave+.061*sin(t*1.014)-turn*.161,.009*cos(t*.812))
    for(const [i,foot] of feet.entries()){
      const {s,hip,train,hem}=sides[i]
      plant(i,foot.x,foot.lift,foot.z,foot.pitch,(.069+.037*(1-amount))*s,1)
      train.bone.rotation.x=Math.max(.026,hip.bone.rotation.x*.674)+amount*.068
      hem.bone.rotation.x=Math.min(-.007,hip.bone.rotation.x*.627)
      train.bone.rotation.z=s*.027*wave
    }
    if(face.visible&&face.morphTargetInfluences){
      const blinks=Math.abs((t+.211*sin(t))%4.071-2.054)
      face.morphTargetInfluences[0]=1-T.MathUtils.smoothstep(blinks,.014,.103)
      face.morphTargetInfluences[1]=.186+.117*sin(t*1.092)
    }
    if(musket)bearer(lift,wave,rise-.936,ease)
    return rise-.936
  }
  return {root,pose,grasp,update}
}
export type Recruit=ReturnType<typeof recruit>
