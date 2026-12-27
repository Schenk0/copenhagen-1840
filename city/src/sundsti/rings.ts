import {Group,Vector3} from 'three'
import {Activity} from '../exercits/activity'
import {floor} from '../faelled/yard'
import {bone,gilt,performer,piece,red,smooth,tau} from '../gadeliv/stage'
import {dist,type Batch,type P,type V} from '../geometry'
import {rod} from '../moulding'
import {shapeFingers} from '../posture'
import {under} from '../wain'
import {flight,hoop,toss} from './rhythm'
import {game,span} from './site'

const {cos,sin,PI,sqrt,atan2}=Math
const length=.636,radius=.196
const facing=new Vector3(0,0,1)
const centre=game.point(0,0)

function hoopModel(b:Batch){
  // Bind the willow core in a spiral of two silks, with a knot and
  // short tails to make the half turn visible even against the sky.
  const point=(i:number,j:number):V=>{
    const a=tau*i/48,t=tau*j/6+i*PI/6,r=radius+.0135*cos(t)
    return [r*cos(a),r*sin(a),.0135*sin(t)]
  }
  for(let i=0;i<48;i++)for(let j=0;j<6;j++){
    b.quad(j<4?red:bone,point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1))
  }
  rod(b,gilt,[-.021,-radius,0],[.021,-radius,0],.021,8)
  for(const s of [-1,1]){
    const edge=(t:number,d:number):V=>[s*(.057*t+d),-radius-.108*t,.043*t+.012*sin(7*t)+s*d*t]
    for(let i=0;i<5;i++){
      const u=i*.2
      b.quad(s>0?red:bone,edge(u,-.011),edge(u,.011),edge(u+.2,.011),edge(u+.2,-.011))
    }
  }
}

function stick(b:Batch,colour:number){
  const run=(a:number,h:number,r:number,c:number)=>rod(b,c,[0,0,a],[0,0,h],r,7)
  run(-.103,length,.0115,0xd5a365)
  run(-.11,.087,.0162,colour)
  run(-.114,-.103,.018,gilt)
  run(.083,.103,.015,gilt)
  run(length-.084,length-.038,.013,colour)
  run(length-.026,length-.019,.013,colour)
  run(length-.008,length+.019,.012,gilt)
}

// All lengths here are measured from a palm, in that player's axes.
// A straight catch about four inches apart, a dip, then a scissor toss.
function action(t:number){
  const caught=toss+flight,end=2*toss
  const send=1-smooth(t,0,.446)+smooth(t,end-.225,end)
  const rest=smooth(t,0,.715)-smooth(t,toss-.284,caught-.16)
  const dip=smooth(t,caught,caught+.408)-smooth(t,end-.298,end)
  const cross=smooth(t,caught+.355,caught+.971)*(1-send)
  const palm=.063+.254*send+.149*rest+.061*dip+.063*cross
  const tip=.049-.199*send+.108*rest+.018*dip-.209*cross
  const h=1.451-.131*send-.413*rest-.388*dip-.038*cross
  const reach=.482-.011*send-.164*rest-.149*dip+.036*cross
  const dy=.177+.11*send-.026*rest-.087*dip+.113*cross
  const dx=tip-palm
  const dz=sqrt(length*length-dx*dx-dy*dy)
  const k=1-.431*dip-.067*cross
  const touch=radius-.025,u=palm+k*dx
  const y=h+dy*k-sqrt(touch*touch-u*u)
  return {palm,h,reach,dx,dy,dz,y,z:reach+dz*k,send,rest,dip,cross}
}

function partner(root:Group,side:number,id:number,pattern:number){
  const person=new Group()
  person.position.set(side*span,0,0)
  person.rotation.y=-side*PI/2
  root.add(person)
  under(person,0,.026,.833,.762)
  const {pose,plant,grip,expression}=performer(person,id,pattern)
  const {pelvis,head,spine,chest}=pose,fingers=shapeFingers(pose,false,true)
  const sticks=pose.sides.map(()=>piece(person,b=>stick(b,side>0?red:0x385566)))
  const axis=new Vector3()
  return (time:number,d:number,t:number,up:number)=>{
    const a=action(t)
    const {palm,h,reach,dx,dy,dz,send,rest,dip,cross}=a
    const sway=.022*sin(time*1.963+side)
    pelvis.bone.position.set(sway,.922-.052*dip-.009*rest,.013-.037*cross+.035*send)
    spine.bone.rotation.set(.103+.136*dip-.084*up,.077*sin(t*1.2),-.023*side*send)
    chest.bone.rotation.set(.031+.056*send-.057*up,.082*side*cross,-.031*dip)
    head.bone.rotation.set(-.087+.163*dip+.123*cross-.41*up,-.08*sin(t*1.2),sway+.024*side)
    for(const [i,{s}]of pose.sides.entries()){
      const stick=sticks[i],offset=.026*s*(cross+send)
      stick.position.set(palm*s,h+offset,reach)
      axis.set(s*dx,dy-offset,dz).normalize()
      stick.quaternion.setFromUnitVectors(facing,axis)
      grip(i,stick.position,axis)
      plant(i,s*.15,.093,side*s*.134,0,s*.175,1)
    }
    if(d<9)fingers(time,0,0)
    expression(time+.587*side,d,.387+.349*rest,.151+.393*up)
    return a
  }
}

export function ringspil(parent:Group){
  const root=new Activity('Ringspil paa Glaciset')
  root.position.set(game.x,floor(game),game.z)
  root.rotation.y=-atan2(game.dz,game.dx)
  parent.add(root)
  const loop=piece(root,hoopModel)
  const west=partner(root,-1,5,0),east=partner(root,1,6,1)
  const from=action(0),to=action(toss+flight)
  let last=-1
  return (time:number,eye:P)=>{
    const d=dist(centre,eye)
    root.visible=d<91
    if(!root.visible){last=-1;return}
    if(d>22&&last>=0&&time-last<(d>55?.106:.046))return
    last=time
    const {side,age}=hoop(time),t=Math.min(age/flight,1)
    const up=4*t*(1-t)
    const a=west(time,d,side<0?age:toss+age,up)
    const b=east(time,d,side>0?age:toss+age,up)
    if(age<flight){
      const x=span-from.z-t*(2*span-from.z-to.z)
      const y=from.y+(to.y-from.y)*t+4.905*age*(flight-age)
      loop.position.set(side*x,y,0)
      loop.rotation.set(.161*up,side*(t-.5)*PI,tau*t,'YXZ')
    }else{
      const hold=side>0?a:b
      loop.position.set(-side*(span-hold.z),hold.y,0)
      loop.rotation.set(0,side*PI/2,0,'YXZ')
    }
  }
}
