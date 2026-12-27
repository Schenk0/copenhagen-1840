import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,oval,performer,piece,smooth,tau} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {bed,bottomRadius,copper,felt,heart,iron,lower,oak,stain,thick,topRadius,upper} from './machine'
import {axis,floor,point,press} from './plan'

const {cos,sin,PI}=Math
const wheel=-.724,stance=1.159
const count=8,pitch=tau/count,stroke=1.344,travel=stroke*4,interval=travel+2.214
export const pressPeriod=interval*2

/** Shared phase for the rollers, the printer's weight and the creaking press. */
export function rollerMotion(time:number){
  const t=time%pressPeriod,direction=t<interval?1:-1
  const step=t%interval,index=Math.min(3,Math.floor(step/stroke))
  const local=step-index*stroke
  const turn=smooth(local,.091,.922)
  const effort=turn===1?0:sin(turn*PI)
  return {effort,direction,step,index,local,turn}
}

function roller(b:Batch,r:number,drive:boolean){
  const band=(z:number,q:number,t:number):V=>[q*sin(t),q*cos(t),z]
  for(let i=0;i<32;i++){
    const a=tau*i/32,d=tau*(i+1)/32
    b.quad(i%7===1?0x727067:0x696963,band(-.348,r,a),band(-.348,r,d),band(.348,r,d),band(.348,r,a))
    for(const s of sides){
      const z=s*.348
      b.tri(iron,[0,0,z],band(z,r,a),band(z,r,d))
      if(!(i%4))rod(b,0x996c49,band(z,r*.81,a),band(z+s*.011,r*.81,a),.008)
    }
  }
  rod(b,iron,[0,0,drive?wheel-.044:-.612],[0,0,.618],.047,12)
  oval(b,iron,0,0,.618,.048)
}

function star(b:Batch){
  roller(b,topRadius,true)
  const wood=0xb47c49,band=0x5b483a
  rod(b,heart,[0,0,wheel-.075],[0,0,wheel+.067],.126,12)
  for(const t of sides){
    const z=wheel+t*.063
    rod(b,band,[0,0,z],[0,0,z+t*.016],.132,12)
  }
  oval(b,iron,0,0,wheel-.082,.068)
  for(let j=0;j<count;j++){
    const p=(r:number):V=>[sin(j*pitch)*r,cos(j*pitch)*r,wheel]
    rod(b,oak,p(.068),p(.373),.029,9)
    rod(b,heart,p(.125),p(.158),.037,8)
    rod(b,wood,p(.365),p(.555),.022,9)
    rod(b,heart,p(.346),p(.375),.031,9)
    oval(b,wood,...p(.555),.029)
  }
}

function carriage(b:Batch){
  box(b,heart,0,-thick*.5,0,1.47,thick,.681)
  for(const s of sides){
    box(b,oak,0,-.013,s*.338,1.471,.026,.008)
    for(let i=-1;i<=1;i++)box(b,iron,s*.734,-.042,i*.241,.006,.034,.039)
  }
  // From bottom to top, the plate, a damp sheet and the blanket. Its
  // ends are free to ride up beyond the limits of the roller travel.
  box(b,copper,0,.004,0,.417,.008,.51)
  box(b,0xfff1cc,0,.009,0,.462,.002,.574)
  box(b,0xcabda4,0,.019,0,.732,.019,.607)
  box(b,0xe4ddca,0,.031,0,.732,.006,.61)
  for(const s of sides){
    const q=(j:number,t:number):V=>[s*(.366+.179*j),felt+.143*j**3+.017*t*j,-.305*t]
    for(let i=0;i<6;i++)b.quad(i===4?0x875340:0xe5d9bb,q(i/6,-1),q(i/6,1),q((i+1)/6,1),q((i+1)/6,-1))
    rod(b,stain,[s*.667,.004,-.302],[s*.667,.004,.302],.007)
  }
}

export function printCycle(parent:Group){
  const centre=point(press.x,press.d)
  const root=new Activity('Kobberpressen')
  parent.add(root)
  root.position.set(centre[0],floor,centre[1])
  root.rotation.y=-Math.atan2(axis.dz,axis.dx)
  const drive=piece(root,star),idler=piece(root,b=>roller(b,bottomRadius,false))
  const board=piece(root,carriage)
  drive.position.y=upper
  idler.position.y=lower
  board.position.y=bed
  under(root,0,0,1.982,1.547)

  const {actor,pose,plant,grasp,expression}=performer(root,3,1)
  actor.position.z=-stance
  under(actor,0,.039,.792,.969)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,head,spine,chest}=pose
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,centre)
    root.visible=range<24
    if(!root.visible||range>10&&time-last<.094)return
    last=time
    const {effort,direction:sign,step,index,local,turn}=rollerMotion(time)
    const rotation=(index+turn-2)*pitch*sign
    // The top cylinder drives the carriage by friction. The idle roller
    // turns the other way and covers exactly the same distance at its rim.
    drive.rotation.z=-rotation
    board.position.x=-rotation*topRadius
    idler.rotation.z=rotation*topRadius/bottomRadius

    const checking=smooth(step,travel-.15,travel+.795)-smooth(step,travel+1.343,interval-.023)
    const shift=sign*sin(PI*(turn-.5))*(1-smooth(local,.932,1.336))
      -sign*smooth(local,.932,1.336)*(index===3?-1:1)
    pelvis.bone.position.set(.085*shift,.897-.043*effort,.024)
    pelvis.bone.rotation.y=.118*shift
    spine.bone.rotation.set(.113+.083*checking+.012*cos(time*2.612),.081*shift,-.104*shift)
    chest.bone.rotation.set(.052,.137*shift,-.044*shift)
    head.bone.rotation.set(-.073+.394*checking+.031*cos(time*1.694),-.169*shift-.386*checking*sign,.052*shift)
    plant(0,-.162,.093,.122,0,-.183,1)
    plant(1,.181,.093,-.126,0,.223,1)
    for(const [i,{s}] of pose.sides.entries()){
      // Grip neighbouring spokes and exchange one hand at a time,
      // drawing each palm away before moving it across the wood.
      const offset=s*sign>0?.134:0
      const grip=index<3?smooth(local,.92+offset,1.188+offset):0
      const angle=(s*.5+(turn-.5-grip)*sign)*pitch
      const radius=.457+.071*sin(tau*.5*grip)
      const reach=stance+wheel-.123*sin(grip*PI)
      grasp(i,radius*sin(angle),upper+radius*cos(angle),reach,-1.471,.341*s,-angle-.232*s)
    }
    if(range<7.5)fingers(time,0,0)
    expression(time,range,.057,.168+.357*effort)
  }
}
