import {Activity} from './activity'
import * as T from 'three'
import {dressed} from '../costume'
import {Batch,dist,frame,type P,type V} from '../geometry'
import {contact,iron,oak,pine,rope,tar} from '../gammelholm/timber'
import {onDuty} from '../holmen/yard/exterior'
import {reaching} from '../handwork'
import {sides} from '../mason'
import {rod} from '../moulding'
import {carriage} from '../orlog/christian'
import {footingPose} from '../posture'
import {beam,ring} from '../timbers'
import {sphere} from '../trinity/carving'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {guns,sheer as f} from './site'

const {PI,sin,cos}=Math
const black=0x302a25,bronze=0x86653b,bright=0xae854d
const pivot=-2.822,height=1.124,length=.252,drum=.162
const upper=5.543,block=1.776,bottom=1.174
const local=frame([0,0],1,0)

export function rack(w:YardWork){
  const {body,trim}=w
  const p=f.pos
  for(const [i,g] of guns.entries()){
    carriage(w,g)
    contact(g,0,0,2.426,1.736)
    if(i===2||i===4)onDuty(g.point(-.354,1.221),g.point(.386,.287),i===2?3:1,'tend')
    if(i%2)continue
    for(const s of sides)for(const x of [-.261,.353])
      body.wood.box(oak,g,x,.082,.678*s,.178,.166,.223)
  }
  for(const s of sides){
    const x=s*2.822
    contact(f,x,0,.751,3.988)
    body.wood.box(tar,f,x,.166,0,.486,.326,3.652)
    body.wood.box(oak,f,x,3.107,0,.34,5.91,.384)
    body.wood.box(tar,f,x,1.046,0,.267,.228,2.962)
    for(const t of sides){
      beam(body.wood,oak,p(x,.261,t*1.584),p(x,5.761,t*.057),.246,.261)
      beam(body.wood,oak,p(x,4.236,t*.193),p(x*.465,5.972,t*.193),.167,.203)
      beam(trim.iron,iron,p(x,.242,t*1.744),p(x,.453,t*1.7),.289,.044)
      rod(trim.iron,iron,p(x-.238,1.046,t*1.313),p(x+.238,1.046,t*1.313),.061)
      body.wood.box(pine,f,x,5.774,t*.277,.622,.243,.143)
    }
    for(const y of [.277,4.586,5.164,5.71,6.169])trim.iron.box(iron,f,x,y,0,.389,.121,.459)
    for(const t of sides){
      const u=s*.978
      beam(body.wood,tar,p(u,.044,.426*t),p(u,.781,.103*t),.117,.125)
      body.wood.box(oak,f,u,.792,0,.201,.172,1.076)
      body.wood.box(tar,f,u,.926,t*.356,.173,.11,.21)
    }
  }
  contact(f,0,0,3.481,1.151)
  body.wood.box(oak,f,0,6.059,0,6.993,.418,.418)
  body.wood.box(tar,f,0,6.305,0,7.127,.106,.475)
  // Two sheaves in each block. The lead goes back over the frame
  // to a crab winch carried by one foot of the sheers.
  for(const x of [-.136,.136]){
    rod(trim.iron,iron,p(x,upper,-.193),p(x,upper,.193),.128,12)
    body.wood.box(oak,f,x,upper,0,.268,.412,.297)
    body.iron.box(black,f,x,5.964,0,.098,.892,.464)
  }
  rod(trim.wood,rope,p(-.24,upper+.112,0),p(-2.659,upper+.112,.57),.028,7)
  rod(trim.wood,rope,p(-2.659,upper+.101,.57),p(pivot+drum,height,.71),.029,7)
  rod(body.iron,iron,p(pivot,height,-.248),p(pivot,height,1.832),.062)
  rod(body.wood,tar,p(pivot,height,.296),p(pivot,height,1.012),drum-.022,16)
  for(const z of [.331,.994])rod(trim.iron,iron,p(pivot,height,z-.024),p(pivot,height,z+.024),.247,16)
  for(let i=0;i<11;i++){
    const n=.377+i*.055
    rod(trim.wood,rope,p(pivot,height,n),p(pivot,height,n+.051),drum,14)
  }
}

// The lands, chase, cascabel and two lifting eyes belong to the same
// suspended piece. The strops descend to the trunnions on either side.
function piece(){
  const b=new Batch(),p=local.pos
  const profile=[
    [-1.593,.079],[-1.512,.087],[-1.411,.147],[-1.356,.277],[-1.273,.329],
    [-1.19,.33],[-1.17,.304],[-.624,.296],[-.594,.311],[-.543,.307],[-.522,.291],
    [.084,.279],[.102,.291],[.164,.286],[.192,.264],[1.257,.206],
    [1.341,.225],[1.474,.234],[1.587,.207],[1.592,.141],[1.139,.141]
  ]
  const at=(a:number,j:number):V=>{
    const [x,r]=profile[j]
    return [x,r*cos(a*PI/8),r*sin(a*PI/8)]
  }
  for(let j=0;j<profile.length-1;j++){
    const c=j>=18?0x261d17:j===4||j===8||j===12||j===16?bright:bronze
    for(let i=0;i<16;i++)b.quad(c,at(i,j),at(i+1,j),at(i+1,j+1),at(i,j+1))
  }
  rod(b,black,p(1.126,0,0),p(1.146,0,0),.142,16)
  sphere(b,bronze,local,-1.611,0,0,.119)
  rod(b,bronze,p(-.088,0,-.489),p(-.088,0,.489),.131,12)
  for(const s of sides){
    ring(b,bright,local,-.187,.276,s*.107,.114,.032)
    const n=s*.39
    for(const t of sides)rod(b,rope,p(-.088+t*.158,0,n),p(t*.027,block-.248,s*.107),.034)
    for(let i=0;i<8;i++){
      const v=(j:number)=>p(-.088+.158*cos(j*PI/8),-.158*sin(j*PI/8),n)
      rod(b,rope,v(i),v(i+1),.033)
    }
    rod(b,rope,p(s*.867,-.184,0),p(0,block-.306,-.031),.022)
    ring(b,iron,local,s*.031,block-.229,0,.121,.027)
    b.box(oak,local,s*.13,block,0,.268,.406,.314)
    rod(b,iron,p(s*.13,block,-.193),p(s*.13,block,.193),.11,12)
  }
  return b
}

export function winch(parent:T.Group){
  const group=new Activity('Søbatteriet · spillet')
  parent.add(group)
  group.position.set(f.x,.009,f.z)
  group.rotation.y=-Math.atan2(f.dz,f.dx)
  const mat=new T.MeshStandardMaterial({roughness:.617,vertexColors:true,
    side:T.DoubleSide,userData:{actor:true}})
  const load=piece().mesh(group,mat)!
  const lines=new Batch(),crank=new Batch()
  for(const x of [-.235,-.05,.05,.235])rod(lines,rope,[x,0,0],[x,1,0],.024)
  const cord=lines.mesh(group,mat)!
  rod(crank,black,[0,0,0],[length,0,0],.032)
  rod(crank,pine,[length,0,.031],[length,0,-.282],.034)
  const handle=crank.mesh(group,mat)!
  handle.position.set(pivot,height,-1.722)
  for(const m of [load,cord,handle])m.layers.enable(1)
  const worker=dressed(1)
  const {pose,actor,detail}=worker
  const {head,spine,chest,pelvis}=pose
  const hands=reaching(pose),plant=footingPose(pose)
  const axis=new T.Vector3(0,0,1),palm=new T.Vector3()
  actor.position.set(pivot-.207,0,-2.324)
  under(actor,0,.09,.91,1.34)
  group.add(actor)
  const centre=f.point(0,0)
  let previous=-1
  return function raise(pos:P,time:number){
    const range=dist(centre,pos)
    group.visible=range<113
    if(!group.visible||range>43&&time-previous<.087)return
    previous=time
    const t=time%31.7
    const lift=T.MathUtils.smoothstep(t,1.821,15.731)*(1-T.MathUtils.smoothstep(t,18.19,29.046))
    const turn=10*PI*lift
    const y=bottom+drum*turn/4
    load.position.y=y
    cord.position.y=y+block
    cord.scale.y=upper-y-block
    handle.rotation.z=turn
    const push=sin(turn),side=cos(turn)
    const bearing=.037*sin(time*1.731)
    detail(range)
    pelvis.bone.position.set(.039*side,.891+.028*push,.027)
    pelvis.bone.rotation.y=.118*side
    spine.bone.rotation.set(.311-.196*push,.092*side,-.096*side)
    chest.bone.rotation.set(.138-.074*push,-.052*side,.041*side)
    head.bone.rotation.set(-.173-.118*lift+bearing,.749*lift-.091*side,.063*push)
    plant(0,-.185,.093,-.126,0,-.259,1)
    plant(1,.182,.093,.184,0,.067,1)
    hands(1,palm.set(.207+length*side,height+length*push,.425),axis)
    hands(0,palm.set(-.246,.593+.031*push,.109))
  }
}
