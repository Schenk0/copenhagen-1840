import {Group} from 'three'
import {tradeCue} from '../backyards/tradesCalls'
import {component,unit} from '../backyards/tradesFixtures'
import {type Batch,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {at as offset} from '../orlog/site'
import {metal,timber} from '../siding'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {brass,hemp,iron,light,localGroup,oak,pine,tar} from './kit'

const {PI,cos,sin}=Math

function sheave(b:Batch,f:Frame,y:number){
  const p=f.pos
  rod(b,tar,p(.234,y,0),p(-.234,y,0),.198,12)
  for(const s of sides){
    b.box(pine,f,s*.174,y,0,.112,.592,.39)
    rod(b,iron,p(.262*s,y,0),p(.213*s,y,0),.088,8)
    b.box(iron,f,s*.236,y,0,.033,.632,.093)
  }
  b.box(iron,f,0,y+.267,0,.384,.059,.396)
  b.box(oak,f,0,y-.264,0,.385,.088,.382)
}

const gun=component(b=>{
  const p=unit.pos
  const tube:P[]=[[-1.42,.16],[-1.258,.299],[-1.242,.358],[-1.16,.372],[-1.113,.34],
    [-.876,.337],[-.852,.362],[-.819,.361],[-.796,.332],[-.412,.324],[-.382,.34],[-.325,.341],
    [-.302,.316],[.347,.306],[.371,.332],[.414,.334],[.434,.291],[1.1,.221],[1.196,.234],[1.286,.273],
    [1.435,.274],[1.493,.253],[1.501,.147],[1.203,.147],[1.202,0]]
  for(let i=1;i<tube.length;i++){
    const [u,r]=tube[i-1],[x,d]=tube[i]
    for(let k=0;k<20;k++){
      const a=k*PI/10,z=a+PI/10
      const pt=(t:number,v:number,h:number)=>p(t,v*sin(h),v*cos(h))
      const colour=i>=23?0x0f1010:i%3===0?0x3d3935:0x31312f
      b.quad(colour,pt(u,r,a),pt(u,r,z),pt(x,d,z),pt(x,d,a))
    }
  }
  rod(b,iron,p(.066,0,-.565),p(.066,0,.565),.129,12)
  sphere(b,iron,unit,-1.472,0,0,.14)
  for(const s of sides){
    rod(b,iron,p(.066,0,s*.556),p(.066,0,s*.586),.113,12)
    ring(b,hemp,unit,.059,.012,s*.443,.165,.044)
    rod(b,hemp,p(-.094,.069,s*.451),p(0,1.634,0),.046,8)
    rod(b,hemp,p(.212,.062,s*.451),p(0,1.634,0),.046,8)
    rod(b,brass,p(-1.096,0,s*.333),p(-1.096,0,s*.347),.059,8)
  }
  // The checking line steadies the breech as the sling takes up.
  rod(b,tar,p(-1.403,.132,0),p(0,1.554,0),.029)
},metal)

const oakKnee=component(b=>{
  const p=unit.pos
  const at=(i:number,s:number,y:number)=>{
    const t=i/14,x=-5.74+t*11.483
    return p(x,.93*(t*2-1)**2+y*.286,s*(.326-.11*t))
  }
  for(const s of sides)for(let i=0;i<14;i++){
    b.quad(s>0?oak:pine,at(i,s,-1),at(i,s,1),at(i+1,s,1),at(i+1,s,-1),.612,.333)
    b.quad(s>0?light:tar,at(i,-1,s),at(i,1,s),at(i+1,1,s),at(i+1,-1,s),.68,.37)
  }
  for(const j of [0,14])b.quad(light,at(j,-1,-1),at(j,-1,1),at(j,1,1),at(j,1,-1))
  for(const x of [-2.841,2.841]){
    ring(b,hemp,offset(unit,x,0,PI/2),0,.208,0,.416,.043,0,11)
    for(const s of sides)rod(b,hemp,p(x,.107,s*.349),p(.071*s,1.533,.017),.053,7)
    rod(b,tar,p(x,-.098,.361),p(x,-.098,-.361),.051)
  }
},timber)

const bottom=component(b=>{
  sheave(b,unit,0)
  ring(b,iron,unit,0,-.352,0,.146,.039)
})
const lines=component(b=>{
  for(const s of sides)for(const d of sides)
    rod(b,hemp,unit.pos(s*.101,0,d*.172),unit.pos(s*.101,-1,d*.172),.034,5)
})

// A four-part purchase. Rope paid out at the wheel equals four
// times the change of height between the two blocks.
export function tackle(w:YardWork,f:Frame,height:number,wood:boolean){
  sheave(w.body.wood,f,height)
  const root=localGroup(w.trim.group,f)
  const lift=new Group()
  const at=f.point(0,0)
  root.add(lift)
  const fall=lines(root,0,height)
  const hook=bottom(lift,0,1.928)
  const load=(wood?oakKnee:gun)(lift)
  const floor=wood?1.077:1.591
  const span=wood?2.301:1.12
  const occasion=wood?23.53:18.089
  return (time:number,dt:number,d:number)=>{
    const phase=time%occasion/occasion
    const u=phase<.349?phase/.349:phase<.548?1:phase<.875?1-(phase-.548)/.327:0
    const pulled=.5*(1-cos(u*PI))*span
    const lean=.025*sin(time*.89)+.018*sin(time*1.23)
    lift.position.y=floor+pulled
    lift.rotation.y=.048*sin(time*.798)
    load.rotation.z=lean
    hook.rotation.y=-lift.rotation.y
    fall.scale.y=height-lift.position.y-1.928
    if(d<18&&u>0&&u<1&&time%1.887<Math.min(.165,dt))
      tradeCue(time,at,'pulley',.152,.873+.112*sin(time),16)
    return 4*pulled
  }
}

export function winch(w:YardWork,f:Frame){
  const b=w.body.wood,p=f.pos,hub=.997
  for(const s of sides){
    const u=.862*s
    b.box(tar,f,u,.091,0,.219,.189,1.487)
    b.box(oak,f,u,.681,0,.183,1.194,.197)
    for(const d of sides)beam(b,pine,p(u,.127,.612*d),p(u,.961,0),.139,.138)
    w.trim.iron.box(iron,f,u,1.083,0,.167,.089,.235)
  }
  rod(b,oak,p(-.816,hub,0),p(.816,hub,0),.192,12)
  rod(b,tar,p(-1.284,hub,0),p(1.284,hub,0),.1,10)
  const root=localGroup(w.trim.group,f)
  const wheel=component(m=>{
    const v=unit.pos
    rod(m,hemp,v(-.59,0,0),v(.59,0,0),.244,12)
    for(const s of sides){
      const x=1.177*s
      for(let j=0;j<12;j++){
        const a=j*PI/6,d=a+PI/6
        const hand=(t:number,r:number)=>v(x,r*cos(t),r*sin(t))
        rod(m,tar,hand(a,.707),hand(d,.707),.078,7)
        rod(m,iron,hand(a,.777),hand(d,.777),.019,5)
        if(j%2)continue
        rod(m,pine,hand(a,.058),hand(a,.923),.05,7)
      }
    }
  },timber)(root,0,hub)
  return (length:number)=>{wheel.rotation.x=length/.244}
}
