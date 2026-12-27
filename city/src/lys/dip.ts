import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,oval,smooth,unit} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {axis,bath,floor,stance,worker} from './plan'
import {cream,ivory,tallow,taper} from './workshop'

const {sin,cos}=Math
const pins=Array.from({length:8},(_,i)=>(i-3.5)*.045)
const height=(i:number)=>.359+.008*sin(3.43*i)
const period=7.934,surface=bath.h-.045

export function dip(parent:Group){
  const root=new Activity('Lysestøbning')
  parent.add(root)
  root.position.set(worker[0],floor,worker[1])
  root.rotation.y=Math.atan2(axis.dz,-axis.dx)
  under(root,0,.019,.857,.878)
  under(root,0,stance,1.357,1.369)
  const {pose,plant,grasp,expression}=performer(root,3,3)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,spine,chest,head}=pose
  const fat=tallow.clone()
  fat.userData.actor=true
  const spit=piece(root,b=>{
    rod(b,0x885631,[-.314,0,0],[.314,0,0],.014,9)
    for(const x of [-.305,.305])oval(b,0x724128,x,0,0,.019,.019,7)
    for(const [i,x] of pins.entries())taper(b,i%2?cream:ivory,unit,x,0,0,height(i),.014,10)
  },fat)
  // Viscous drops leave the tips in succession. Capture the point of
  // release analytically so skipping a distant frame cannot leave a trail.
  const drops=[2,5,0,6,3].map((id,i)=>{
    const start=3.631+.166*i
    const lift=smooth(start,2.411,4.117)
    return {start,y:1.476-.562*(1-lift)-height(id),z:.457+.097*(1-lift),
      bead:piece(root,b=>oval(b,0xffdb8d,pins[id],0,0,.007,.015,6),fat)}
  })
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,worker)
    root.visible=range<23
    if(!root.visible||range>10&&time-last<.084)return
    last=time
    const t=time%period
    const down=smooth(t,.444,1.976)-smooth(t,2.411,4.117)
    const lean=smooth(t,.237,1.842)-smooth(t,2.481,4.058)
    const check=smooth(t,4.549,5.605)-smooth(t,6.382,7.636)
    const breath=sin(time*2.347),sway=sin(time*1.126)
    pelvis.bone.position.set(.014*sway,.912-.072*lean,.039*lean)
    spine.bone.rotation.set(.062+.224*lean,.109*check,.017*sway)
    chest.bone.rotation.set(.037+.083*lean+.011*breath,.086*check,.012*sway)
    head.bone.rotation.set(.584-.271*check+.161*down+.019*breath,
      .178*cos(1.425*time)-.094*check,-.063*check+.017*breath)
    plant(0,-.162,.093,.017,0,-.257,1)
    plant(1,.154,.093,-.126,0,.228,1)
    const turn=.258*check,slide=.099*check
    const z=.457+.097*down-.104*check
    const y=1.476-.562*down+.069*check
    spit.position.set(slide,y,z)
    spit.rotation.y=turn
    for(const [i,{s}] of pose.sides.entries()){
      grasp(i,slide+s*.234*cos(turn),y,z-s*.234*sin(turn),-1.715+.546*lean,turn-.093*s,-s*.237)
    }
    for(const drop of drops){
      const dt=t-drop.start
      const h=drop.y-4.905*dt*dt
      drop.bead.visible=dt>=0&&h>surface
      if(drop.bead.visible)drop.bead.position.set(0,h,drop.z)
    }
    expression(time,range,.081+.127*check,.367*down)
    if(range<9)fingers(time,0,0)
  }
}
