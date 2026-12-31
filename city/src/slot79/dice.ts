import type {Group} from 'three'
import {under} from '../contact'
import {box,oval,performer,piece,smooth,staging} from '../gadeliv/stage'
import {along} from '../geometry'
import {chapel,point} from '../palace/plan'
import {shapeFingers} from '../posture'

// Constantin Hansen painted children playing at Christiansborg in 1834.
// This game sits on the sunny outer end of the chapel flight. Its exact
// location and the children are imagined.
const {sin,cos,PI}=Math
const tread=chapel.porch+1.959
const p=point(chapel.centre-10.357,tread)
const f=along(p,point(chapel.centre-11.357,tread))
const yaw=-Math.atan2(f.dz,f.dx)
const at=(x:number,z:number)=>f.point(x,-z)

function die(root:Group){
  return piece(root,b=>{
    box(b,0xdbc69e,0,0,0,.042,.042,.042)
    const pip=(x:number,y:number,z:number)=>oval(b,0x562921,.0104*x,.0104*y,.0104*z,.00357,.00357,5)
    for(const s of [-1,1]){
      pip(s,2,s)
      pip(s,s,2)
      pip(s,-2,s)
      pip(s,-2,-s)
      for(let j=-1;j<2;j++)pip(2,j,s)
    }
    pip(0,0,2)
    pip(0,-2,0)
    pip(-2,0,0)
    for(const x of [-1,1])for(const y of [-1,1])pip(x,y,-2)
  })
}

export function game(parent:Group){
  const {root,occupy,finish,cue}=staging(parent,{p,yaw,f,at},'Terninger paa Trappen')
  root.position.y=.646
  const dice=[die(root),die(root)]
  const turn=4.34,release=1.69,flight=.431,fall=.12
  const cast={side:1,time:0,reach:0,up:0,show:0}
  cue((clock,d)=>{
    const t=cast.time=clock%turn
    const s=cast.side=Math.floor(clock/turn)%2?1:-1
    cast.reach=smooth(t,.23,.772)-smooth(t,release+.07,release+.578)
    cast.up=.294*smooth(t,.769,1.31)-.08*smooth(t,1.356,release)-.214*smooth(t,release+.09,release+.56)
    cast.show=smooth(t,release+flight,2.597)-smooth(t,3.073,3.977)
    const v=t-release,w=v-flight
    const u=Math.max(0,Math.min(v/flight,1))
    const roll=smooth(w,0,fall)
    for(const [i,stone] of dice.entries()){
      stone.visible=d<16
      if(!stone.visible)continue
      const x=s*(.157-.112*cast.up-.258*u-.056*roll)
      const lift=v<0?cast.up:
        w<0?.214*(1-u)+4.905*v*(flight-v):w<fall?4.905*w*(fall-w):0
      stone.position.set(x,.023+lift,-.21+(i-.5)*.069+.048*Math.sin(u*PI))
      stone.rotation.set((s>0?0:PI/2)+u*(s>0?PI*2.5:PI*1.5),.418+i*.56,(u+roll)*PI)
    }
  })
  for(const s of [-1,1]){
    const k=s<0?.745:.803,x=s*.511,z=-.127,a=-s*1.118
    const {actor,grasp,plant,pose,expression}=performer(root,19,s>0?2:4,k)
    const fingers=shapeFingers(pose,false,false)
    const shelf=under(root,x,z,.699,.419)
    shelf.position.y=.004
    occupy(x,z,.318,.347)
    actor.position.set(x,0,z)
    actor.rotation.y=a
    pose.pelvis.bone.position.y=.123
    pose.head.bone.scale.setScalar(1.069)
    for(const [i,{s:side}] of pose.sides.entries()){
      const dx=side*.121-s*.11,dz=.423
      plant(i,(cos(a)*dx-sin(a)*dz)/k,.093-.1615/k,(sin(a)*dx+cos(a)*dz)/k,0,-a*.87+side*.164,1)
    }
    cue((time,d)=>{
      const active=cast.side===s
      const lift=active?cast.up:0,reach=active?cast.reach:0
      const cheer=cast.show*(active?.36:1)
      const look=.136*sin(time*1.512+s)
      pose.spine.bone.rotation.set(.253+.663*reach-1.271*lift-.119*cheer,-.179*s,.033*cos(time))
      pose.head.bone.rotation.set(.477-.599*reach+.489*lift-.518*cheer,-s*(.212+look),look*.33)
      const u=s*(.157-.112*lift)-x,v=-.21-z
      const index=s>0?0:1
      const h=.373+look*.288+.271*cheer
      grasp(index,(1-reach)*(-.204*s)+reach*(cos(a)*u-sin(a)*v)/k,
        h*(1-reach)+reach*(.057+lift)/k,.367*(1-reach)+reach*(sin(a)*u+cos(a)*v)/k,
        -1.353+.632*reach,s*.184,s*2.186*lift)
      grasp(1-index,s*.266,.067,-.134,-.589,s*.324,.142*s)
      if(d<9)fingers(time,.22,s*cheer)
      expression(time+s,d,.237+.589*cheer,reach)
    })
  }
  // The spectator bends over both boys, following the tumbling dice.
  const child=performer(root,19,3,.702)
  const {pose,plant,grasp,expression}=child
  child.actor.position.set(.103,0,-.897)
  pose.head.bone.scale.setScalar(1.138)
  occupy(.103,-.897,.282,.289)
  under(root,.103,-.897,.622,.52).position.y=.005
  cue((time,d)=>{
    const f=smooth(cast.time,.47,1.97)-smooth(cast.time,2.173,2.93)
    const laugh=cast.show
    pose.pelvis.bone.position.set(.047*sin(time),.903-.18*f,-.073*f)
    pose.spine.bone.rotation.x=.242+.516*f
    pose.head.bone.rotation.set(.617-.392*f,-.21+cast.side*(.231-.447*smooth(cast.time,release,release+flight)),.057*sin(2*time))
    for(const [i,{s}] of pose.sides.entries()){
      plant(i,.144*s,.093,.092*s,0,.17*s,1)
      grasp(i,s*(.168-.076*cast.show),.889-.293*f+.341*laugh,.231+.168*f,-1.318,s*.306,s*.381)
    }
    expression(time+.577,d,.32+.588*laugh,f)
  })
  return finish()
}
