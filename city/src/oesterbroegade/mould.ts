import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {performer,piece,smooth,unit} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {shapeFingers} from '../posture'
import {turnings} from '../trinity/carving'
import {under} from '../wain'
import {bench,contact,cycle,mill,worker} from './plan'

const {sin,cos,PI}=Math
const plaster=0xfff6df
const radius=.181,ground=.031,desk=bench-ground,rest=desk+.098,reach=.436

// Model the relief and its negative from the same radial section.
// Turn the cast over in the worker's hands to catch light on the petals.
function flower(b:Batch,inverse:boolean){
  const c=inverse?0xb39672:plaster
  const p=(a:number,r:number,h:number):V=>[r*cos(a),inverse?desk+.098-h:h,r*sin(a)]
  for(let i=0;i<12;i++){
    const a=PI*i/6,t=PI*(i+1)/6,m=(a+t)*.5
    const base=p(m,.022,.023),tip=p(m,.132,.029),ridge=p(m,.088,.061)
    for(const angle of [a,t]){
      const root=p(angle,.068,.024),outer=p(angle,.109,.024)
      b.tri(c,base,root,ridge)
      b.tri(c,root,ridge,outer)
      b.tri(c,outer,ridge,tip)
    }
  }
}

export function former(parent:Group){
  const root=new Activity('En Form i Gipsværkstedet')
  parent.add(root)
  root.position.set(worker[0],ground,worker[1])
  root.rotation.y=Math.atan2(mill.dz,-mill.dx)
  under(root,0,.079,.907,.89)
  const {pose,plant,grasp,expression}=performer(root,3,2)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,false)
  const model=piece(root,b=>{
    turnings(b,plaster,unit,0,0,[[-.024,0],[-.024,.174],[-.019,radius],[.025,radius],[.032,.176],
      [.032,.163],[.041,.16],[.041,.154],[.034,.151],[.033,.143],[.024,.138],[.024,.026],[.041,.023],[.052,0]],32)
    flower(b,false)
  })
  const seat=piece(root,b=>{
    turnings(b,0x966143,unit,0,0,[[desk,.221],[desk+.059,.218],[desk+.073,.196],[desk+.073,.188],[desk+.043,.167],[desk+.02,0]],20)
    flower(b,true)
  })
  seat.position.z=reach
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(worker,eye)
    root.visible=range<28
    if(!root.visible||range>10&&time-last<.082)return
    last=time
    const t=time%cycle
    const lift=smooth(t,.613,2.447)-smooth(t,5.643,contact)
    const rotate=smooth(t,1.369,2.941)-smooth(t,5.177,6.557)
    const inspect=smooth(t,2.671,3.717)-smooth(t,4.264,5.624)
    const grip=smooth(t,.027,.461)-smooth(t,7.764,8.678)
    const turn=.272*rotate-.618*inspect
    const y=rest+lift*(.378+.069*inspect),z=reach+.049*lift-.102*inspect,x=.049*rotate-.087*inspect
    model.position.set(x,y,z)
    model.rotation.set(PI-rotate*(1.843+.41*inspect),turn,0,'YXZ')
    const breath=sin(time*2.347),sway=sin(time*1.126)
    const lean=1-lift
    pelvis.bone.position.set(.014*sway,.917-.071*lean,.011*lean)
    spine.bone.rotation.set(.039+.257*lean,.161*turn,.017*sway)
    chest.bone.rotation.set(.018+.059*lean+.011*breath,.086*turn,.012*sway)
    head.bone.rotation.set(.464+.167*lean-.167*inspect+.019*breath,
      .127*cos(time*1.43)+.231*turn,.116*turn+.017*breath)
    plant(0,-.157,.093,.017,0,-.281,1)
    plant(1,.142,.093,-.126,0,.228,1)
    for(const [i,{s}] of pose.sides.entries()){
      const dx=s*(radius+.013+.09*(1-grip))
      grasp(i,x+dx*cos(turn),y+.104*(1-grip),z-dx*sin(turn)-.053*(1-grip),-1.071-.574*lift,
        turn-.079*s,s*(.184-.697*rotate))
    }
    expression(time,range,.107+.181*inspect,.394*lift)
    if(range<9)fingers(time,.127*(1-grip),-.221*(1-grip))
  }
}
