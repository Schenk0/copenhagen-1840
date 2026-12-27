import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {copper} from './machine'
import {axis,bench,floor,point,pos,worker,workerD} from './plan'

const {sin,cos,PI}=Math
const paint=0xa13224
const height=bench.y-floor
const red={x:-.386,z:.451}
export const poppy={x:bench.x+.106,d:workerD-.36,w:.318,h:.501}

export function paintBox(work:Work){
  const u=bench.x-red.x,d=workerD-red.z,y=bench.y
  work.wood.box(0x743c26,axis,u,y+.011,-d-.118,.211,.022,.415)
  for(const [i,tone] of [paint,0xa86831,0xb0924b,0x40583c,0x293740,0x253148,0x281e1b,0xefe9d4].entries()){
    const x=u+.087*(i%2),v=d-.091*Math.floor(i/2)
    const p=point(x,v)
    work.iron.post(copper,p,y+.017,y+.051,.031,.037,12)
    work.get('chips').post(tone,p,y+.048,y+.053,.031,.031,10)
  }
  const p=point(u+.285,d-.037)
  work.get('whitewash').post(0xe5d2a7,p,y,y+.126,.062,.074,14)
  work.iron.post(0x494237,p,y+.122,y+.127,.065,.065,14)
  for(let i=0;i<5;i++){
    const a=pos(u+.263+.011*i,y+.035,d-.04)
    const x=u+.193+.041*i,w=d-.009-.021*(i%3)
    const h=y+.281+.022*sin(i*3.707)
    rod(work.wood,0x88451c,a,pos(x,h,w),.006)
    rod(work.wood,0x352721,pos(x,h,w),pos(x,h+.033,w),.005)
  }
}

// The damp brush tip moves between the real poppy on the sheet and
// the red well beside it. Both endpoints are given in the artist's frame.
export function colourSheets(parent:Group){
  const root=new Activity('Kolorering af Kobberstik')
  parent.add(root)
  root.position.set(worker[0],floor,worker[1])
  root.rotation.y=PI-Math.atan2(axis.dz,axis.dx)
  const {pose,plant,grasp,expression}=performer(root,9,1)
  under(root,0,.063,.982,1.137)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,head,spine,chest}=pose
  const brush=piece(root,b=>{
    b.post(0x99512f,[0,0],.032,.267,.006,.003,8)
    b.post(0xe0ba69,[0,0],.021,.057,.006,.007,8)
    b.post(paint,[0,0],0,.024,.002,.006,8)
  })
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,worker)
    root.visible=range<23
    if(!root.visible||range>10&&time-last<.094)return
    last=time
    const t=time%11.779
    const up=smooth(t,2.77,3.519)-smooth(t,4.521,5.163)
    const reload=smooth(t,8.084,8.912)-smooth(t,9.978,10.861)
    const dip=smooth(t,8.909,9.194)-smooth(t,9.671,9.972)
    const stroke=(1-up)*(1-reload)
    const tx=bench.x-poppy.x-.226*poppy.w+.026*sin(time*1.832)+.012*cos(time*6.864)
    const tz=workerD-poppy.d+.195*poppy.h+.012*cos(time*1.056)+.023*sin(time*4.566)
    const x=tx*(1-reload)+red.x*reload
    const z=tz*(1-reload)+red.z*reload
    const y=height+.002+.014*stroke*Math.max(cos(t*9.144),0)**3+.137*up+.15*reload-.101*dip
    const lean=.476-.153*up-.049*reload
    pelvis.bone.position.set(-.031*reload,.919,-.029)
    spine.bone.rotation.set(lean+.013*cos(time*2.081),-.148*reload,.041*reload)
    chest.bone.rotation.set(.164-.081*up,.057-.146*reload,-.014)
    head.bone.rotation.set(.406-.737*up,.027-.316*reload+.422*up+.049*sin(time*1.871),.078)
    plant(0,-.116,.093,.028,0,-.163,1)
    plant(1,.119,.093,-.059,0,.228,1)
    // Keep the near corner flat with the other hand.
    grasp(1,.037,height+.034,.423,-.052,-1.832,1.5)
    pose.sides[1].knuckle.bone.rotation.z=-.131
    pose.sides[1].tips.bone.rotation.z=-.153
    brush.position.set(x,y,z)
    const tilt=.264+.047*cos(time*4.382)
    brush.rotation.set(-tilt,0,.312)
    grasp(0,x-.027,y+.092,z-.026,-1.482,.327,.482)
    if(range<7.5)fingers(time,0,0)
    expression(time+.49,range,.041+.317*up,.331-.125*up)
  }
}
