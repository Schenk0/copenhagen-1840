import {Color,DynamicDrawUsage,Group,InstancedMesh,Matrix4,type BufferGeometry} from 'three'
import {Batch,frame,type Frame,type P} from '../geometry'
import type {Work} from '../mason'
import {solid} from '../materials'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {tradeCue} from './tradesCalls'
import {component} from './tradesFixtures'

const {PI,cos,sin}=Math,tau=2*PI
const basis=frame([0,0],1,0),p=basis.pos
const fill=new Color()
type Motion={group:Group;at:P;next:number;tick:(time:number,distance2:number)=>void}
const motions:Motion[]=[]

export function updateDomestic(pos:P,time:number,dt:number){
  for(const item of motions){
    const dx=item.at[0]-pos[0],dz=item.at[1]-pos[1],d=dx*dx+dz*dz
    if(d>42*42){
      item.group.visible=false
      continue
    }
    if(item.group.visible&&time+dt*.25<item.next)continue
    item.group.visible=true
    item.tick(time,d)
    item.next=time+(d>25*25?.089:d>11*11?.039:0)
  }
}

function animation(work:Work,f:Frame,x:number,h:number,n:number){
  const at=f.point(x,n),group=new Group()
  group.position.set(at[0],h,at[1])
  group.rotation.y=-Math.atan2(f.dz,f.dx)
  group.visible=false
  work.group.add(group)
  return {at,group,next:0}
}

// Model in a bird's own frame. The neck hinges just below the colour
// change in the breast, so the tip of the beak meets the grain on a peck.
function breast(b:Batch){
  const section=[
    [-.165,.046,.048,.041],[-.103,.029,.094,.084],[-.012,.003,.121,.113],
    [.083,-.003,.103,.106],[.152,.02,.071,.071],[.171,.043,.012,.014]
  ]
  const at=(i:number,j:number)=>{
    const [x,y,h,r]=section[i],a=tau*j/7
    return p(x,y+h*cos(a),r*sin(a))
  }
  for(let i=0;i<5;i++)for(let j=0;j<7;j++){
    const c=j>1&&j<5?0xefe1c5:i%2?0xb89c77:0xcfbb97
    b.quad(c,at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1))
  }
  for(const s of [-1,1]){
    const a=p(-.14,.026,.067*s),e=p(.063,.043,.114*s)
    b.tri(0x988264,a,e,p(-.034,.095,.086*s))
    b.tri(0x766144,a,e,p(-.003,-.036,.115*s))
    for(let i=0;i<4;i++){
      const n=(.009+.017*i)*s,x=-.272+.012*i,y=.194-.022*i
      b.tri(i%2?0x654e35:0x493d32,p(-.114,.021,n),p(x,y,n*1.081),p(x+.041,y+.016,n*.891))
      b.tri(0x66513a,p(-.119,.033,n),p(-.066,.093,n),p(x+.042,y+.018,n*.876))
      b.tri(0xddd0b6,p(-.107+i*.026,.057,s*.106),
        p(-.08+i*.026,.035,s*.116),p(-.096+i*.026,.058,s*.11))
    }
  }
}

function head(b:Batch){
  const at=(i:number,t:number)=>{
    const a=tau*t/7,r=[.076,.051,.041][i]
    return p([0,.086,.129][i]+r*.677*cos(a),[0,.039,.127][i]-r*.687*cos(a),r*sin(a))
  }
  for(let i=0;i<2;i++)for(let t=0;t<7;t++)b.quad(i?0xe9dcba:0xccae7a,
    at(i,t),at(i+1,t),at(i+1,t+1),at(i,t+1))
  sphere(b,0xeee1c8,basis,.135,.137,0,.048,6,.05)
  for(const s of [-1,1]){
    const beak=p(.207,.124,0)
    b.tri(0xe4ae4f,p(.169,.117,.017*s),p(.168,.146,0),beak)
    b.tri(0xb66e27,p(.169,.117,.017*s),p(.168,.108,0),beak)
    b.tri(0xba2d1f,p(.167,.119,s*.016),p(.154,.073,s*.023),p(.135,.102,s*.022))
    const z=.042*s
    b.quad(0x221811,p(.145,.147,z),p(.153,.147,z),p(.153,.137,z),p(.145,.137,z))
    for(let i=0;i<3;i++){
      const u=.087+.027*i
      b.tri(0xb93424,p(u,.161,s*.007),p(u+.031,.167,s*.008),p(u+.019,.216-.008*i,0))
    }
  }
}

function leg(b:Batch){
  const c=0xbd8838
  rod(b,c,p(0,.01,0),p(-.025,.082,0),.008,3)
  rod(b,c,p(-.025,.082,0),p(.013,.133,0),.014,3)
  for(let i=-1;i<=1;i++)b.tri(c,p(.053,.002,i*.026),p(-.013,.003,-.007),p(0,.016,.006))
}

function part(make:(batch:Batch)=>void){
  let geometry:BufferGeometry|undefined
  return (parent:Group,count:number)=>{
    if(!geometry){
      const b=new Batch()
      make(b)
      geometry=b.mesh(new Group(),solid)!.geometry
    }
    const group=new InstancedMesh(geometry,solid,count)
    group.castShadow=group.receiveShadow=true
    group.frustumCulled=false
    group.instanceMatrix.setUsage(DynamicDrawUsage)
    parent.add(group)
    return group
  }
}
const bodies=part(breast),heads=part(head),feet=part(leg)
const base=new Matrix4(),joint=new Matrix4(),pose=new Matrix4()

export function hens(work:Work,f:Frame,x:number,n:number,phase:number){
  const flock=animation(work,f,x,0,n),{group,at}=flock
  group.name='Hønsegård'
  group.scale.setScalar(1.122)
  const birds=bodies(group,2),faces=heads(group,2),steps=feet(group,4)
  const feathers=[0xfff9e3,0xf4bf8d,0xe3ab72,0xbd9866]
  for(let i=0;i<2;i++){
    const c=feathers[(Math.floor(phase)+i*3)%4]
    birds.setColorAt(i,fill.setHex(c))
    faces.setColorAt(i,fill.lerp(new Color(0xffe6d3),.341))
  }
  let last=-1
  motions.push({...flock,tick(time,d){
    const beat=Math.floor((time+phase)/11.144)
    if(d<256&&last!==beat&&last>=0)tradeCue(time,at,'hens',.208,.902+.142*sin(phase+time),16)
    last=beat
    for(let i=0;i<2;i++){
      const local=time+phase*(i+1)+4.2*i
      const t=local%8.484,walk=Math.min(t/2.773,1),go=sin(walk*PI)
      const direction=Math.floor(local/8.484)%2?1:-1
      const stride=walk*10*PI
      const u=(i===0?-.583:.519)+direction*(-.272*cos(PI*walk))
      const v=.114*go*(i?-1:1)
      const turn=Math.max(0,(t-7.412)/1.072)
      const yaw=(direction<0?PI:0)+direction*PI*turn*turn*(3-2*turn)+.143*sin(1.812*local)
      const peck=Math.max(0,cos(local*6.176))**2*(1-turn)*Math.max(0,Math.min(1,(t-2.773)*2))
      const y=.201+.016*Math.abs(sin(stride))*go-.008*peck
      base.makeRotationY(yaw).setPosition(u,y,-v)
      pose.makeRotationZ(.029*cos(local*4.012)-.083*peck).premultiply(base)
      birds.setMatrixAt(i,pose)
      joint.makeRotationZ(-1.541*peck+.137*sin(2.612*local)*(1-peck))
      joint.setPosition(.091,.027,0).premultiply(pose)
      faces.setMatrixAt(i,joint)
      for(let j=0;j<2;j++){
        const a=stride+j*PI
        joint.makeTranslation(.063*cos(a)*go,.004-y+.063*go*Math.max(0,sin(a)),j?.036:-.036)
        steps.setMatrixAt(2*i+j,joint.premultiply(base))
      }
    }
    birds.instanceMatrix.needsUpdate=faces.instanceMatrix.needsUpdate=steps.instanceMatrix.needsUpdate=true
  }})
}

const wheel=component(b=>{
  const radius=.444
  const at=(i:number,d:number,z:number)=>p(d*cos(tau*i/32),d*sin(tau*i/32),z)
  for(let i=0;i<32;i++){
    const colour=i%2?0x885330:0x7d492a
    for(const z of [-.029,.029]){
      b.quad(colour,at(i,radius,z),at(i+1,radius,z),at(i+1,.398,z),at(i,.398,z))
    }
    b.quad(0x5d3925,at(i,radius,.029),at(i+1,radius,.029),at(i+1,radius,-.029),at(i,radius,-.029))
    if(i%2===0)rod(b,0x9d643e,p(0,0,0),at(i,.414,0),.013,5)
  }
  rod(b,0x664028,p(0,0,-.091),p(0,0,.091),.075,10)
  sphere(b,0x906138,basis,0,0,.073,.069,7,.071)
})

export function spinningWheel(work:Work,f:Frame,x:number,h:number,n:number,phase:number){
  const gear=animation(work,f,x,h,n)
  gear.group.name='Spinderok'
  const flywheel=wheel(gear.group)
  motions.push({...gear,tick(t){
    const angle=t*1.183+phase
    flywheel.rotation.z=(t*3.161+2.498*sin(angle)+phase)%tau
  }})
}
