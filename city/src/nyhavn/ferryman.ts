import * as T from 'three'
import {dressed} from '../costume'
import {Batch,type V} from '../geometry'
import {reaching} from '../handwork'
import {rod} from '../moulding'
import {foldedHands,footingPose,shapeFingers,survey} from '../posture'
import {timber} from '../siding'

const {PI,sin,cos}=Math
const smooth=T.MathUtils.smoothstep
const ash=timber.clone()
ash.onBeforeCompile=timber.onBeforeCompile
ash.userData.actor=true

function scull(parent:T.Group,s:number){
  const b=new Batch(),wood=0xbe9050
  rod(b,wood,[0,0,-.897],[0,0,-.673],.025,8)
  rod(b,0x966635,[0,0,-.673],[0,0,1.486],.036,9)
  rod(b,0x573a28,[0,0,-.135],[0,0,.172],.044,9)
  rod(b,0x3c2c22,[0,0,-.096],[0,0,-.057],.052,9)
  const rows=[[1.278,.036,.034],[1.573,.085,.029],[2.116,.114,.021],[2.248,.092,.019],[2.286,.021,.014]]
  const section=([z,h,w]:number[],i:number):V=>[w*cos(i*.25*PI),h*sin(i*.25*PI),z]
  for(let i=0;i<8;i++){
    for(let j=1;j<rows.length;j++){
      const front=rows[j-1],back=rows[j]
      b.quad(j===rows.length-1?0x583625:wood,section(front,i),section(front,i+1),section(back,i+1),section(back,i))
    }
    b.tri(wood,[0,0,2.29],section(rows[4],i),section(rows[4],i+1))
  }
  const oar=b.mesh(parent,ash)!
  oar.name='Ash scull'
  // Thole pins either side of the middle thwart in the clinker hull.
  oar.position.set(-.596,.492,.928*s)
  oar.layers.enable(1)
  return oar
}

type Cast=ReturnType<typeof dressed>
function sit({pose,actor}:Cast,x:number,y:number,direction:number,k=1){
  actor.position.set(x,y-.819*k,0)
  actor.rotation.y=direction*PI*.5
  actor.scale.setScalar(k)
  const plant=footingPose(pose)
  const feet=(.217-actor.position.y)/k
  for(const [i,{s,hem,train}] of pose.sides.entries()){
    plant(i,(direction<0?.121:.268)*s,feet,.595+s*.024,-.122,.166*s,1)
    hem.bone.rotation.x=-1.396
    train.bone.rotation.x=.147
  }
}

export function passenger(parent:T.Group,id:number,front:boolean,variant:number){
  const person=dressed(id,variant)
  const {actor,detail,pose}=person
  parent.add(actor)
  sit(person,front?1.408:-1.333,front?.417:.384,front?-1:1,id===19?.785:.974)
  const rest=foldedHands(pose),fingers=shapeFingers(pose,false,false)
  const {spine,chest,head}=pose
  return (time:number,range:number)=>{
    const t=time+variant*3.707
    detail(range)
    const glance=survey(t)
    spine.bone.rotation.set(.138+.026*sin(t*1.963),.135*glance,.016*cos(t*2.091))
    chest.bone.rotation.set(.011*sin(2.567*t),.211*glance,.033*sin(t))
    head.bone.rotation.set(-.153+.11*sin(t*.534),1.061*glance+.15*sin(t*.684),.018*cos(t))
    rest(t,glance*.583)
    fingers(t,0,0)
  }
}

// The grip follows the loom. Square the blade under water for the drive,
// lower the hands to lift it clear and feather it on the recovery.
export function ferryman(parent:T.Group,variant:number){
  const person=dressed(3,variant)
  const {actor,pose,detail}=person
  parent.add(actor)
  sit(person,-.074,.365,-1)
  const {spine,chest,head,sides}=pose
  const grasp=reaching(pose),fingers=shapeFingers(pose,false,true)
  const blades=sides.map(({s})=>scull(parent,s))
  const grip=new T.Vector3(),axis=new T.Vector3(),down=new T.Quaternion(),turn=new T.Quaternion()
  const z=new T.Vector3(0,0,1)
  return (clock:number,t:number,helm:number,range:number)=>{
    detail(range)
    const drive=smooth(t,0,.376)-smooth(t,.389,1)
    const dip=smooth(t,.896,.999)+1-smooth(t,.337,.421)
    const feather=smooth(t,.391,.49)-smooth(t,.83,.962)
    const lean=.411-.691*drive+.063*feather
    spine.bone.rotation.set(lean,.067*helm,-.071*helm)
    chest.bone.rotation.set(.076-.138*drive,.083*helm,.019*sin(clock))
    head.bone.rotation.set(.12-.8*lean,survey(clock)*.481+.866*helm,.037*sin(clock*.981))
    for(const [i,{s}] of sides.entries()){
      const oar=blades[i]
      const pull=1-.786*Math.max(0,s*helm)
      const sweep=(.307-.773*drive)*pull
      const pitch=.113+.19*pull*dip
      oar.rotation.set(pitch,s===1?sweep:PI-sweep,s*feather*1.316,'YXZ')
      const a=cos(pitch)*sin(sweep),b=-sin(pitch),c=cos(pitch)*cos(sweep)*s
      grip.set(oar.position.z-.784*c,oar.position.y-.784*b-actor.position.y,actor.position.x-oar.position.x+.784*a)
      axis.set(c,b,-a)
      turn.setFromUnitVectors(z,axis).multiply(down.setFromAxisAngle(z,-s*(1.299+.238*feather)))
      grasp(i,grip,turn)
    }
    fingers(clock,0,0)
    return blades
  }
}
