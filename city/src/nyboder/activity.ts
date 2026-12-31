import {Vector3,type Group} from 'three'
import {game} from '../garden/play'
import {streetLife} from '../raeve77/street'
import {lesson} from '../raeve77/lesson'
import {Activity} from '../exercits/activity'
import {box,oval,performer,piece,smooth,tau} from '../gadeliv/stage'
import {dist,type Batch,type Frame,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {basin,child,floor,point,seat} from './elephant'
import {ash,black,brass,distaff,hemp,pivot,walnut,wheel,wheelAngle,whorl} from './rock'
import {cutter} from './cutter'

const {sin,cos}=Math
const crank=.043,arm=wheel.z+.13-pivot.z,link=wheel.y-pivot.y

function rim(b:Batch){
  const at=(a:number,r:number,z=0):V=>[r*cos(a),r*sin(a),z]
  const section=[
    [.247,-.014,ash],[.25,-.021,walnut],[.278,-.021,brass],[.283,-.015,ash],
    [.283,-.008,walnut],[wheel.r,0,walnut],[.283,.008,ash],[.283,.015,brass],
    [.278,.021,walnut],[.25,.021,ash],[.247,.014,walnut]
  ]
  for(let i=0;i<48;i++){
    const a=tau*i/48,t=a+tau/48
    for(const [j,[r,z,c]] of section.entries()){
      const [s,v]=section[(j+1)%section.length]
      b.quad(c,at(a,r,z),at(t,r,z),at(t,s,v),at(a,s,v))
    }
    if(i%4)continue
    for(const [r,s,k] of [[.038,.063,.013],[.063,.206,.007],[.206,.224,.011],[.224,.251,.008]]){
      rod(b,walnut,at(a,r),at(a,s),k,6)
    }
    oval(b,ash,.082*cos(a),.082*sin(a),0,.013,.013,6)
  }
  rod(b,walnut,[0,0,-.045],[0,0,.045],.046,14)
  rod(b,black,[0,0,-.104],[0,0,.13],.009,8)
  for(const s of [-1,1])rod(b,brass,[0,0,s*.044],[0,0,s*.055],.031,12)
  rod(b,black,[0,0,.119],[crank,0,.119],.011)
  rod(b,brass,[crank,0,.115],[crank,0,.142],.009)
}

// The flyer revolves around the wound bobbin. Its eye feeds the single
// twisting end into the spindle from the spinner's side.
function flyer(b:Batch){
  rod(b,black,[0,0,-.249],[0,0,.096],.009,7)
  for(const [a,d,r,c] of [[-.236,-.215,.017,brass],[-.182,-.168,.041,walnut],[-.168,-.059,.033,hemp],
    [-.059,-.046,.041,walnut],[-.021,.021,whorl.r,ash],[-.003,.003,whorl.r+.001,walnut]]){
    rod(b,c,[0,0,a],[0,0,d],r,12)
  }
  box(b,walnut,0,0,-.193,.134,.021,.017)
  for(const s of [-1,1]){
    rod(b,walnut,[s*.058,0,-.198],[s*.066,0,-.043],.009,6)
    for(let i=0;i<4;i++){
      const z=-.158+.029*i
      rod(b,brass,[s*.061,0,z],[s*.05,.011,z],.0025,4)
    }
  }
}

function line(root:Group,tone:number,r:number){
  const mesh=piece(root,b=>rod(b,tone,[0,0,0],[0,1,0],r,5))
  const up=new Vector3(0,1,0),delta=new Vector3()
  return (a:Vector3,b:Vector3)=>{
    mesh.position.copy(a)
    delta.subVectors(b,a)
    mesh.scale.y=delta.length()
    mesh.quaternion.setFromUnitVectors(up,delta.normalize())
  }
}

function station(parent:Group,f:Frame,y:number,name:string){
  const root=new Activity(name)
  const center:P=[f.x,f.z]
  parent.add(root)
  root.position.set(f.x,y,f.z)
  root.rotation.y=-Math.atan2(f.dz,f.dx)
  let last=-1
  function nearby(time:number,eye:P){
    const d=dist(center,eye)
    root.visible=d<23
    if(!root.visible||d>8&&time-last<.094)return
    last=time
    return d
  }
  return {root,nearby}
}

function spin(parent:Group){
  const {root,nearby}=station(parent,seat,floor,'Hampespindersken')
  under(root,0,.313,1.128,1.511)
  const {pose,plant,grasp,expression}=performer(root,14,6)
  const fingers=shapeFingers(pose,false,false)
  const {pelvis,head,spine,chest}=pose
  const {x,y,z,r}=wheel
  const drive=piece(root,rim),spindle=piece(root,flyer)
  drive.position.set(x,y,z)
  spindle.position.set(whorl.x,whorl.y,z)
  const treadle=piece(root,b=>{
    box(b,walnut,x,0,arm*.5,.036,.034,arm+.032)
    box(b,ash,-.151,0,.159,.158,.029,.317)
    box(b,walnut,-.184,0,.278,.148,.026,.057)
  })
  treadle.position.set(0,pivot.y,pivot.z)
  const rodEnd=new Vector3(),pin=new Vector3()
  const stock=new Vector3(...distaff),feed=new Vector3(),draw=new Vector3(),eyelet=new Vector3(whorl.x,whorl.y,z-.249)
  const footman=line(root,walnut,.009),fibre=line(root,hemp,.006),draft=line(root,hemp,.0036),twist=line(root,0xf5dfb0,.0021)
  return (time:number,eye:P)=>{
    const d=nearby(time,eye)
    if(d===undefined)return
    const a=wheelAngle(time)
    drive.rotation.z=a%tau
    spindle.rotation.z=(a*r/whorl.r)%tau
    pin.set(x+crank*cos(a),y+crank*sin(a),z+.13)
    // Solve the crank and the treadle as two circles of fixed radius.
    // The ankle sits on the tilting board throughout the stroke.
    const dy=pin.y-pivot.y,dz=pin.z-pivot.z,k=Math.hypot(dy,dz)
    const theta=Math.atan2(dy,dz)-Math.acos((k*k+arm*arm+(pin.x-x)**2-link*link)/(2*k*arm))
    const c=cos(theta),s=sin(theta)
    treadle.rotation.x=-theta
    rodEnd.set(x,pivot.y+arm*s,pivot.z+arm*c)
    footman(rodEnd,pin)

    const t=time%13.421
    const glance=smooth(t,9.483,10.526)-smooth(t,11.459,12.361)
    const pull=(.5-.5*cos(time*2.613+.367*sin(time*1.126)))*(1-.783*glance)
    pelvis.bone.position.set(0,.521,-.011)
    spine.bone.rotation.set(.154-.059*pull-.067*glance,.082-.123*pull,.011*sin(a))
    chest.bone.rotation.set(.083+.022*sin(time*1.714),.046-.086*pull,.028)
    head.bone.rotation.set(.372-.279*glance+.104*pull,.124-.319*pull+.182*glance,-.067+.073*pull)
    plant(0,-.153,pivot.y+.108*c+.113*s,pivot.z+.113*c-.108*s,-theta,0,1)
    plant(1,.123,.093,.423,0,.116,1)
    for(const {hem,hip,train} of pose.sides){
      hem.bone.rotation.x=hip.bone.rotation.x*.44
      train.bone.rotation.x=.023
    }
    feed.set(.158+.015*pull,1.007+.045*pull+.014*sin(a*.447),.36-.064*pull)
    draw.set(.084-.199*pull,.868+.112*pull,.459-.153*pull)
    grasp(1,feed.x,feed.y,feed.z,-1.287,-.49-.191*pull,-.308)
    grasp(0,draw.x,draw.y,draw.z,-1.469,.564+.296*pull,.223)
    fibre(stock,feed)
    draft(feed,draw)
    twist(draw,eyelet)
    if(d<7.5)fingers(time,.16,0)
    expression(time+.839,d,.079+.266*glance,.29-.163*glance)
  }
}

function sail(parent:Group){
  const {root,nearby}=station(parent,child,0,'Et Skib i Gaarden')
  const size=.739,middle=dist([child.x,child.z],point(basin.x,basin.d))
  const {pose,plant,grasp,expression}=performer(root,19,3,size)
  const fingers=shapeFingers(pose,false,false)
  under(root,0,.033,.661,.519)
  const boat=piece(root,cutter),painter=line(root,walnut,.0027)
  const hand=new Vector3(),bow=new Vector3()
  return (time:number,eye:P)=>{
    const d=nearby(time,eye)
    if(d===undefined)return
    const t=time%6.114
    const haul=smooth(t,.672,1.835)-smooth(t,2.679,5.864)
    const look=smooth(t,2.744,3.319)-smooth(t,3.737,4.412)
    const wake=sin(5.631*time+.171)*(.329+.671*haul)
    hand.set(.169+.097*haul,.687+.087*haul,.465-.114*haul)
    boat.rotation.set(.113*wake,-.149+.368*sin(1.37*time),.046*cos(4.139*time))
    boat.position.set(-.062+.131*haul,basin.y+.004*wake,0)
    bow.set(.226,.082,0).applyQuaternion(boat.quaternion).add(boat.position)
    // The painter stays taut as he brings her alongside, then pays out.
    const reach=Math.sqrt(.386**2-(bow.x-hand.x)**2-(bow.y-hand.y)**2)
    boat.position.z=hand.z+reach-bow.z
    bow.z=hand.z+reach
    painter(hand,bow)
    pose.pelvis.bone.position.set(.007*haul,.898+.024*haul,-.04)
    pose.spine.bone.rotation.set(.56-.157*haul,-.066+.088*haul,.041)
    pose.chest.bone.rotation.set(.169-.044*haul,.033,.023*sin(time))
    pose.head.bone.rotation.set(.13-.372*look+.114*haul,-.147+.328*haul+.374*look,-.063+.072*haul)
    plant(0,-.153,.093,.052,0,-.172,1)
    plant(1,.154,.093,-.064,0,.211,1)
    grasp(0,-.163/size,.575/size,(middle-Math.sqrt(basin.r**2-.163**2))/size,-.691,.084,.162)
    grasp(1,hand.x/size,hand.y/size,hand.z/size,-1.067,-.237,.246)
    if(d<7.5)fingers(time,0,0)
    expression(time+.251,d,.357+.394*look,.163+.16*haul)
  }
}

export function nyboActivity(parent:Group){
  const spinner=spin(parent),boy=sail(parent)
  const {wash,players}=streetLife(parent),play=game(parent,players),pupils=lesson(parent)
  return (time:number,eye:P,splash:Parameters<typeof wash>[2])=>{
    spinner(time,eye)
    boy(time,eye)
    wash(time,eye,splash)
    play(time,eye)
    pupils(time,eye)
  }
}
