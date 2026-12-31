import * as T from 'three'
import {dressed} from '../costume'
import {Batch,clamp,frame,type V} from '../geometry'
import {reaching} from '../handwork'
import {deck,half} from '../krudtloeb/passage'
import {waterline} from '../landing'
import {sides} from '../mason'
import {rod} from '../moulding'
import {footingPose,shapeFingers,survey} from '../posture'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {fitClothes} from '../wardrobe'

const {cos,sin,PI}=Math
const black=0x342c28,iron=0x282728,ochre=0xc6a06a,paint=0x833b30
const oak=0x775031,ash=0xb88b53,hemp=0xb39063
const f=frame([0,0],1,0),p=f.pos
const pin=2.31,lock=.591,seat=.543,station=1.655
const wood=timber.clone()
wood.onBeforeCompile=timber.onBeforeCompile
wood.userData.actor=true

// A flat-bottomed pram with a clear passage between the two rowing stations.
// The broad transoms meet the same steps on either side of Trangraven.
function pram(group:T.Group){
  const b=new Batch()
  const breadth=(x:number)=>2.326-.021*x*x-.00169*x**4
  const side=(x:number,y:number,s:number)=>p(x,y,s*(breadth(x)-.078*(deck-y)))
  const count=31,pitch=2*half/count
  for(let i=0;i<count;i++){
    const x=(i+.5)*pitch-half
    b.box([0x957153,0xa37e59,0x896849,0x9d7752][i%4],f,x,deck-.031,0,pitch-.006,.062,2*breadth(x)-.14)
  }
  for(const s of sides){
    for(let i=0;i<16;i++){
      const a=half*(i/8-1),d=a+half/8
      for(const [h,y,c] of [[-1.752,-1.03,black],[-1.03,-.437,0x62412f],[-.437,-.361,ochre],[-.361,-.077,paint],[-.077,deck,black]])
        b.quad(c,side(a,h,s),side(d,h,s),side(d,y,s),side(a,y,s))
      if(s>0)b.quad(black,side(a,deck-.044,-1),side(d,deck-.044,-1),side(d,deck-.044,1),side(a,deck-.044,1))
      const l=Math.max(a,-half+.043),r=Math.min(d,half-.043)
      for(const y of [-.797,-.421,-.09,deck])
        beam(b,y===-.421?ochre:black,side(l,y,s),side(r,y,s),y===deck?.154:.066,y===deck?.134:.072)
    }
    const end=s*half
    b.quad(black,side(end,deck,1),side(end,deck,-1),side(end,-1.752,-1),side(end,-1.752,1))
    b.box(oak,f,end-s*.036,deck-.128,0,.072,.255,2.638)
    // The oar pivots between two thole pins, in a sleeve of greased leather.
    b.box(oak,f,0,.319,s*pin,.34,.414,.185)
    for(const x of [-.095,.095]){
      b.post(black,f.point(x,s*pin),.449,.786,.032,.026,10)
      b.post(ochre,f.point(x,s*pin),.753,.789,.032,.028,10)
    }
    b.box(ash,f,.416,seat-.04,s*station,.423,.08,.914)
    for(const x of [.27,.568])b.box(oak,f,x,.297,s*station,.102,.362,.744)
    b.box(black,f,-.485,deck+.077,s*station,.11,.154,.842)
    for(const k of sides){
      const a=k*1.084,d=k*2.983
      const rail=(x:number,h:number)=>p(x,h,s*(breadth(x)-.104))
      for(const x of [a,d]){
        beam(b,black,rail(x,deck),rail(x,1.017),.112,.104)
        beam(b,ochre,rail(x,.978),rail(x,1.056),.127,.116)
      }
      beam(b,paint,rail(a,.946),rail(d,.946),.097,.071)
      beam(b,oak,rail(a,.487),rail(d,.487),.056,.087)
      const n=s*1.47,u=k*3.63
      b.box(black,f,u,.347,n,.172,.461,.18)
      b.box(oak,f,u,.474,n,.397,.076,.085)
      for(let j=0;j<3;j++)ring(b,hemp,f,u,.232+.046*j,n,.154,.024,PI/2,10)
    }
    // A lidded stores chest secured between the rail and the gangway.
    const u=s*1.986,n=s*1.611
    b.box(s>0?0x535f55:oak,f,u,.394,n,1.292,.513,.684)
    b.box(0x926540,f,u,.672,n,1.336,.071,.729)
    for(const x of [u-.459,u+.459]){
      b.box(iron,f,x,.712,n,.069,.015,.739)
      for(const j of sides)b.box(iron,f,x,.443,n+j*.354,.069,.532,.03)
    }
    b.box(iron,f,u,.598,n-s*.36,.092,.17,.041)
    for(let j=0;j<4;j++)ring(b,hemp,f,u,.729+.023*(j%2),n,.12+j*.053,.024,PI/2,15)
  }
  b.mesh(group,wood)!.layers.enable(1)
}

// A long ash sweep reaches the water well below the high cargo deck.
// The lower corner of the blade, rather than its centre, sets the catch.
export const strokeLength=4.65,bladeExit=.45
const tip=4.54,height=.114
const touch=Math.asin((lock-waterline)/Math.hypot(tip,height))-Math.atan2(height,tip)
function sweep(group:T.Group,s:number){
  const b=new Batch()
  rod(b,ash,[0,0,-.988],[0,0,-.452],.029,9)
  rod(b,0x946435,[0,0,-.452],[0,0,3.83],.047,9)
  rod(b,0x503225,[0,0,-.247],[0,0,.247],.057,10)
  const shape=[[3.586,.046,.039],[3.884,.097,.033],[4.34,.138,.025],[tip,height,.022],[4.58,.062,.015]]
  const section=([z,h,w]:number[],i:number):V=>[w*cos(i*PI/4),h*sin(i*PI/4),z]
  for(let i=0;i<8;i++){
    for(let j=1;j<shape.length;j++){
      const a=shape[j-1],d=shape[j]
      b.quad(j===4?paint:ash,section(a,i),section(a,i+1),section(d,i+1),section(d,i))
    }
    b.tri(paint,[0,0,4.589],section(shape[4],i),section(shape[4],i+1))
  }
  const oar=b.mesh(group,wood)!
  oar.position.set(0,lock,s*pin)
  oar.layers.enable(1)
  return oar
}

function oarsman(group:T.Group,side:number){
  const oar=sweep(group,side)
  const variant=side<0?3:4
  const {actor,detail,pose}=dressed(3,variant)
  fitClothes(pose,3,variant)
  const {spine,chest,head}=pose
  const plant=footingPose(pose),grasp=reaching(pose),fingers=shapeFingers(pose,false,true)
  const axis=new T.Vector3(),hand=new T.Vector3(),ahead=new T.Vector3(0,0,1)
  const wrist=new T.Quaternion(),twist=new T.Quaternion()
  actor.rotation.y=-PI/2
  actor.position.set(.416,seat-.819,side*station)
  group.add(actor)
  for(const [i,{s,hem,train}] of pose.sides.entries()){
    plant(i,.135*s,deck+.099-actor.position.y,.625+s*.026,-.14,.161*s,1)
    hem.bone.rotation.x=-1.396
    train.bone.rotation.x=.147
  }
  return (angle:number,pitch:number,feather:number,time:number,range:number)=>{
    detail(range)
    oar.rotation.set(pitch,side>0?angle:PI-angle,side*feather*1.427,'YXZ')
    const a=cos(pitch)*sin(angle),b=-sin(pitch),c=side*cos(pitch)*cos(angle)
    const lean=.148+1.194*angle
    spine.bone.rotation.set(lean,.097*side,.027*sin(time+side))
    chest.bone.rotation.set(.194*angle,.147*side*feather,-.064*side)
    head.bone.rotation.set(.125-.797*lean,survey(time+side*2.34)*.73-.11*side,.031*cos(time))
    // Transform points on the same loom into the rower's local frame.
    for(const [i,{s}] of pose.sides.entries()){
      const grip=.768-.141*side*s
      hand.set(oar.position.z-actor.position.z-grip*c,lock-actor.position.y-grip*b,actor.position.x+grip*a)
      axis.set(c,b,-a).multiplyScalar(s*side)
      wrist.setFromUnitVectors(ahead,axis).multiply(twist.setFromAxisAngle(ahead,-s*(1.299+.238*feather)))
      grasp(i,hand,wrist)
    }
    fingers(time,0,0)
  }
}

export function makeFerry(group:T.Group){
  pram(group)
  const crew=sides.map(s=>oarsman(group,s))
  return (cycles:number,way:number,effort:number,time:number,range:number)=>{
    const t=cycles-Math.floor(cycles)
    const drive=t<bladeExit?t/bladeExit:(1-t)/(1-bladeExit)
    const immersion=t<bladeExit?Math.min(t,bladeExit-t):Math.max(bladeExit-t,t-1)
    const power=T.MathUtils.smoothstep(effort,0,.27)
    const pitch=touch-.078+power*(.078+.098*sin(clamp(immersion*15,-PI/2,PI/2)))
    const feather=1-power*(1-T.MathUtils.smoothstep(-immersion,.019,.113))
    // Back water on the return trip, keeping the crew seated facing aft.
    const angle=.294*way*cos(PI*drive)*power
    for(const row of crew)row(angle,pitch,feather,time,range)
  }
}
