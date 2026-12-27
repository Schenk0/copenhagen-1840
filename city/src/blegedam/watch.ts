import {BufferAttribute,DoubleSide,DynamicDrawUsage,Euler,Group,Mesh,MeshStandardMaterial,type Object3D,
  PlaneGeometry,Quaternion,Vector3} from 'three'
import {turn} from '../faelled/site'
import {floor,ground} from '../faelled/yard'
import {performer,smooth} from '../gadeliv/stage'
import {dist,type P} from '../geometry'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {clapAt,clapCycle,claps,stepTime} from './rhythm'
import {rug} from './site'

const {sin,cos,abs,PI}=Math

export function clapping(root:Group){
  const k=.761
  const {actor,grasp,plant,pose,expression}=performer(root,19,0,k)
  const {spine,head,pelvis,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  const [x,z]=clapAt
  actor.position.set(x,ground(clapAt),z)
  actor.rotation.y=-1.396
  under(actor,0,.026,.754,.691)
  const shoes=sides.map(({s})=>{
    const foot=new Vector3(s*.129,0,-s*.079).applyQuaternion(actor.quaternion)
    return .093+(ground([x+k*foot.x,z+k*foot.z])-actor.position.y)/k
  })
  return (time:number,eye:P)=>{
    const d=dist(eye,clapAt)
    let gap=clapCycle
    for(const cue of claps)gap=Math.min(gap,abs((time-cue+clapCycle*1.5)%clapCycle-clapCycle*.5))
    const hit=1-smooth(gap,.009,.167)
    const lift=1-smooth(gap,.274,.772)
    const t=time*PI/stepTime,turn=sin(.851*time)
    const skip=.5+.5*cos(t-.65)
    const y=1.062+.205*lift+.113*hit+.037*skip
    pelvis.bone.position.set(.039*sin(t),.882+.035*skip+.008*hit,-.008)
    spine.bone.rotation.set(.089-.128*hit,-.161*turn,.075*sin(t))
    head.bone.rotation.set(-.293+.093*hit,.167*turn+.366*(1-lift),-.036-.072*skip)
    for(let i=0;i<2;i++){
      const {s,knuckle,tips}=sides[i]
      plant(i,s*.129,shoes[i],-s*.079,0,.151*s,1)
      grasp(i,s*(.184-.167*hit),y,.299+.107*lift,-1.92-.26*hit,-s*.062,s*.086)
      knuckle.bone.rotation.z=-s*.136
      tips.bone.rotation.z=-s*.099
    }
    if(d<8)fingers(time,0,0)
    expression(time+.985,d,.533+.348*lift,.16+.214*hit)
  }
}

// A striped handkerchief bunched at one corner. Each successive fold
// trails the movement of the wrist by a little longer.
function kerchief(parent:Object3D){
  const geo=new PlaneGeometry(1,1,10,14)
  const p=geo.getAttribute('position') as BufferAttribute
  p.setUsage(DynamicDrawUsage)
  const color=new BufferAttribute(new Uint8Array(3*p.count),3,true)
  geo.setAttribute('color',color)
  for(let i=0;i<p.count;i++){
    const u=i%11,v=Math.floor(i/11)
    const border=u===1||u===9||v===12
    color.setXYZ(i,border?.449:.943,border?.063:.833,border?.046:.628)
  }
  const cloth=new Mesh(geo,new MeshStandardMaterial({
    roughness:.913,side:DoubleSide,vertexColors:true,userData:{actor:true}
  }))
  cloth.name='Lommetørklæde'
  cloth.castShadow=cloth.receiveShadow=true
  cloth.layers.enable(1)
  parent.add(cloth)
  function wave(t:number,high:number){
    for(let j=0;j<=14;j++){
      const v=j/14,sweep=sin(t-2.85*v)
      const width=.014+.119*sin(PI*v)
      for(let i=0;i<=10;i++){
        const w=i/5-1
        const fold=sin(9.27*w+v*.93)
        p.setXYZ(j*11+i,.008+width*w+v*(.074+.128*high*sweep),
          -.349*v+.021*fold*v+.082*v*high*sweep*sweep,
          .008+v*(.067+.028*cos(t-4.1*v))+.32*width*fold)
      }
    }
    p.needsUpdate=true
    geo.computeVertexNormals()
  }
  return {cloth,wave}
}

export function greeting(root:Group){
  const seat=turn(rug,.36,.176,1.311),spot=seat.point(0,0)
  const {actor,pose,plant,grasp,grip,expression}=performer(root,3)
  const {pelvis,head,spine,chest,sides}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(seat.x,floor(seat)+.021,seat.z)
  actor.rotation.y=-Math.atan2(seat.dz,seat.dx)
  under(actor,-.033,.257,1.263,1.511)
  const {cloth,wave}=kerchief(actor)
  const height=(x:number,z:number)=>floor(seat,x,-z)-floor(seat)
  const rest=new Vector3(-.341,.021+height(-.341,-.24),-.24)
  const palm=new Quaternion().setFromEuler(new Euler(1.423,.165,-PI*.5,'ZXY'))
  const right=.104+height(-.157,.732),left=.093+height(.248,.319)
  return (time:number,eye:P)=>{
    const distance=dist(eye,spot)
    const t=time%(32*stepTime)
    const high=smooth(t,1.569,2.351)-smooth(t,4.553,5.284)
    const beat=PI*time/stepTime,sweep=sin(beat)*high
    pelvis.bone.position.set(0,.153,0)
    spine.bone.rotation.set(-.411+.042*high,.063+.081*high,.244)
    chest.bone.rotation.set(.032,.114,-.049*sweep)
    head.bone.rotation.set(.11+.044*cos(1.93*time),.367+.126*sin(.927*time),-.067+.097*sweep)
    plant(0,-.157,right,.732,-.932,-.294,1)
    plant(1,.248,left,.319,0,.326,1)
    grip(0,rest,palm)
    sides[0].knuckle.bone.rotation.z=.116
    sides[0].tips.bone.rotation.z=.072
    cloth.position.set(.37+.159*sweep,.527+.489*high+.056*cos(2*beat)*high,.271-.187*high)
    grasp(1,cloth.position.x,cloth.position.y,cloth.position.z,-1.522-1.086*high,-.328,.134)
    cloth.visible=distance<38
    if(cloth.visible)wave(beat,high)
    if(distance<8)fingers(time,0,0)
    expression(time+.291,distance,.394+.493*high,.15+.145*high)
  }
}
