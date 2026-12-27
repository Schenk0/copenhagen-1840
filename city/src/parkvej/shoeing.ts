import * as T from 'three'
import {box,oval,performer,piece,smooth} from '../gadeliv/stage'
import type {V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {timber} from '../siding'
import {under} from '../wain'
import {cycle,hammer,hub,wheelTurn} from './motion'
import {strake,shoe,wheel} from './rim'

const {sin,cos,PI,max,min}=Math
const black=0x37332d,oak=0x92603b,steel=0x675e51
const xyz=(x:number,y:number,z:number):V=>[x,y,z]
export const nails=[0,-.268,.249]

function hammerman(root:T.Group){
  const {actor,grasp,plant,expression,pose}=performer(root,1,1)
  const {pelvis,spine,chest,head}=pose
  const fingers=shapeFingers(pose,false,true)
  const x=.132,z=-.709
  actor.position.set(x,0,z)
  under(root,x,z,.881,.743)
  const tool=piece(root,b=>{
    box(b,black,0,.082,0,.071,.153,.078)
    box(b,0x93918a,0,.01,0,.064,.021,.065)
    box(b,steel,0,.157,0,.061,.037,.061)
    rod(b,oak,[0,.081,.047],[0,.081,-.401],.019,8)
    rod(b,0x71412c,[0,.081,-.321],[0,.081,-.412],.022,8)
    oval(b,oak,0,.081,-.411,.022,.021,7)
  })
  const grip=new T.Vector3()
  return (time:number,t:number,d:number,turn:number)=>{
    const swing=smooth(t,1.406,2.038)-smooth(t,4.862,5.401)
    const pull=smooth(t,4.808,5.415)-smooth(t,7.484,8.231)
    const ready=smooth(t,1.609,1.962)-smooth(t,5.014,5.421)
    const a=nails[1]*smooth(t,2.562,3.126)+(nails[2]-nails[1])*smooth(t,3.56,4.242)
    let strike=0,lift=0,jolt=0
    for(const beat of hammer){
      const u=t-beat
      // Accelerate into the iron, with a much smaller return off the nail.
      lift+=smooth(u,-.641,-.24)*max(0,1-(max(0,u+.24)/.24)**2)
      strike+=1-min(1,Math.abs(u)/(u<0?.195:.318))
      jolt+=u<0?0:Math.exp(-u*17)*sin(31*u)
    }
    const raise=smooth(t,1.339,1.959)-smooth(t,5.112,5.417)
    const v=1-ready,h=hub+shoe*cos(a)+.008
    tool.position.set(.764*v-shoe*sin(a)*ready,1.021+raise*(h-.866)+.389*lift-.155*strike+.041*jolt,-.115*v-.054*lift)
    tool.rotation.set(.268*v-.906*lift,-.119*ready,a*ready,'ZXY')
    grip.set(0,.081,-.321).applyQuaternion(tool.quaternion).add(tool.position)
    const breath=sin(time*2.174),effort=pull*(.51+.49*cos(turn))
    pelvis.bone.position.set(.08-.174*swing-.037*pull-.054*lift,.897-.008*lift-.141*effort-.034*pull-.038*strike,.042*lift-.023*effort)
    spine.bone.rotation.set(.077-.109*lift+.156*strike+.401*effort,-.116*swing+.144*a*ready,-.041+.042*pull)
    chest.bone.rotation.set(.021+.018*breath+.117*effort,-.177*swing,.057*strike-.069*lift)
    head.bone.rotation.set(.374-.084*lift+.144*strike+.241*pull+.026*breath,
      -.277+.147*swing-.194*a,.03*sin(1.742*time))
    plant(0,-.175,.093,.117,0,-.311,1)
    plant(1,.184,.093,-.036,0,.269,1)
    // The free hand draws one end of the short double crank over.
    grasp(0,-.189+pull*(.157*sin(turn)+.189-x),
      .996+.038*breath+pull*(hub-.157*cos(turn)-.996-.038*breath),
      .273+.071*pull,-.44-.621*pull,.126,.041)
    grasp(1,grip.x-x,grip.y,grip.z-z,-1.286+.782*lift-.417*strike,-.179,-.083+a*ready)
    expression(time,d,.038,Math.min(1,.386+lift*.491+pull*.477))
    if(d<9)fingers(time,0,0)
  }
}

function smithsTongs(root:T.Group){
  const {actor,pose,plant,grasp,expression}=performer(root,3,6)
  const {pelvis,spine,chest,head}=pose
  const x=-.686,z=-.786
  const fingers=shapeFingers(pose,false,true)
  actor.position.set(x,0,z)
  under(root,x,z,.767,.714)
  const tongs=piece(root,b=>{
    for(const s of sides){
      const joint:V=[s*.012,0,-.149],end:V=[0,.033*s,-.062]
      rod(b,black,[.072*s,.019*s,-.469],joint,.014,7)
      rod(b,steel,joint,end,.019)
      rod(b,black,end,[0,.013*s,.018],.014)
      box(b,black,0,.012*s,0,.034,.012,.043)
    }
    rod(b,steel,[-.033,0,-.149],[.033,0,-.149],.021,8)
  })
  const forward=new T.Vector3(0,0,1),dir=new T.Vector3(),palm=new T.Vector3()
  return (time:number,t:number,d:number)=>{
    const toward=smooth(t,.613,1.746)-smooth(t,5.131,6.593)
    const up=smooth(t,.147,1.431)-smooth(t,5.236,6.768)
    const seat=smooth(t,1.422,1.949)-smooth(t,4.712,5.172)
    const wait=smooth(t,5.367,6.793)-smooth(t,9.164,10.504)
    const cross=sin(toward*PI)
    // The nearer end of the iron changes sides as the smith carries it
    // around. The pivot stays in the jaws until the last nail is home.
    const tx=-1.582*(1-toward),ty=.361+.579*up-.177*seat+.136*wait
    const tz=-.171*(1-toward)+.293*cross,angle=PI*(toward-1)
    const side=cos(angle)
    dir.set(tx-.239*side,ty+.541,tz+.239*sin(angle))
    tongs.position.copy(dir)
    dir.set(dir.x-x,dir.y-1.159,dir.z-z-.041).normalize()
    tongs.quaternion.setFromUnitVectors(forward,dir)
    const breath=sin(time*2.203+.85),strain=1-up
    pelvis.bone.position.set(.024*side,.911-.082*strain+.006*breath,.017*strain)
    spine.bone.rotation.set(.068+.22*strain+.057*seat,.337*side,-.053*side)
    chest.bone.rotation.set(.042+.018*breath,.189*side,-.07*side)
    head.bone.rotation.set(.324-.143*up+.073*seat+.014*breath,.363*side-.061*seat,.039*side)
    plant(0,-.155,.093,-.058,0,-.463,1)
    plant(1,.156,.093,.073,0,.38,1)
    for(const [i,{s}] of pose.sides.entries()){
      palm.set(s*.061,s*.015,-.373+.026*s*side).applyQuaternion(tongs.quaternion).add(tongs.position)
      grasp(i,palm.x-x,palm.y,palm.z-z,-1.381-.266*strain,.523*side,s*.087)
    }
    expression(time+.713,d,.081,.916-.242*wait)
    if(d<9)fingers(time,0,0)
    return {tx,ty,tz,angle}
  }
}

export function shoeing(root:T.Group){
  const ash=timber.clone()
  ash.onBeforeCompile=timber.onBeforeCompile
  ash.userData.actor=true
  const rim=piece(root,b=>{
    wheel(b,b,xyz)
    for(const s of sides){
      rod(b,steel,[0,0,-.312],[0,s*.157,-.312],.024)
      rod(b,oak,[0,s*.157,-.312],[0,s*.157,-.407],.024)
    }
  },ash)
  rim.position.y=hub
  const metal=new T.MeshStandardMaterial({roughness:.708,side:T.DoubleSide,metalness:.264})
  metal.userData.actor=true
  const hot=piece(root,b=>strake(b,xyz),metal)
  const studs=nails.map(()=>piece(root,b=>{
    rod(b,0x7d6757,[0,-.046,0],[0,.003,0],.007,6)
    oval(b,0xb19877,0,.002,0,.016,.009,5)
  }))
  const hit=hammerman(root),pass=smithsTongs(root)
  return (time:number,t:number,d:number)=>{
    const turn=wheelTurn(t)
    rim.rotation.z=turn+PI*(Math.floor(time/cycle)%2)
    hit(time,t,d,turn)
    const {tx,ty,tz,angle}=pass(time,t,d)
    // Transfer from the jaws to the rim and hide only when fully immersed.
    hot.visible=t<7.38
    if(t<1.949){
      hot.position.set(tx,ty,tz)
      hot.rotation.set(0,angle,0)
    }else{
      hot.position.set(0,hub,0)
      hot.rotation.set(0,0,turn)
    }
    const heat=1-.719*smooth(t,.913,6.784)-.281*smooth(t,6.486,7.316)
    metal.color.setRGB(.042+.173*heat,.024-.013*heat,.013-.007*heat)
    metal.emissive.setRGB(1.661*heat,.103*heat**3,.009*heat**4)
    for(const [i,n] of studs.entries()){
      n.visible=hot.visible&&t>1.92
      if(!n.visible)continue
      const a=nails[i]+turn,r=shoe+.033*(1-smooth(t,hammer[i]-.041,hammer[i]))
      n.position.set(-sin(a)*r,hub+cos(a)*r,0)
      n.rotation.z=a
    }
  }
}
