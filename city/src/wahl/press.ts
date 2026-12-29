import type {Group} from 'three'
import {Activity} from '../exercits/activity'
import {box,oval,performer,piece,smooth,tau,unit} from '../gadeliv/stage'
import {dist,frame,type Batch,type P,type V} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {wahl} from '../shopfront'
import {beam} from '../timbers'
import {turnings} from '../trinity/carving'
import {under} from '../wain'

const {sin,cos,PI}=Math
const {floor}=wahl
export const centre=wahl.pt(2.055,-2.47)
const axis=-Math.atan2(wahl.f.dz,wahl.f.dx)-.39
const stance=.851,bed=.233,books=.726,pitch=.027,handle=bed+books+.222
const oak=0xa2693c,heart=0x875431,stain=0x653d27,iron=0x443b32
export const pressCycle=16.5

// The cheeks stand across the shop. Stand slightly to one side to
// withdraw the bar without fouling the nearest upright.
function framePress({wood,iron:bolts}:Work){
  const yaw=axis+.25
  const f=frame(centre,cos(yaw),-sin(yaw))
  const p=(u:number,h:number,n:number)=>f.pos(u,floor+h,n)
  for(const s of sides){
    const x=s*.305
    beam(wood,heart,p(x,.049,-.422),p(x,.049,.422),.154,.098)
    beam(wood,oak,p(x,.063,0),p(x,1.972,0),.193,.109,.013,f)
    for(const t of sides){
      beam(wood,heart,p(x,.098,t*.231),p(x,.306,t*.093),.104,.094)
      for(const [h,d] of [[.172,.171],[1.711,.143]]){
        bolts.box(iron,f,x,floor+h,t*d,.068,.078,.012)
        rod(bolts,0x63554a,p(x,h,t*d),p(x,h,t*(d+.023)),.024,8)
        bolts.box(0x887567,f,x,floor+h,t*(d+.022),.035,.035,.01)
      }
    }
    // Tongues at both ends of the platen slide in these guides.
    wood.box(stain,f,s*.249,floor+.928,0,.014,1.39,.068)
    wood.box(stain,f,x,floor+1.844,0,.115,.049,.196)
  }
  beam(wood,heart,p(-.372,.164,0),p(.372,.164,0),.342,.138)
  beam(wood,heart,p(-.391,1.705,0),p(.391,1.705,0),.286,.19)
  beam(wood,oak,p(-.21,1.817,0),p(.21,1.817,0),.311,.038,.007)
  beam(wood,oak,p(-.151,1.862,0),p(.151,1.862,0),.205,.056)
  bolts.post(iron,centre,floor+1.586,floor+1.617,.097,.097,12)
  bolts.post(iron,centre,floor+1.89,floor+1.901,.089,.092,12)
}

function screw(b:Batch){
  turnings(b,stain,unit,0,0,[
    [-.124,.049],[-.094,.049],[-.083,.076],[-.072,.083],[.064,.083],
    [.087,.063],[.108,.048],[.939,.048],[.963,.035],[.963,0]
  ],12)
  for(const y of [-.064,.052])b.post(iron,[0,0],y,y+.014,.085,.085,12)
  for(const s of sides){
    box(b,0x231b14,.082*s,0,0,.005,.041,.041)
    box(b,0x231b14,0,0,.082*s,.041,.041,.005)
  }
  // One continuous screw thread. Its lead also determines how far the
  // platen descends for each quarter turn of the bar.
  const thread=(j:number,r:number,h:number):V=>[-r*sin(tau*j/12),.112+j*pitch/12+h,-r*cos(tau*j/12)]
  for(let i=0;i<30*12;i++){
    const a=thread(i,.047,0),d=thread(i+1,.047,0)
    const b0=thread(i,.061,.009),b1=thread(i+1,.061,.009)
    b.quad(0x51331f,a,b0,b1,d)
    b.quad(0xbd8854,b0,thread(i,.047,.021),thread(i+1,.047,.021),b1)
  }
}

function folios(b:Batch){
  const calf=[0x72422e,0x674333,0xb6723f,0x823b2c,0x3e5551,0x663924]
  for(let i=0;i<11;i++){
    const y=i*books/11,x=.006*sin(2.342*i)
    const leather=calf[i%calf.length]
    beam(b,i%2?oak:heart,[-.229,y+.009,0],[.229,y+.009,0],.318,.018,.003)
    box(b,i%3?0xe4cca3:0xfce6bf,x,y+.042,-.009,.397,.042,.259)
    for(const t of sides){
      box(b,leather,x,y+.042+t*.022,0,.411,.004,.279)
      box(b,0xb6936d,x+t*.199,y+.042,-.011,.002,.003,.257)
    }
    // Round the leather over the sewing cords. Each rib catches light
    // along one edge and casts a dark line beneath it.
    box(b,leather,x,y+.042,.126,.412,.046,.02)
    const at=(u:number,a:number,d:number):V=>[x+u,y+.042+.024*sin(a),.136+(.016+d)*cos(a)]
    const bands=i%3?.077:.094
    for(let k=0;k<6;k++){
      const lo=k*PI/6-PI/2,hi=lo+PI/6
      b.quad(leather,at(-.206,lo,0),at(-.206,hi,0),at(.206,hi,0),at(.206,lo,0))
      for(const u of [-.206,.206])b.tri(leather,[x+u,y+.042,.136],at(u,lo,0),at(u,hi,0))
      for(let j=-2;j<=2;j++){
        const u=j*bands
        b.quad(stain,at(u-.006,lo,0),at(u-.006,hi,0),at(u,hi,.004),at(u,lo,.004))
        b.quad(i%3?0xca9355:heart,at(u,lo,.004),at(u,hi,.004),at(u+.004,hi,0),at(u+.004,lo,0))
      }
    }
  }
}

export function buildPress(parent:Group,work:Work){
  framePress(work)
  const root=new Activity('Bogbinderpressen')
  parent.add(root)
  root.position.set(centre[0],floor,centre[1])
  root.rotation.y=axis
  under(root,0,0,1.31,1.3)
  const stack=piece(root,folios)
  stack.position.y=bed
  const platen=piece(root,b=>{
    box(b,heart,0,.047,0,.476,.094,.349)
    box(b,oak,0,.108,0,.277,.033,.243)
    b.post(iron,[0,0],.115,.141,.09,.08,12)
    for(const s of sides)for(const t of sides)box(b,heart,s*.244,.047,t*.092,.015,.092,.102)
  })
  stack.rotation.y=platen.rotation.y=.25
  const spindle=piece(root,screw),bar=piece(root,b=>{
    rod(b,iron,[0,0,-.038],[0,0,-.482],.017,10)
    rod(b,0x80614a,[0,0,-.279],[0,0,-.472],.018,10)
    oval(b,iron,0,0,-.482,.021)
  })
  const {actor,grasp,plant,expression,pose}=performer(root,1,2)
  const {head,pelvis,spine,chest}=pose
  const fingers=shapeFingers(pose,false,false)
  actor.position.z=-stance
  under(actor,0,.067,.944,1.167)
  let last=-1
  return (time:number,eye:P)=>{
    const range=dist(eye,centre)
    root.visible=range<23
    if(!root.visible||range>10&&time-last<.094)return
    last=time
    const t=time%pressCycle
    const first=smooth(t,.032,1.698)-smooth(t,11.86,13.43)
    const second=smooth(t,3.546,5.756)-smooth(t,8.818,10.204)
    // The spindle holds still while the short iron pin is pulled out
    // and passed across to the perpendicular mortise.
    const regrip=smooth(t,2.284,2.926)-smooth(t,10.645,11.293)
    const pull=smooth(t,1.976,2.283)-smooth(t,2.926,3.219)
      +smooth(t,10.347,10.645)-smooth(t,11.293,11.589)
    const turns=(first+second)*.25
    const angle=(turns-.125-regrip*.25)*tau
    const travel=turns*pitch,reach=.116*pull
    const y=handle-travel
    spindle.rotation.y=PI/4-turns*tau
    spindle.position.y=y
    bar.rotation.y=-angle
    bar.position.set(reach*sin(angle),y,-reach*cos(angle))
    platen.position.y=bed+books-travel
    stack.scale.y=1-travel/books

    const check=smooth(t,5.82,6.536)-smooth(t,8.064,8.747)
    const look=smooth(t,13.49,14.261)-smooth(t,15.284,16.321)
    const effort=sin(first*PI)+sin(second*PI)
    const side=sin(angle),withdraw=pull*cos(2*angle),breath=.009*cos(time*2.819)
    pelvis.bone.position.set(side*.087,.902-.023*effort-.012*check,.038-.033*withdraw)
    pelvis.bone.rotation.y=.159*side
    spine.bone.rotation.set(.294+.041*check-.162*withdraw+breath,.263*side,-.068*side)
    chest.bone.rotation.set(.088-.068*withdraw,.189*side,.019*side)
    head.bone.rotation.set(.164+.415*check-.386*look+.111*pull+breath,
      -.394*side+.651*look-.206*check+.042*sin(time),-.088*check)
    plant(0,-.15,.093,.083,0,-.163,1)
    plant(1,.157,.093,-.126,0,.293,1)
    for(const [i,{s}] of pose.sides.entries()){
      const grip=(i?.439:.313)+reach
      grasp(i,grip*side,y,stance-grip*cos(angle),0,1.15*s+.45*angle,-1.882*s)
    }
    expression(time,range,.057+.127*look,.116+.476*effort)
    if(range<7.5)fingers(time,0,0)
  }
}
