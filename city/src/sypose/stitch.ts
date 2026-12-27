import {Vector3,type Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth,tau} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {floor,needlework,point} from './plan'
import {chair} from './room'

const {sin,cos,PI}=Math
const center=point(needlework.x,needlework.d)
const radius=.136,madder=0xa02824

// Two bent wooden bands, with linen stretched between them. The rosettes
// have the same red petals as the sampler over the settle.
function frame(b:Batch){
  const at=(t:number,y:number,r:number):V=>[r*cos(t),y,r*sin(t)]
  for(let i=0;i<42;i++){
    const a=tau*i/42,h=tau*(i+1)/42
    b.tri(0xffeed3,[0,0,0],at(h,0,radius),at(a,0,radius))
    for(const [r,s,y,v,c] of [[.126,.126,-.011,.011,0x985e34],
      [.126,.132,.011,.011,0xc17e44],[.132,radius,.011,.011,0x75462c],
      [radius,radius,.011,-.011,0xac6a32],[radius,.126,-.011,-.011,0x684427]]){
      b.quad(c,at(a,y,r),at(h,y,r),at(h,v,s),at(a,v,s))
    }
    const p=(a:number,r:number)=>at(a,.0012,r)
    b.quad(0x667744,p(a,.101),p(h,.101),p(h,.104),p(a,.104))
    if(i%2)continue
    for(let k=0;k<5;k++){
      const t=tau*k/5
      const petal=(dx:number,dz:number):V=>[.075*cos(a)+dx*cos(t)-dz*sin(t),.0014,.075*sin(a)+dx*sin(t)+dz*cos(t)]
      b.quad(k%2?0xc64b34:madder,petal(0,0),petal(.009,.005),petal(.014,0),petal(.009,-.005))
    }
  }
}

export function stitching(parent:Group){
  const root=new Activity('Naal og Traad')
  parent.add(root)
  root.position.set(center[0],floor,center[1])
  root.rotation.y=-Math.atan2(chair.dz,chair.dx)
  under(root,0,.172,1.036,1.293)
  const {pose,plant,grasp,expression}=performer(root,15,2)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,head,spine,chest}=pose
  const hoop=piece(root,frame)
  const needle=piece(root,b=>{
    rod(b,0xaca8a0,[0,0,0],[0,.033,0],.0017,5)
    rod(b,0x936332,[0,.033,0],[0,.096,0],.0043,6)
    rod(b,0xf5c780,[0,.031,0],[0,.04,0],.005,6)
  })
  const thread=piece(root,b=>rod(b,madder,[0,0,0],[0,1,0],.0011,4))
  const up=new Vector3(0,1,0)
  const support=new Vector3(),tip=new Vector3(),pinch=new Vector3(),strand=new Vector3()
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(center,eye)
    root.visible=range<19
    if(!root.visible||range>8&&time-last<.094)return
    last=time
    const t=time%10.457
    const check=smooth(t,6.736,7.823)-smooth(t,8.969,10.116)
    const glance=smooth(t,7.778,8.247)-smooth(t,8.738,9.54)
    const stroke=(t%2.166)/2.166
    const pull=(.931+.099*cos(t*2.081))*(smooth(stroke,.164,.491)-smooth(stroke,.626,.983))*(1-smooth(t,6.496,6.642))
    const turn=.035*sin(time*1.164)+.294*glance
    pelvis.bone.position.set(0,.521,-.011)
    spine.bone.rotation.set(.201-.136*check-.059*pull,turn*.49,.04*pull)
    chest.bone.rotation.set(.059+.015*sin(time*2.08),turn*.24,.016)
    head.bone.rotation.set(.431-.177*check-.26*glance+.037*cos(time*3.1),
      turn-.119*pull-.03*sin(time*4.178),-.084+.052*pull)
    for(const [i,{s,hem,hip,train}] of pose.sides.entries()){
      plant(i,s*.117,.093,.408+.052*s,0,s*.081,1)
      hem.bone.rotation.x=hip.bone.rotation.x*.44
      train.bone.rotation.x=.023
    }
    hoop.position.set(.051,.772+.015*sin(time*2.179)+.099*check,.373+.034*check)
    hoop.rotation.set(.108-.094*pull-.734*check,-.133-.031*sin(time*1.293),-.034-.149*check)
    support.set(radius,-.003,.009).applyQuaternion(hoop.quaternion).add(hoop.position)
    grasp(1,support.x,support.y,support.z,-1.554,-.361,-.199)

    // Pin the start of the thread to the moving linen, then draw the
    // other end to the hook, including when she tilts the work to see it.
    const a=PI+.216*sin(time*.692)
    tip.set(.076*cos(a),.002,.076*sin(a)).applyQuaternion(hoop.quaternion).add(hoop.position)
    needle.rotation.set(.208+.146*check,.026,.267+.371*pull)
    needle.position.copy(tip)
    needle.position.x-=.257*pull+.026*check
    needle.position.y+=.171*pull+.038*check
    needle.position.z-=.054*pull
    pinch.set(0,.061,0).applyQuaternion(needle.quaternion).add(needle.position)
    grasp(0,pinch.x-.012,pinch.y+.012,pinch.z-.008,-1.397,.714,.183)
    strand.subVectors(needle.position,tip)
    const length=strand.length()
    thread.visible=length>.003
    if(thread.visible){
      thread.position.copy(tip)
      thread.scale.y=length
      thread.quaternion.setFromUnitVectors(up,strand.normalize())
    }
    if(range<7.5)fingers(time,0,0)
    expression(time+.847,range,.041+.148*glance,.235-.087*glance)
  }
}
