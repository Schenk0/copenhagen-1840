import {type Group,Vector3} from 'three'
import {box} from '../faelled/site'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import {random} from '../geometry'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {prop} from '../world'
import {peatSurface,slab} from './fuel'
import {turf} from './site'

const {sin,cos}=Math

// Hold a cut piece up edgewise, then tap it to show how dry it is.
export function farmer(root:Group){
  const {actor,grasp,plant,pose,expression}=performer(root,3)
  const {pelvis,head,spine,chest,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(...turf.pos(-.479,0,-1.394))
  actor.rotation.y=-Math.atan2(turf.dz,turf.dx)-.79
  under(actor,0,.03,.898,.715)
  prop(box(turf,-.479,-1.394,.545,.517))
  const peat=piece(actor,b=>slab(b,random(631),unit,0,0,0,.29,true),peatSurface)
  const hand=new Vector3(),release=new Vector3()
  return (time:number,d:number)=>{
    const t=time%7.677
    const lift=smooth(t,.383,1.605)-smooth(t,5.451,6.347)
    const display=smooth(t,.137,2.447)-smooth(t,5.064,6.13)
    const tap=Math.abs(t-3.414)<.232?3.414:3.983
    const beat=1-smooth(Math.abs(t-tap),.027,.192)
    const turn=smooth(t,2.008,2.879)-smooth(t,4.542,5.112)
    const reply=smooth(t,4.292,4.748)-smooth(t,5.566,6.823)
    pelvis.bone.position.set(.03*cos(time),.87-.016*beat,.028*display)
    spine.bone.rotation.set(.148+.129*display,-.052-.149*turn,.039*sin(time*2.7))
    chest.bone.rotation.y=.196*reply
    head.bone.rotation.set(.192-.343*display+.288*turn+.073*beat,-.147-.115*reply,.059*sin(time*2.023))
    for(let i=0;i<2;i++)plant(i,sides[i].s*.144,.093,-sides[i].s*.085,0,sides[i].s*.216,1)
    peat.position.set(-.158+.089*display,1.013+.18*lift-.019*beat,.326+.141*display)
    peat.rotation.set(.032+.565*display-.501*turn,-.424+.142*turn,.091+.162*display)
    hand.set(-.122,-.015,0).applyQuaternion(peat.quaternion).add(peat.position)
    grasp(0,hand.x,hand.y,hand.z,-1.759,-.149,.222)
    hand.set(.055,.058,0).applyQuaternion(peat.quaternion).add(peat.position)
    hand.y+=.086*turn*(1-beat)
    release.set(.291+.142*reply,1.036+.29*reply,.18+.213*reply)
    hand.lerp(release,1-turn)
    grasp(1,hand.x,hand.y,hand.z,-1.45-.349*reply,-.396,-.188)
    sides[1].knuckle.bone.rotation.z=-.377
    sides[1].tips.bone.rotation.z=-.343
    if(d<9)fingers(time,0,reply)
    expression(time+.221,d,.167+.39*reply,.137+.393*display)
  }
}
