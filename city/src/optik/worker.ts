import {Euler,Quaternion,Vector3,type Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth,tau} from '../gadeliv/stage'
import {along,dist,type Batch,type P} from '../geometry'
import type {Work} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {barrel,black,bright,bronze,lens,sight,silver} from './optics'
import {axis,bench,floor,point,worker} from './plan'
import {cherry,ebony,mahogany} from './room'
import {brass} from './street'

const at=point(worker.x,worker.d),f=along(at,point(worker.x,worker.d+1))
const y=bench.top+floor,lap=.491,rise=.108
const {sin,cos}=Math

export function polishingBench({wood,iron}:Work){
  const c=f.point(0,-lap),put=dress(f)
  wood.box(mahogany,f,0,y+.021,-lap,.51,.042,.41)
  iron.post(bronze,c,y+.042,y+.066,.173,.169,20)
  iron.post(brass,c,y+.066,y+.089,.136,.154,20)
  iron.post(bright,c,y+.089,y+.101,.158,.158,20)
  iron.post(0x9f846e,c,y+.101,y+rise,.139,.137,20)
  // The left palm steadies the wooden clamp beside the lap.
  wood.box(cherry,f,.207,y+.062,-lap,.061,.079,.297)
  rod(iron,brass,f.pos(.207,y+.098,-lap+.083),f.pos(.207,y+.193,-lap+.083),.018,8)
  for(const s of [-1,1])iron.post(brass,f.point(-.197,-lap+.148*s),y+.042,y+.063,.017)
  for(const [u,n] of [[-.204,-.871],[.016,-.893],[.207,-.826]]){
    const glass=sight(f.pos(u,y,n),f.pos(u,y+.2,n))
    barrel(iron,glass,[[0,.068,0],[.022,.068,0x89b4aa],[.027,.062,silver]],14)
    lens(iron,glass,.027,.062)
  }
  put('ewer',-.534,y,-.485,.509,.89)
  put('bowl',-.459,y,-.853,-.374,.816)
  iron.post(0xad4928,f.point(-.459,-.853),y+.038,y+.057,.078,.099,12)
  put('bell',.463,y,-.926,.171,.916)
}

function block(b:Batch){
  const centre=sight([0,0,0],[0,1,0])
  barrel(b,centre,[
    [.005,.066,silver],[.011,.07,0xa8d0bc],[.023,.07,0x75b5ac],
    [.023,.064,black],[.039,.061,ebony],[.051,.039,bronze],
    [.065,.022,brass],[.146,.022,mahogany],[.159,.032,cherry],
    [.183,.031,mahogany],[.19,0,cherry]
  ])
  lens(b,centre,.005,.066,-1)
}

export function grinding(parent:Group){
  const root=new Activity('Glassets Slibning')
  parent.add(root)
  root.position.set(at[0],floor,at[1])
  root.rotation.y=Math.atan2(-axis.dx,-axis.dz)
  under(root,0,.033,.779,.948)
  const {pose,plant,grasp,grip,expression}=performer(root,1,2)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,false)
  const blank=piece(root,block),hand=new Vector3(),turn=new Quaternion()
  const wrist=new Quaternion().setFromEuler(new Euler(-1.532,.384,.017,'YXZ'))
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(at,eye)
    root.visible=range<20
    if(!root.visible||range>8&&time-last<.094)return
    last=time
    const t=time%9.827
    const lift=smooth(t,5.789,6.953)-smooth(t,8.48,9.643)
    const inspect=smooth(t,5.984,7.19)-smooth(t,8.24,9.428)
    const rock=.173*sin((t-7.03)*5.37)*inspect
    const angle=t*tau*10/9.827,stroke=(1-lift)*sin(angle)
    pelvis.bone.position.set(.013*stroke,.918+.017*lift,.009)
    spine.bone.rotation.set(.235-.19*lift+.022*stroke,-.094*inspect,-.027*stroke)
    chest.bone.rotation.set(.067-.056*lift+.013*cos(time*2.114),-.073*inspect,.006)
    head.bone.rotation.set(.463-.325*lift+.028*cos(angle),-.11-.371*inspect+.089*stroke,-.077*inspect+.026*rock)
    plant(0,-.158,.093,.025,0,-.129,1)
    plant(1,.152,.093,-.126,0,.187,1)
    // Keep the glass on the pitch bed for six strokes. Lift it clear
    // before tipping the polished face towards the street window.
    blank.position.set(.059*stroke-.271*lift,bench.top+rise+.467*lift+.013*rock,
      lap+.047*cos(angle)*(1-lift)-.033*lift)
    blank.rotation.set(-1.381*inspect+rock,-.214*inspect,-.542*inspect+.011*stroke)
    hand.set(0,.114,0).applyQuaternion(blank.quaternion).add(blank.position)
    grip(0,hand,turn.multiplyQuaternions(blank.quaternion,wrist))
    grasp(1,.207,bench.top+.148,lap-.083,-1.548,-.135,.059)
    if(range<7.5)fingers(time,0,0)
    expression(time+.316,range,.041,.271+.255*inspect)
  }
}
