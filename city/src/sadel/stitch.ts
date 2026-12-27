import {Vector3,type Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {seam,thread} from './clamp'
import {floor,stool,worker} from './plan'

const {sin,cos}=Math
const period=9.36,stroke=2.44

export function tightened(clock:number,last:number){
  const t=clock%period
  return t<3*stroke&&t%stroke>=.566*stroke&&t%stroke-(clock-last)<.566*stroke
}
const up=new Vector3(0,1,0)

export function stitching(parent:Group){
  const root=new Activity('Sadelmagersting')
  parent.add(root)
  root.position.set(worker[0],floor,worker[1])
  root.rotation.y=-Math.atan2(stool.dz,stool.dx)
  under(root,0,.174,1.061,1.318)
  const {pose,plant,grasp,expression}=performer(root,1,2)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,head,spine,chest}=pose
  const hands=pose.sides.map(({s})=>{
    const needle=piece(root,b=>{
      rod(b,0xe3dbbd,[0,0,0],[0,.068,0],.0019,5)
      rod(b,0xab9a73,[0,.061,0],[0,.071,0],.0027,5)
    })
    const line=piece(root,b=>rod(b,thread,[0,0,0],[0,1,0],.0016,5))
    return {s,needle,line}
  })
  const axis=new Vector3(),palm=new Vector3(),strand=new Vector3()
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(worker,eye)
    root.visible=range<19
    if(!root.visible||range>8&&time-last<.094)return
    last=time
    const t=time%period,phase=t<3*stroke?t%stroke/stroke:0
    const inspect=smooth(t,7.23,7.906)-smooth(t,8.493,9.34)
    const glance=smooth(t,7.61,8.054)-smooth(t,8.473,9.087)
    const pull=smooth(phase,.454,.696)-smooth(phase,.763,.993)
    const turn=.035*sin(time*1.713)-.304*glance
    pelvis.bone.position.set(0,.523,-.011)
    spine.bone.rotation.set(.253-.135*pull-.163*inspect,turn*.437,.019*pull)
    chest.bone.rotation.set(.103+.016*sin(time*2.15)-.036*pull,turn*.348,-.012)
    head.bone.rotation.set(.567-.196*pull-.617*glance+.033*cos(time*3.47),turn-.086*pull,-.052+.059*pull)
    for(const [i,{s,hem,hip,train}] of pose.sides.entries()){
      plant(i,s*.188,.093,.384+s*.036,0,s*.138,1)
      hem.bone.rotation.x=hip.bone.rotation.x*.682
      train.bone.rotation.x=.021
    }

    // One needle passes first. Its mate follows from the other face.
    // The hands separate together, tensioning the waxed thread from
    // either side of the same hole, then relax for the next stitch.
    for(const [i,{s,needle,line}] of hands.entries()){
      const a=phase-i*.198
      const pierce=smooth(a,.011,.147)-smooth(a,.167,.276)
      const reach=.067-.071*pierce+(.286+.029*sin(time*1.711+s))*pull+.028*inspect
      const lift=.021-.021*pierce+(.058+s*.042)*pull+.01*inspect
      const z=seam.z+.021*s*(1-pierce)-.068*pull
      needle.position.set(s*reach,seam.y+lift,z)
      axis.set(s,.184+.124*pull,-.177-.273*pull).normalize()
      needle.quaternion.setFromUnitVectors(up,axis)
      palm.copy(needle.position).addScaledVector(axis,.047)
      grasp(i,palm.x,palm.y+.008,palm.z,-1.466+.121*pull,-s*(.939-.28*pull),-.208*s)
      line.position.set(.004*s,seam.y,seam.z)
      strand.copy(needle.position).addScaledVector(axis,.066).sub(line.position)
      line.scale.y=strand.length()
      line.quaternion.setFromUnitVectors(up,strand.normalize())
    }
    if(range<7.5)fingers(time,0,0)
    expression(time+.117,range,.031+.08*glance,.28-.149*glance)
  }
}
