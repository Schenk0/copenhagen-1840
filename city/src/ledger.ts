import * as T from 'three'
import {type Frame} from './geometry'
import {carried} from './ware'
import {propModel} from './models'
import {type armature} from './costume'
import {reaching} from './handwork'
import {looseLeaf} from './leaf'
import type {booth} from './booth'

const {sin,cos,PI}=Math
const smooth=T.MathUtils.smoothstep
const counter=.965
const table=-.284, feet=-.862, centre=-.198
const bookScale=1.114, bookZ=-.063, well=-.144
const bottle=.275

// The stroke, the book, and the mouth of the nearer ink bottle share
// coordinates relative to the clerk. Keep them together when moving a desk.
export function writingDesk(f:Frame,front:ReturnType<typeof booth>['front']){
  front('ledger',centre,bookZ,0,bookScale)
  front('inkstand',bottle,well,Math.PI)
  return f.point(centre,feet)
}

const length=3.12,lines=length*3,period=lines+4.9
const speed=42
const pageLift=lines+.04
// The clerk checks a previous entry after two or three rounds of writing.
function consult(t:number){
  const round=Math.floor(t/period)%5
  return round===0||round===2
}

export function pageStroke(t:number){
  const age=t%period-pageLift
  if(consult(t)&&age>=0&&age<.4)return Math.floor(t/period)
}

// No scratching when starting a new line or reaching for the inkpot.
export function penStroke(t:number){
  const time=t%period
  if(time>lines-.68||time%length>length*.747)return
  return Math.floor(t*speed/(2*PI))
}

export function accounts(root:T.Group,pose:ReturnType<typeof armature>,checkSales=false){
  const nib=new T.Group()
  nib.add(propModel('quill'))
  nib.traverse(o=>{if(o instanceof T.Mesh){o.material=carried;o.layers.enable(1)}})
  root.add(nib)
  const hands=reaching(pose)
  const up=new T.Vector3(0,1,0)
  const wrist=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2)
  const rest=new T.Quaternion().setFromEuler(new T.Euler(.12,-.231,1.455)).multiply(wrist)
  const hold=new T.Quaternion(),tilt=new T.Euler()
  const palm=new T.Vector3(),axis=new T.Vector3()
  const pot=new T.Vector3(centre-bottle+.05,counter+.066,table+well-feet)
  const leaf=checkSales?looseLeaf(root,counter,table+bookZ-feet,bookScale):null
  const pinch=new T.Quaternion().setFromEuler(new T.Euler(.015,-.194,1.616)).multiply(wrist)
  return function write(t:number){
    const time=t%period
    const row=Math.min(2,Math.floor(time/length))
    const turn=(time-length*row)/length
    const stroke=smooth(turn,0,.775)
    const advance=smooth(turn,.793,1)
    const check=leaf&&consult(t)
    const age=time-pageLift
    const take=check?smooth(age,-.694,-.012)-smooth(age,2.544,3.177):0
    const open=check?(smooth(age,0,.824)-smooth(age,1.778,2.543))*(.969+.026*sin(3.13*t)):0
    const glance=check?0:smooth(time,lines+.087,lines+.83)*(1-smooth(time,lines+2.301,lines+2.762))
    const reach=smooth(time,lines+2.624,lines+3.517)*(1-smooth(time,lines+3.973,period))
    const lift=smooth(turn,.764,.839)*(1-smooth(turn,.91,1))
    const dip=smooth(time,lines+3.45,lines+3.676)*(1-smooth(time,lines+3.846,lines+4.038))
    const wait=smooth(time,lines-.682,lines+.111)*(1-smooth(time,lines+4.17,period))
    const {head,spine,chest,pelvis}=pose
    pelvis.bone.position.z=.044-.027*glance
    spine.bone.rotation.set(.297+.017*sin(2.2*t)-.164*glance,-.045-.203*reach,.037*reach)
    chest.bone.rotation.set(.057-.036*glance,-.058+.093*sin(t*1.713)-.133*reach,.011*cos(t*.964))
    head.bone.rotation.x+=.453-.568*glance+.037*cos(1.622*t)
    head.bone.rotation.y=head.bone.rotation.y*glance-.216*(1-glance)-.185*reach
    if(take){
      const read=smooth(age,.792,1.649)
      chest.bone.rotation.y+=.141*take
      spine.bone.rotation.z-=.037*take
      head.bone.rotation.x+=(.273+.113*read)*take-.042*open
      head.bone.rotation.y+=(.529-.131*read)*take
      head.bone.rotation.z-=.087*take
    }
    // Trace short groups of letters with a return above the page.
    const scratch=1-Math.max(wait,lift)
    const progress=stroke*(1-advance)
    const u=.047+.151*progress+scratch*.0027*sin(speed*t)
    const v=(row+(row===2?-2:1)*advance)*.0196-.008
    const x=u/(.223*bookScale)
    const y=.013+.043*(1-Math.exp(-11*x))+.015*sin(PI*x)
    // Keep the pen on the inkstand side through the turn. Rejoin its
    // usual path while the point is dipping into the well.
    const aside=check&&row===2?advance*(1-smooth(time,lines+3.517,lines+3.973)):0
    nib.position.set(-u-.129*aside,counter+y*bookScale+.003,table+bookZ-feet-v+.0032*scratch*cos(t*37)-.067*aside)
      .lerp(pot,reach)
    nib.position.y+=(1-dip)*(.096*wait+.022*lift+.046*reach)+scratch*.0018*sin(33*t)
    axis.set(-.423+.064*sin(2.7*t)+.18*reach,.777,-.347+.045*sin(t*8.6)).normalize()
    nib.quaternion.setFromUnitVectors(up,axis)
    palm.copy(nib.position).addScaledVector(axis,.064)
    hold.setFromEuler(tilt.set(.071,.281-.442*reach,-.586-.063*stroke)).multiply(wrist)
    palm.x-=.031
    palm.y-=.008
    palm.z-=.007
    hands(0,palm,hold)
    pose.sides[0].knuckle.bone.rotation.z=1.011
    pose.sides[0].tips.bone.rotation.z=1.108
    const edge=leaf?.(open)
    palm.set(.159,leaf?1.056+.0008*sin(t*1.3):1.049+.003*sin(t*1.3),.471)
    if(edge&&take){
      hold.copy(edge.rotation)
      axis.set(.039,.024-.002*open,.012+.003*open).applyQuaternion(hold).add(edge.point)
      palm.lerp(axis,take)
      palm.y+=.038*sin(PI*take)
      hold.multiply(pinch).slerp(rest,1-take)
    }else hold.copy(rest)
    hands(1,palm,hold)
    pose.sides[1].knuckle.bone.rotation.z=-.109
    pose.sides[1].tips.bone.rotation.z=-.094
  }
}
