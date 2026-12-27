import {Vector3,type Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,performer,piece,smooth,tau} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {reel} from './plan'

const {sin,cos}=Math
const center=-.149,height=1.169,reach=.535,radius=.283,crank=.173
const pine=0x98603b,oak=0x6a462e,linen=0xf1dfbc
function cross(b:Batch){
  box(b,pine,0,0,0,radius*2+.024,.037,.036)
  box(b,pine,0,0,.021,.037,radius*2+.024,.036)
  rod(b,oak,[0,0,-.077],[0,0,.103],.059,9)
  for(let i=0;i<4;i++){
    const peg=(i:number,z:number,r=radius):V=>[r*cos(i*tau/4),r*sin(i*tau/4),z]
    rod(b,oak,peg(i,-.021),peg(i,.149),.016,6)
    for(let j=0;j<7;j++){
      const z=.057+j*.012
      rod(b,j%3?linen:0xdbbf95,peg(i,z,radius+.013),peg(i+1,z,radius+.013),.007,5)
    }
  }
  rod(b,oak,[crank,0,-.213],[crank,0,0],.021,8)
  rod(b,pine,[crank,0,-.224],[crank,0,-.204],.028,8)
}

export function winding(parent:Group){
  const at=reel.point(0,0)
  const root=new Activity('Garnhaspen')
  parent.add(root)
  root.position.set(at[0],0,at[1])
  root.rotation.y=Math.atan2(reel.dz,-reel.dx)
  under(root,0,.017,.973,.829)
  under(root,0,.595,1.731,.957)
  const {pose,plant,grasp,expression}=performer(root,9,2)
  const {pelvis,head,spine,chest}=pose
  const fingers=shapeFingers(pose,false,false)
  const wheel=piece(root,cross)
  wheel.position.set(center,height,reach)
  const hand=new Vector3(),wind=new Vector3(),pin=new Vector3(.391,1.016,.561)
  const section=()=>{
    const strand=piece(root,b=>rod(b,linen,[0,0,0],[0,1,0],.0024,4))
    const up=new Vector3(0,1,0),d=new Vector3()
    return (a:Vector3,b:Vector3)=>{
      strand.position.copy(a)
      d.subVectors(b,a)
      strand.scale.y=d.length()
      strand.quaternion.setFromUnitVectors(up,d.normalize())
    }
  }
  const pull=section(),feed=section()
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(at,eye)
    root.visible=range<42
    if(!root.visible||range>13&&time-last<.058)return
    last=time
    const t=time%7.21,rest=smooth(t,5.001,5.55)-smooth(t,6.182,7.21)
    const phase=tau*2*smooth(t,0,5.709)
    const angle=phase-.147*sin(2*phase)
    const u=cos(angle),v=sin(angle)
    wheel.rotation.z=angle
    pelvis.bone.position.set(.024*u,.905-.012*v,0)
    spine.bone.rotation.set(.104-.058*v,.051*u,-.014*u)
    chest.bone.rotation.set(.071+.009*sin(2.57*time),.073*u,.031*v)
    head.bone.rotation.set(.423-.116*v-.259*rest,-.112+.081*u+.341*rest,.023*sin(time))
    plant(0,-.143,.093,.017,0,-.168,1)
    plant(1,.149,.093,-.061,0,.186,1)
    grasp(0,center+crank*u,height+crank*v,reach-.163,-1.653-.358*v,.057+.258*u,.217)
    hand.set(.322+.028*v,1.212+.041*u+.085*rest,.455-.041*u)
    grasp(1,hand.x,hand.y,hand.z,-1.541,-.454,-.287)
    // Let the thread slide to the next arm at a true tangent. The
    // hanging span remains attached at the guiding hand through the pause.
    let slope=-Infinity
    for(let i=0;i<4;i++){
      const a=angle+i*tau/4,x=center+(radius+.013)*cos(a),y=height+(radius+.013)*sin(a)
      const q=(y-hand.y)/(hand.x-x)
      if(q>slope){wind.set(x,y,reach+.114);slope=q}
    }
    pull(pin,hand)
    feed(hand,wind)
    expression(time+.49,range,.081,.217*(1-rest))
    if(range<10)fingers(time,.07,0)
  }
}
