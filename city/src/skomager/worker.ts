import * as T from 'three'
import type {armature} from '../costume'
import {frame,type V} from '../geometry'
import {reaching} from '../handwork'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {footingPose} from '../posture'
import {metal,timber} from '../siding'
import {shoe} from './shoes'

const {PI,sin,cos}=Math
const {lerp,smoothstep}=T.MathUtils
const up=new T.Vector3(0,1,0)
const flat=frame([0,0],1,0)
const beats=[.673,1.161,1.784,3.319,3.823,9.341,9.822,10.473]
const period=14.867
const clock=(time:number)=>time+.123*sin(.657*time)+.251*sin(.256*time)

// Use the same variable tempo for animation and the audio event serials.
function sound(time:number,events:number[]){
  const now=clock(time),t=now%period
  const i=events.findIndex(hit=>t>=hit&&t<hit+.136)
  if(i>=0)return Math.floor(now/period)*events.length+i
}

const creaks=[2.141,5.963]
export const tackTap=(time:number)=>sound(time,beats)
export const turnLast=(time:number)=>sound(time,creaks)

// A longer draw before the first blow in a group, then quick taps
// with a small recoil before the next swing.
function swing(t:number){
  let rise=.052,rebound=0
  for(let i=0;i<beats.length;i++){
    const age=t-beats[i]
    if(age>=0){
      if(age<.154){
        rise=.052*smoothstep(age,.057,.154)
        rebound=.135*sin(PI*age/.154)*Math.exp(-age*8)
      }
      continue
    }
    const draw=smoothstep(age,-.434,-.137)
    const height=i===0||i===3||i===5?.817:i===2||i===7?.672:.513
    rise=lerp(rise,height,draw)*(1-Math.max(0,1+age/.137)**2)
    break
  }
  return rise+rebound
}

// The origin is the centre of the round striking face. The narrow end
// of the head turns back towards the hand above the oval ash handle.
function hammer({wood,iron}:Work){
  const shaft=[[-.248,.012],[-.244,.015],[-.213,.014],[-.141,.012],[-.052,.009],[.023,.01]]
  const rim=([z,r]:number[],i:number):V=>[r*cos(i*PI/6),.053+r*1.17*sin(i*PI/6),z]
  for(let i=0;i<12;i++){
    for(let j=1;j<shaft.length;j++){
      const a=shaft[j-1],b=shaft[j]
      wood.quad(j===1?0x774024:0xb4773e,rim(a,i),rim(b,i),rim(b,i+1),rim(a,i+1))
    }
    for(const end of [shaft[0],shaft[5]])wood.tri(0xd19c60,[0,.053,end[0]],rim(end,i+1),rim(end,i))
  }
  const face=(i:number):V=>[.015*cos(i*PI/8),0,.015*sin(i*PI/8)]
  for(let i=0;i<16;i++)iron.tri(0xa6a597,[0,0,0],face(i),face(i+1))
  iron.post(0x9c9b8e,[0,0],0,.005,.015,.017,16)
  iron.post(0x60594f,[0,0],.005,.028,.017,.01,16)
  iron.post(0x524c44,[0,0],.028,.044,.01,.017,12)
  iron.box(0x484441,flat,0,.053,0,.031,.029,.035)
  const peen:V[]=[[.015,.064,-.015],[.014,.077,-.019],[.017,.09,-.03],[.017,.093,-.025],
    [.014,.081,.002],[.015,.064,.013]]
  const left=([x,y,z]:V):V=>[-x,y,z]
  for(let i=0;i<peen.length-1;i++){
    const a=peen[i],b=peen[i+1]
    iron.quad(i===2?0xa9a89a:0x57534c,a,b,left(b),left(a))
    if(i>0){
      iron.tri(0x49453f,peen[0],a,b)
      iron.tri(0x49453f,left(peen[0]),left(b),left(a))
    }
  }
}

function prop(build:(work:Work)=>void){
  const work=new Work(),group=new T.Group()
  build(work)
  work.wood.mesh(group,timber)!.layers.enable(1)
  work.iron.mesh(group,metal)!.layers.enable(1)
  polish(group)
  return group
}

let form:T.Group|undefined,mallet:T.Group|undefined
export function cobble(root:T.Group,pose:ReturnType<typeof armature>){
  const last=(form??=prop(w=>shoe(w,flat,0,0,0,'unfinished'))).clone()
  const tool=(mallet??=prop(hammer)).clone()
  root.add(last,tool)
  const reach=reaching(pose),plant=footingPose(pose)
  const {pelvis,spine,chest,head,sides}=pose
  const hold=new T.Vector3(),palm=new T.Vector3(),point=new T.Vector3()
  const grip=new T.Quaternion()
  const support=new T.Quaternion().setFromEuler(new T.Euler(PI/2,-.176,.867))
  const fist=new T.Quaternion().setFromEuler(new T.Euler(-.018,.372,-1.713))
  return (time:number)=>{
    const t=clock(time)%period
    const lift=smoothstep(t,4.274,5.57)*(1-smoothstep(t,7.931,8.94))
    const turn=smoothstep(t,5.561,6.724)*(1-smoothstep(t,7.193,8.691))
    const adjust=smoothstep(t,2.003,2.742)*(1-smoothstep(t,10.918,12.415))
    const across=smoothstep(t,8.117,8.942)*(1-smoothstep(t,11.286,12.751))
    const ease=smoothstep(t,10.836,11.629)*(1-smoothstep(t,13.314,14.652))
    const pause=smoothstep(t,3.951,4.841)*(1-smoothstep(t,8.118,8.914))+ease
    const glance=smoothstep(t,11.221,11.994)*(1-smoothstep(t,12.747,13.579))
    const breath=sin(1.539*time),sway=sin(.919*time)
    const press=smoothstep(t,1.937,2.117)*(1-smoothstep(t,2.683,2.864))
    const rise=swing(t)*(1-press)

    const lean=.563-.312*lift-.145*ease-.051*rise+.012*breath
    pelvis.bone.position.set(.007+.009*lift,.569,-.011)
    pelvis.bone.rotation.set(.053,.028,0)
    spine.bone.rotation.set(.682*lean,.055*adjust-.103*glance,-.061*lift+.04*rise)
    chest.bone.rotation.set(.318*lean,.083-.119*rise-.139*glance,.052*rise)
    head.bone.rotation.set(.701+.088*rise-.244*lift-.081*across-.419*ease-.162*glance+.027*breath,
      -.036-.135*turn+.114*across-.115*ease-.521*glance+.029*sway,-.066*adjust+.138*turn)
    for(const [i,{s,hem}] of sides.entries()){
      plant(i,s*.179,.093,.373+.056*s,0,.183*s,1)
      hem.bone.rotation.x=-1.108
    }

    // Sole upwards on his left thigh. Carry the holding hand with the
    // heel as he rolls the last to catch the light on the folded edge.
    last.position.set(.095-.032*lift,.717+(.242+.008*breath)*lift,.413+.073*lift)
    last.rotation.set(-.192*lift,2.073+.165*adjust-.317*turn,PI-.924*lift+.606*turn,'YXZ')
    hold.set(.048,.037,.111).applyQuaternion(last.quaternion).add(last.position)
    grip.copy(last.quaternion).multiply(support)
    reach(1,hold,grip)
    sides[1].knuckle.bone.rotation.z=-.373
    sides[1].tips.bone.rotation.z=-.563

    // Press along the fold, then work on the opposite edge. The striking
    // face returns to the centre of an actual tack in the unfinished sole.
    point.set(lerp(-.04104,-.038475,adjust)*(1-2*across),0,lerp(-.063228,-.02395,adjust))
      .applyQuaternion(last.quaternion).add(last.position)
    const angle=1.432-.028*adjust+.12*rise
    hold.set(0,.053,-.179).applyAxisAngle(up,angle).add(point)
    hold.y+=.057*rise
    hold.z-=.009*rise
    hold.lerp(palm.set(-.243-.043*ease-.013*glance,.694-.026*ease+.007*breath,.365+.054*ease),pause)
    hold.y+=.367*pause*(1-pause)
    tool.rotation.set(-rise-.281*pause+.14*ease,angle-.051*pause-.147*ease,0,'YXZ')
    tool.position.copy(hold).sub(palm.set(0,.053,-.179).applyQuaternion(tool.quaternion))
    grip.copy(tool.quaternion).multiply(fist)
    // Offset the common palm target to pin the handle between the fingers.
    hold.add(palm.set(-.015,-.011,-.009).applyQuaternion(grip))
    reach(0,hold,grip)
    sides[0].knuckle.bone.rotation.z=.8
    sides[0].tips.bone.rotation.z=1.7
  }
}
