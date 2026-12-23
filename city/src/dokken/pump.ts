import * as T from 'three'
import {Batch,dist,frame,type P,type V} from '../geometry'
import {beam} from '../timbers'
import {rod} from '../moulding'
import {metal,timber} from '../siding'
import {sides} from '../mason'
import {groundContact} from '../traffic'
import {draught} from '../draught'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {dock,at} from './site'
import {pump,radius,ring} from './pumpPlan'

const oak=0x745039,tar=0x49392a,ash=0x927157,iron=0x423e35
const tau=2*Math.PI
const {cos,sin}=Math

// Shelter on the north side of the basin, above the smaller reservoir.
export function ginHouse({body,trim}:YardWork){
  const f=frame(at(...pump),dock.dx,dock.dz)
  const plank=body.wood
  const p=(a:number,y:number,r:number)=>f.pos(cos(a)*r,y,sin(a)*r)
  for(let i=0;i<ring;i++){
    const a=tau*(i+.5)/ring,b=a+tau/ring
    const here=f.point(cos(a)*radius,sin(a)*radius)
    plank.post(tar,here,0,4.319,.153,.143,8)
    body.stone.post(0x918374,here,-.11,.313,.207,.207,8)
    for(const y of [.342,.942,4.091])beam(plank,tar,p(a,y,radius),p(b,y,radius),.143,y>1?.266:.152)
    for(const s of sides){
      const end=a+s*.128
      beam(plank,oak,p(a,3.073,radius),p(end,4.093,radius-.143),.142,.155)
    }
    const roof=body.roof
    const edge=radius+.513
    roof.tri(i%4?0x9d5436:0x9f4f31,p(a,4.264,edge),p(b,4.264,edge),p(0,7.383,0),[0,0],[1.68,0],[.84,3.397])
    beam(plank,tar,p(a,4.22,edge),p(b,4.22,edge),.133,.176)
    beam(plank,ash,p(a,4.136,edge),p(0,7.282,0),.117,.179)
    beam(body.roof,0x793f2a,p(a,4.302,edge),p(0,7.446,0),.164,.13,.024)
  }
  for(const s of sides){
    beam(plank,oak,f.pos(-radius,4.19,s*.217),f.pos(radius,4.19,s*.217),.213,.303)
    beam(plank,oak,f.pos(s*.18,4.47,-radius),f.pos(s*.18,4.47,radius),.209,.278)
  }
  body.iron.post(iron,f.point(0,0),7.327,7.887,.113,.054,12)
  body.iron.post(0xb9883e,f.point(0,0),7.805,7.968,.153,.032,12)
  for(const h of [.46,3.87])body.iron.post(iron,f.point(0,0),h,h+.184,.397,.397)
  for(const x of [-.47,.47]){
    body.wood.box(oak,f,x,.17,0,.26,.341,2.348)
    trim.iron.box(iron,f,x,.345,0,.197,.038,.863)
  }
  groundContact(at(...pump),0,radius*1.93,radius*1.93,.84)
}

// Two opposed sweeps, a pegged master wheel and a smaller pinion.
// A 4:1 reduction in circumference gives four crank cycles per turn.
function drive(parent:T.Group,r:number,teeth:number){
  const b=new Batch(),m=new Batch()
  const at=(a:number,y:number,d:number):V=>[d*cos(a),y,d*sin(a)]
  for(let i=0;i<teeth;i++){
    const a=i*tau/teeth,d=(i+1)*tau/teeth
    beam(b,tar,at(a,3.278,r-.164),at(d,3.278,r-.164),.192,.243,0)
    beam(b,ash,at(a,3.278,r-.225),at(a,3.278,r+.073),.073,.161,.008)
    if(i%(teeth>20?7:2)===0)beam(b,oak,at(0,3.277,0),at(a,3.277,r-.114),.096,.209,.011)
  }
  const main=teeth>21
  const h=main?.251:2.897
  b.post(oak,[0,0],h,4.172,main?.236:.097,main?.228:.099,12)
  if(main){
    for(const s of sides){
      beam(b,oak,[0,1.117,0],[-1.657*s,.924,3.902*s],.207,.193,.014)
      beam(b,oak,[-1.446*s,.904,3.224*s],[-1.446*s,.904,4.416*s],.115,.097,.012)
      for(const u of sides){
        const z=3.82*s+u*.396
        rod(m,iron,[-1.421*s,.894,z],[.514*s,1.193,z],.024,6)
        rod(m,iron,[.866*s,1.441,3.8*s+u*.154],[0,2.014,0],.014,5)
      }
    }
  }else{
    beam(m,iron,[0,2.941,0],[.235,2.941,0],.06,.08,.008)
    rod(m,iron,[.235,2.856,0],[.235,3.024,0],.051)
  }
  b.mesh(parent,timber,true)
  m.mesh(parent,metal,true)
}

export function pumping(parent:T.Group){
  const centre=at(...pump)
  const root=new T.Group(),sweep=new T.Group(),pinion=new T.Group()
  root.name='Dokken · lille hestegang'
  root.position.set(centre[0],0,centre[1])
  root.rotation.y=-Math.atan2(dock.dz,dock.dx)
  root.userData.moving=true
  root.add(sweep,pinion)
  parent.add(root)
  const r=1.437
  drive(sweep,r,56)
  drive(pinion,r/4,14)
  pinion.position.x=r*1.25
  const team=sides.map((s,i)=>{
    const horse=draught(i?1:4)
    horse.root.position.set(0,0,3.82*s)
    horse.root.rotation.y=s>0?0:Math.PI
    under(horse.root,0,0,3.221,1.49)
    sweep.add(horse.root)
    return horse
  })
  return (time:number,eye:P)=>{
    const range=dist(eye,centre)
    root.visible=range<147
    if(!root.visible)return
    const travel=.998*time+.164*Math.sin(time*.784)
    const pace=.998+.164*.784*Math.cos(time*.784)
    const angle=travel/3.82
    sweep.rotation.y=angle
    pinion.rotation.y=-4*angle+Math.PI/14
    team.forEach((h,i)=>h.update(time,travel+.795*i,pace,range,.272,0))
  }
}
