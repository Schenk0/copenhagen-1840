import {Group} from 'three'
import {occupy} from '../backyards/domesticPlants'
import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {Batch,frame,type P,type V} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {stand} from '../placement'
import {metal} from '../siding'
import {droplets,ripple,streams} from '../spouts'
import {beam} from '../timbers'
import {sphere,turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {spot} from './site'

const {PI,sin,cos,sqrt}=Math
const wheelColour=0x33564e,iron=0x413b32,brass=0xc79247,copper=0xa8653d,steel=0x8e8779
const axle=-1.24,high=1.255,throwRadius=.361,reach=1.53
const h=.676
const trial=spot(152.246,43.728,2.447)
const centre=trial.point(0,0)

// The crank, conrod and crosshead are separate rigid parts. Their pivots
// give an exact slider-crank path even as the trial starts or slows.
function wheel(b:Batch){
  const at=(i:number,r:number,n:number)=>unit.pos(r*cos(i*PI/32),r*sin(i*PI/32),n)
  for(let i=0;i<64;i++){
    for(const [r,c] of [[.829,wheelColour],[.959,iron]]){
      b.quad(c,at(i,r,-.101),at(i,r,.101),at(i+1,r,.101),at(i+1,r,-.101))
    }
    for(const s of sides){
      const n=s*.101
      b.quad(wheelColour,at(i,.829,n),at(i,.96,n),at(i+1,.96,n),at(i+1,.829,n))
      b.quad(0x9d804c,at(i,.905,n*1.03),at(i,.925,n*1.03),at(i+1,.925,n*1.03),at(i+1,.905,n*1.03))
    }
    if(i%8===0){
      rod(b,wheelColour,at(i,.12,0),at(i,.857,0),.059,8)
      rod(b,brass,at(i,.877,.09),at(i,.877,.131),.028,7)
      rod(b,iron,at(i,.723,-.076),at(i,.723,.072),.074,8)
    }
  }
  rod(b,wheelColour,unit.pos(0,0,-.183),unit.pos(0,0,.183),.171,14)
  rod(b,brass,unit.pos(0,0,.183),unit.pos(0,0,.218),.121,14)
  rod(b,iron,unit.pos(0,0,.184),unit.pos(throwRadius,0,.184),.074,8)
  rod(b,brass,unit.pos(throwRadius,0,.151),unit.pos(throwRadius,0,.356),.084,10)
  rod(b,steel,unit.pos(0,0,.211),unit.pos(0,0,.244),.063,8)
}

const fly=component(wheel,metal)
const link=component(b=>{
  rod(b,0x806248,unit.pos(0,0,0),unit.pos(reach,0,0),.049,7)
  for(const x of [0,reach]){
    rod(b,brass,unit.pos(x,0,-.046),unit.pos(x,0,.069),.104,11)
    rod(b,iron,unit.pos(x,0,.068),unit.pos(x,0,.104),.052,7)
  }
},metal)
const ram=component(b=>{
  b.box(wheelColour,unit,.028,0,0,.207,.282,.187)
  rod(b,steel,unit.pos(.058,0,0),unit.pos(1.31,0,0),.047,11)
},metal)

function bath(w:YardWork){
  const {trim}=w
  const p=trial.pos
  const at=trial.point(1.553,1.314)
  const width=2.061,depth=1.056
  for(const s of sides){
    trim.wood.box(0x614329,trial,1.553+s*width*.5,.373,1.314,.102,.744,depth+.111)
    trim.wood.box(0x614329,trial,1.553,.373,1.314+s*depth*.5,width,.744,.103)
    trim.wood.box(0x755537,trial,1.553,.751,1.314+s*depth*.5,width+.113,.068,.137)
    for(const x of [.773,1.441,2.358]){
      trim.iron.box(iron,trial,x,.377,1.314+s*(depth*.5+.061),.071,.741,.027)
      for(const y of [.167,.607])rod(trim.iron,steel,p(x,y,1.314+s*.598),p(x,y,1.314+s*.614),.018,6)
    }
  }
  occupy(trial,1.553,1.314,width+.109,depth+.108)
  const water=new Batch()
  water.quad(0x566456,p(.547,h,.816),p(.547,h,1.821),p(2.566,h,1.821),p(2.566,h,.816))
  const end=trial.point(1.847,1.467)
  water.mesh(trim.group,ripple(at,[end[0]-at[0],end[1]-at[1]],0),false)
  const flow=new Group()
  trim.group.add(flow)
  streams(flow,[{frame:shifted(trial,1.847,0),phase:.472,h:1.824,k:h,start:.832,end:1.467,radius:.049,arc:1.201}])
  droplets(flow,[frame(end,trial.dx,trial.dz)],h,111)
  // Leather hose returning the trial water to the intake.
  const hose:V[]=[[.928,.404,1.248],[.914,.865,1.114],[.899,.921,.793],[.939,.802,.544],[1.121,.508,.352]]
  for(let i=1;i<hose.length;i++)rod(trim.wood,0x473026,p(...hose[i-1]),p(...hose[i]),.05,9)
  return flow
}

let advance:((position:P,time:number,dt:number)=>void)|undefined
export function updatePump(position:P,time:number,dt:number){
  advance?.(position,time,dt)
}

export function pump(w:YardWork){
  const {trim}=w,p=trial.pos,wood=trim.wood,b=trim.iron
  const flow=bath(w)
  occupy(trial,-.061,.026,4.437,1.313)
  for(const s of sides){
    const n=s*.519
    wood.box(0x775134,trial,-.066,.118,n,4.444,.233,.208)
    for(const x of [-2.156,-.43,.723,1.896]){
      wood.box(0x56391e,trial,x,.148,0,.172,.181,1.278)
      b.box(iron,trial,x,.167,n,.234,.043,.272)
    }
    rod(b,iron,p(-.318,high+s*.178,.231),p(1.039,high+s*.178,.231),.027,6)
  }
  for(const n of [-.558,-.242]){
    for(const s of sides){
      const u=axle+s*.617
      beam(b,wheelColour,p(u,.21,n),p(axle,high,n),.141,.135)
      b.box(iron,trial,u,.224,n,.258,.081,.235)
    }
    b.box(wheelColour,trial,axle,high,n,.399,.336,.136)
  }
  rod(b,iron,p(axle,high,-.698),p(axle,high,.155),.078,14)
  const y=high
  for(const u of [.886,1.811]){
    b.box(wheelColour,trial,u,.695,.229,.264,.951,.436)
    b.box(brass,trial,u,1.061,.229,.301,.056,.446)
    b.box(iron,trial,u,.27,.229,.381,.097,.482)
    rod(b,brass,p(u-.026,y,.229),p(u+.026,y,.229),.244,18)
  }
  rod(b,copper,p(.832,y,.229),p(1.974,y,.229),.184,19)
  rod(b,wheelColour,p(1.969,y,.229),p(2.029,y,.229),.214,19)
  for(const a of [.943,1.172,1.487,1.744])rod(b,0x93542b,p(a,y,.229),p(a+.039,y,.229),.199,17)
  turnings(b,copper,trial,1.39,.229,[[1.355,.089],[1.582,.087],[1.65,.147],[1.745,.165],[1.953,.163],[2.011,.137],[2.065,.044],[2.09,0]],16)
  for(const yy of [1.731,1.929])b.post(brass,trial.point(1.39,.229),yy,yy+.049,.178,.178,16)
  b.post(brass,trial.point(1.847,.229),1.348,1.821,.067,.068,12)
  rod(b,brass,p(1.847,1.826,.207),p(1.847,1.826,.844),.072,12)
  sphere(b,copper,trial,1.847,1.824,.229,.106,9)
  rod(b,copper,p(1.847,1.826,.79),p(1.847,1.826,.852),.09,13)
  rod(b,iron,p(1.847,1.826,.852),p(1.847,1.826,.855),.062,12)
  const group=new Group()
  group.position.set(...p(0,high,0))
  group.rotation.y=-Math.atan2(trial.dz,trial.dx)
  trim.group.add(group)
  const spinning=fly(group,axle)
  const rodEnd=link(group,0,0,.371)
  const head=ram(group,0,0,.229)
  let a=.671,speed=0,wet=false
  advance=([x,z],time,dt)=>{
    const d2=(centre[0]-x)**2+(centre[1]-z)**2
    group.visible=d2<54*54
    speed+=(Math.min(dt,.128)*2.177)*((d2<92?1:0)-speed)
    wet=speed>(wet?.18:.47)
    flow.visible=wet
    if(!group.visible)return
    const diff=speed*Math.min(.099,dt)*3.621
    a=(a+diff)%(PI*2)
    spinning.rotation.z=a
    const u=axle+throwRadius*cos(a),v=throwRadius*sin(a)
    const length=sqrt(reach*reach-v*v)
    rodEnd.position.x=u
    rodEnd.position.y=v
    rodEnd.rotation.z=Math.atan2(-v,length)
    head.position.x=u+length
    if(wet&&a%PI<diff)tradeCue(time,centre,a<PI?'pump1':'pump2',.232,.936+.121*speed,12)
    if(wet&&a<1.135&&a>=1.135-diff)tradeCue(time,centre,'water',.126,1.061,9)
  }
  onDuty(trial.point(-1.531,-1.192),trial.point(-.824,0),3,'watch')
  onDuty(trial.point(2.902,-.416),trial.point(1.51,.37),5,'talk')
  const put=dress(trial),set=stand(trial)
  set('waterPail',2.966,1.688,.213)
  set('ladder',-2.792,-.941,1.419)
  set('case',-2.722,.438,.433)
  put('saw',-2.724,.356,.428,.131)
}
