import * as T from 'three'
import {Activity} from '../exercits/activity'
import {performer,smooth} from '../gadeliv/stage'
import {clamp,dist,type P} from '../geometry'
import {shapeFingers} from '../posture'
import {under,wagon} from '../wain'
import {cart,interval,yard} from './plan'

const {sin,cos,PI}=Math
const childScale=.779
const sweep=(t:number)=>smooth(t,.21,1.31)-smooth(t,3.717,4.637)
  +smooth(t,7.387,8.269)-smooth(t,10.168,11.316)
const answer=(t:number)=>smooth(t,1.084,1.903)-smooth(t,4.047,4.867)
  +smooth(t,8.162,8.716)-smooth(t,10.982,11.747)

type Pose=ReturnType<typeof performer>['pose']
function relax(pose:Pose,i:number,grasp:number){
  const {s,knuckle,tips}=pose.sides[i]
  knuckle.bone.rotation.z=-s*grasp
  tips.bone.rotation.z=-s*grasp*.678
}

function passenger(root:T.Group){
  const {pose,actor,plant,grasp,expression}=performer(root,19,3,childScale)
  const {pelvis,head,spine,chest}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(-.136,1.732-.937*childScale,-.416)
  actor.rotation.y=PI+.105
  return (time:number,t:number,d:number)=>{
    const hi=answer(t),wave=sin(9.114*time+.657)*hi
    const watch=smooth(t,.378,1.052)-smooth(t,5.206,6.073)
      +smooth(t,7.438,8.214)-smooth(t,11.731,12.697)
    const kick=sin(4.361*time-.113)*(.058+.063*hi)
    pelvis.bone.position.y=.937+.011*hi
    spine.bone.rotation.set(.107+.064*watch,-.076+.224*watch,-.067*hi)
    chest.bone.rotation.set(.064-.029*hi,.083*watch,.029*wave)
    head.bone.rotation.set(-.169+.271*watch+.043*sin(5.61*time),-.506+1.184*watch+.046*sin(2.83*time),.073*wave)
    for(const [i,{s}] of pose.sides.entries())
      plant(i,s*.142,.492+.068*hi+s*kick*.29,.466+s*kick,.167+.104*s*hi,s*.143,1)
    grasp(0,-.224,.944,.131,-.281,-.149,.104)
    grasp(1,.203+.178*hi+.083*wave,1.009+.756*hi+.043*wave,.246+.086*hi,
      -.817-1.947*hi,.316+.768*hi,.217-.406*wave)
    relax(pose,0,.313)
    relax(pose,1,.381-.267*hi)
    if(d<9)fingers(time,0,hi)
    expression(time+.351,d,.211+.628*hi,.173+.518*watch)
  }
}

function wrist(v:T.Vector3,t:number){
  const lift=sweep(t),u=7.981*t+.621
  return v.set(-.231-.076*lift-.158*lift*sin(u),1.132+.673*lift+.062*lift*cos(u),.341+lift*(.028+.042*sin(u+.7)))
}

// The linen square hangs from one corner. Each successive row trails the
// hand a little further through its arc. The hem flutters between waves.
function kerchief(actor:T.Object3D){
  const nx=10,ny=15
  const cloth=new T.BufferGeometry(),faces:number[]=[],colours:number[]=[]
  const xyz=new T.BufferAttribute(new Float32Array(3*(nx+1)*(ny+1)),3).setUsage(T.DynamicDrawUsage)
  for(let i=0;i<=ny;i++)for(let j=0;j<=nx;j++){
    const a=i*(nx+1)+j,b=a-nx-1
    if(i&&j)faces.push(b-1,a-1,a,b-1,a,b)
    if(j===1||j===nx-1||i===ny-1)colours.push(.309,.423,.534)
    else colours.push(.962,.899,.768)
  }
  cloth.setAttribute('position',xyz)
  cloth.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  cloth.setIndex(faces)
  const fabric=new T.MeshStandardMaterial({roughness:.773,vertexColors:true,side:T.DoubleSide})
  fabric.userData.actor=true
  cloth.boundingSphere=new T.Sphere(new T.Vector3(-.29,1.278,.392),.872)
  const item=new T.Mesh(cloth,fabric)
  item.name='Lommetørklædet'
  item.castShadow=item.receiveShadow=true
  item.layers.enable(1)
  actor.add(item)
  const anchor=new T.Vector3(),trail=new T.Vector3()
  return (time:number,t:number)=>{
    wrist(anchor,t)
    for(let i=0;i<=ny;i++){
      const v=i/ny
      wrist(trail,t-.205*v)
      const width=.009+.152*sin(PI*.944*v)
      const drag=(trail.x-anchor.x)*.617
      const lift=.051*sin(7.617*time-2.31*v)*v
      for(let j=0;j<=nx;j++){
        const u=j/nx-.5,fold=sin(24*u-4.19*v+time*3.47)
        xyz.setXYZ(i*(nx+1)+j,anchor.x+drag+.081*v+width*u,
          anchor.y-.431*v+drag*drag+lift+.043*v*fold*u,
          anchor.z+.108*v+.029*fold*sin(v*1.95)+.116*u*v+.087*v*sin(5.351*time-4.67*v))
      }
    }
    xyz.needsUpdate=true
    cloth.computeVertexNormals()
  }
}

function sendoff(root:T.Group){
  const {pose,actor,plant,grasp,expression}=performer(root,8,2)
  const {pelvis,head,spine,chest}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.set(-1.676,0,-1.373)
  actor.rotation.y=.941
  under(root,-1.676,-1.373,.931,.762)
  const hand=new T.Vector3(),wave=kerchief(actor)
  return (time:number,t:number,d:number)=>{
    const lift=sweep(t),lean=.547+.453*cos(2.191*time)
    const glance=smooth(t,5.059,5.788)-smooth(t,6.804,7.461)
    pelvis.bone.position.set(.033*lift-.014,.925-.018*lean,0)
    spine.bone.rotation.set(.023-.064*lift,-.048+.073*glance,-.052*lift)
    chest.bone.rotation.set(.026+.017*lean,.184*glance,-.023*sin(time))
    head.bone.rotation.set(-.293+.061*glance+.043*sin(time*4.116),.113+.249*glance,-.064+.079*lean)
    plant(0,-.113,.093,.092,0,-.197,1)
    plant(1,.142,.093,-.061,0,.267,1)
    for(const {hem,hip,train} of pose.sides){
      hem.bone.rotation.x=hip.bone.rotation.x*.549
      train.bone.rotation.x=.021
    }
    wrist(hand,t)
    grasp(0,hand.x,hand.y,hand.z,-1.023-1.112*lift,-.076-.093*lift,-.201*lift)
    grasp(1,.114,1.172+.041*lean,.266,-1.616,-.996,-.181)
    relax(pose,1,.387)
    if(d<9)fingers(time,.15,0)
    wave(time,t)
    expression(time+.263,d,.251+.521*lift,.198+.447*lift)
  }
}

export function farewell(parent:T.Group){
  const root=new Activity('Slangerupvognen')
  parent.add(root)
  root.position.set(yard[0],.004,yard[1])
  root.rotation.y=-Math.atan2(cart.dz,cart.dx)
  const team=wagon(126,1,'grain')
  root.add(team.root)
  const mother=sendoff(root),boy=passenger(root)
  let last=-1
  return (time:number,p:P)=>{
    const range=dist(yard,p)
    root.visible=range<57
    if(!root.visible){last=-1;return}
    if(range>17&&last>=0&&time-last<.084)return
    const dt=last<0?0:clamp(time-last,0,.121)
    last=time
    const look=range<7?(p[0]-cart.x)*cart.dz-(p[1]-cart.z)*cart.dx:0
    team.update(time,dt,range,0,0,0,look)
    const t=time%interval
    mother(time,t,range)
    boy(time,t,range)
  }
}
