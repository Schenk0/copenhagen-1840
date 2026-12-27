import {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,performer,piece,smooth,tau,unit} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {brig} from './brig'
import {gilding} from './frame'
import {axis,counter,operator,point,pos,theatre,wheel} from './plan'
import {table,walnut} from './room'
import {brass,ivory} from './street'

const {cos,sin,PI}=Math
const depth=.065,pitch=.068
const colours=[0x234760,0x337476,0x366475,0x579184,0x6a9c99]
const duration=12.614

// Keep the crank angle unwrapped so a sound cue can follow the same
// physical tooth past the bearing across the end of each performance.
function voyage(time:number){
  const turns=Math.floor(time/duration),t=time-turns*duration
  return tau*(turns+(t-1.583*smooth(t,5.095,7.519))/(duration-1.583))
}
export function crankAngle(time:number){
  const cycle=voyage(time)
  return cycle*4-.103*sin(8*cycle)
}

// Two combs move in opposite directions. Each crest is cut from
// painted card, with a curling white lip on the windward edge.
function sea(b:Batch,first:number){
  for(let i=first;i<5;i+=2){
    const count=9+i,z=depth+pitch*i,y=.188+.027*i
    const p=(j:number,h:number,n=0):V=>[-.752+1.504*j/count,y+h,z-n]
    for(let j=0;j<count;j++){
      const high=.048+.008*sin(3.127*i+j*4.667)
      const curve=[[0,0],[.288,.018],[.571,high],[.774,.032],[.865,.013],[1,0]]
      for(let k=1;k<curve.length;k++){
        const [u,v]=curve[k-1],[x,h]=curve[k]
        const base=.114-y
        b.quad(colours[i],p(j+u,base),p(j+u,v),p(j+x,h),p(j+x,base))
        b.quad(i<3?0x8db7a7:0xbdcdb2,
          p(j+u,v*(1-k*.19)-.009,.001),p(j+u,v,.001),p(j+x,h,.001),p(j+x,h*(1-(k+1)*.19)-.009,.001))
      }
      b.tri(ivory,p(j+.193,.011,.002),p(j+.608,high+.008,.002),p(j+.769,.031,.002))
      b.tri(ivory,p(j+.608,high+.008,.002),p(j+.797,high-.008,.002),p(j+.874,.011,.002))
      b.tri(0xc5d4bc,p(j+.067,-.023,.002),p(j+.522,-.011,.002),p(j+.378,-.02,.002))
    }
  }
}

const graspAt=.21
function crank(b:Batch){
  const at=(i:number,r:number,z:number):V=>[r*cos(i*tau/24),r*sin(i*tau/24),z]
  for(let i=0;i<24;i++){
    const p=(r:number,z:number)=>at(i,r,z),q=(r:number,z:number)=>at(i+1,r,z)
    b.quad(brass,p(.147,-.058),p(.168,-.058),q(.168,-.058),q(.147,-.058))
    b.quad(walnut,p(.168,-.058),p(.168,-.031),q(.168,-.031),q(.168,-.058))
    b.quad(walnut,p(.147,-.058),p(.147,-.031),q(.147,-.031),q(.147,-.058))
    if(i%3===0)rod(b,walnut,p(.027,-.044),p(.16,-.044),.012,6)
  }
  rod(b,gilding,[0,0,-.074],[0,0,-.031],.047,11)
  const r=wheel.r
  box(b,brass,r/2,0,.137,r+.032,.031,.026)
  rod(b,brass,[r,0,.132],[r,0,graspAt+.054],.012,7)
  rod(b,walnut,[r,0,graspAt-.048],[r,0,graspAt+.048],.021,8)
}

export function demonstration(parent:Group){
  const at=point(theatre.x,theatre.d)
  const root=new Activity('En Seilads paa Sundet')
  root.position.set(...pos(theatre.x,table,theatre.d))
  root.rotation.y=-Math.atan2(axis.dz,axis.dx)
  parent.add(root)

  const front=piece(root,b=>sea(b,0)),back=piece(root,b=>sea(b,1))
  const ship=piece(root,b=>brig(b,unit,0))
  const gear=piece(root,crank)
  gear.position.set(wheel.x-theatre.x,wheel.y-counter.h,wheel.d-theatre.d)
  const clerk=new Group()
  clerk.position.set(operator.x-theatre.x,-counter.h,operator.d-theatre.d)
  clerk.rotation.y=PI-operator.turn
  root.add(clerk)
  under(clerk,0,.036,.823,.732)
  const {pose,plant,grasp,expression}=performer(clerk,24)
  const {pelvis,head,spine,chest}=pose,fingers=shapeFingers(pose,false,false)
  const c=cos(operator.turn),s=sin(operator.turn)
  const dd=wheel.d+graspAt-operator.d
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(at,eye)
    root.visible=range<33
    if(!root.visible){last=-1;return}
    if(range>12&&last>=0&&time-last<.068)return
    last=time
    // Four turns to a complete voyage. A short pause by the far shore
    // lets the assistant glance up and present the returning ship.
    const t=time%duration,pause=smooth(t,5.412,6.232)-smooth(t,7.371,8.678)
    const cycle=voyage(time),angle=crankAngle(time),u=cos(angle),v=sin(angle)
    gear.rotation.z=angle
    front.position.set(.033*u,.004*v,0)
    back.position.set(-.033*u,-.004*v,0)
    ship.position.set(-.348*cos(cycle),.239+.014*sin(angle-.364),depth+pitch*1.5)
    ship.rotation.z=.058*sin(angle-.841)
    const reach=wheel.x+wheel.r*u-operator.x
    pelvis.bone.position.set(-.023*u,.913-.008*v,.014)
    spine.bone.rotation.set(.138-.056*v,-.049-.037*u,-.022*u)
    chest.bone.rotation.set(.032+.014*sin(time*1.883),-.108+.018*v,.023*pause)
    head.bone.rotation.set(.281-.117*v-.371*pause,-.316-.093*cos(cycle)+.101*pause,.077*pause-.042*u)
    plant(0,-.129,.093,.027,0,-.114,1)
    plant(1,.123,.093,-.064,0,.171,1)
    grasp(0,-reach*c-dd*s,wheel.y+wheel.r*v,reach*s-dd*c,-1.426-.354*v,.197*u-.091,.183)
    grasp(1,.314-.276*pause,.938+.433*pause,.343+.099*pause,-1.589-.793*pause,.529-.681*pause,-.157-.985*pause)
    pose.sides[1].knuckle.bone.rotation.z=-.348+.269*pause
    pose.sides[1].tips.bone.rotation.z=-.274+.139*pause
    if(range<9)fingers(time,0,pause)
    expression(time+.382,range,.116+.476*pause,.112+.291*pause)
  }
}
