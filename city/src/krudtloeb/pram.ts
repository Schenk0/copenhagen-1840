import * as T from 'three'
import {dressed} from '../costume'
import {Batch,frame,type P} from '../geometry'
import {reaching} from '../handwork'
import {rectangle} from '../holmen/yard/plan'
import {legend,sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {footingPose,survey} from '../posture'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {deck,half,punt,rope,span} from './passage'

const red=0x8d3e2d,stone=0xb9a97b,black=0x352c27,oak=0x69442d,flax=0xb99c67
const cable=2.052,lift=deck+1.166
const axis=frame([0,0],1,0)

export function landings({body,trim}:YardWork){
  const b=body.wood,p=rope.pos
  for(const s of sides){
    const u=s<0?0:span
    for(const n of [-2.84,cable]){
      const x=u+s*1.391
      b.post(black,rope.point(x,n),-.062,1.713,.196,.146,10)
      body.iron.post(black,rope.point(x,n),1.481,1.544,.174,.171,10)
      b.post(stone,rope.point(x,n),1.712,1.814,.173,.013,10)
      for(let j=0;j<4;j++)ring(trim.wood,flax,rope,x,lift-.062+j*.056,n,.171,.029,Math.PI/2,12)
      prop(rectangle(rope,x-.188,x+.188,n-.188,n+.188))
    }
    const sign=at(rope,u+s*1.458,-2.469,s*Math.PI/2)
    b.box(oak,sign,0,1.224,0,.151,2.543,.151)
    legend(body,sign,0,2.183,.143,2.383,.513,[s<0?'ARSENALET':'FREDERIKSHOLM'])
    b.box(red,sign,0,2.183,-.024,2.453,.581,.146)
    prop(rectangle(sign,-.117,.117,-.114,.114))
    for(let i=0;i<5;i++){
      const x=u+s*(i*.221-.046)
      b.box(i%2?oak:0x815e3b,rope,x,.012,-.166,.212,.109,3.126)
    }
    for(const n of [-1.537,1.207])b.box(black,rope,u+s*.373,.051,n,1.123,.067,.117)
    beam(b,oak,p(u-s*.066,-1.681,1.284),p(u-s*.066,-.141,1.284),.196,.178)
  }
  rod(b,flax,p(-1.39,lift,cable),p(span+1.39,lift,cable),.037,7)
}

function hull(group:T.Group){
  const b=new Batch(),p=axis.pos
  const side=(u:number,h:number,n:number)=>p(u,h,n*(2.326-.021*u*u-.028*u**4/16))
  for(let i=0;i<14;i++){
    const a=half*(i/7-1),d=a+half/7
    for(const s of sides){
      for(const [h,y,c] of [[-1.812,-.703,black],[-.703,-.297,red],[-.297,-.165,stone],[-.165,deck,black]])
        b.quad(c,side(a,h,s),side(d,h,s),side(d,y,s),side(a,y,s))
      const A=side(a,deck,s),D=side(d,deck,s)
      beam(b,oak,A,D,.179,.161)
    }
    b.quad(0x714e36,side(a,deck-.038,-1),side(d,deck-.038,-1),side(d,deck-.038,1),side(a,deck-.038,1))
  }
  for(const s of sides){
    const x=half*s
    b.quad(black,side(x,-1.777,-1),side(x,-1.777,1),side(x,deck,1),side(x,deck,-1))
    b.box(black,axis,x,deck-.144,0,.206,.271,2.946)
    for(const u of [-2.653,0,2.653]){
      b.box(oak,axis,u,.633,s*1.947,.123,1.063,.161)
      b.box(stone,axis,u,1.164,s*1.947,.149,.063,.193)
    }
    for(const h of [.402,.863])b.box(red,axis,0,h,s*1.944,5.433,.103,.076)
    for(const u of [-3.759,3.759])b.box(black,axis,u,.269,s*1.406,.196,.338,.233)
  }
  for(let j=0;j<31;j++){
    const x=(j-15)*.277
    b.box(j%3?0x987653:0x856545,axis,x,deck-.023,0,.268,.046,4.478-.042*x*x-.0035*x**4)
  }
  for(const u of [-2.398,2.398]){
    b.box(black,axis,u,.853,cable,.156,1.446,.174)
    ring(b,black,axis,u,lift,cable,.116,.044,0,10)
  }
  for(const x of [-1.891,1.771]){
    // Grained baulks, dunnage, smaller lengths and two narrow lashings.
    for(const s of sides)b.box(black,axis,x+s*.963,deck+.069,-1.529,.161,.132,.934)
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      b.box(j%2?0xa4764c:0x835b36,axis,x+.061*Math.cos(i*j),deck+.216+.171*j,-1.829+i*.202,2.702-j*.106,.16,.193)
    }
    for(const s of sides){
      const u=x+s*.878
      rod(b,flax,p(u,deck+.716,-1.886),p(u,deck+.716,-1.115),.029)
      for(const n of [-1.886,-1.115])rod(b,flax,p(u,deck+.716,n),p(u,deck+.077,n),.029)
    }
  }
  const planks=timber.clone()
  planks.onBeforeCompile=timber.onBeforeCompile
  planks.userData.actor=true
  b.mesh(group,planks)!.layers.enable(1)
}

// The hauling line is fixed in world space. While a hand holds it,
// move that palm back through the same distance the punt advances.
// On the recovery lift the hand clear of the line before reaching ahead.
function puller(group:T.Group){
  const {actor,detail,pose}=dressed(3,3)
  const {spine,chest,pelvis,head,sides}=pose
  const grasp=reaching(pose),plant=footingPose(pose)
  const hand=new T.Vector3(),across=new T.Vector3(1,0,0)
  actor.position.set(0,deck,-1.565)
  actor.rotation.y=Math.PI
  group.add(actor)
  return (time:number,range:number)=>{
    detail(range)
    const cycle=punt.distance/.837,t=Math.sin(cycle*Math.PI*4)
    pelvis.bone.position.y=.861+.013*t
    spine.bone.rotation.set(.144+.04*t,.101*t,0)
    chest.bone.rotation.set(.093,Math.cos(cycle*6.283)*.281,.033)
    head.bone.rotation.set(.031,survey(time)*.486-punt.way*.59,.022)
    for(const [i,{s}] of sides.entries()){
      const phase=(cycle+.5*i)%1
      const lift=Math.max(0,Math.sin((phase-.55)*Math.PI/.45))
      const grip=phase<.55?phase-.275:.275*Math.cos((phase-.55)*Math.PI/.45)
      hand.set(.29*s+.837*grip,1.166+.119*lift,.487-.102*lift)
      grasp(i,hand,across)
      plant(i,s*.205,.093,.132*s,.008,.182*s,1)
    }
  }
}

export function cargoPunt(parent:T.Group){
  const boat=new T.Group()
  boat.name='Trækprammen'
  boat.userData.moving=true
  boat.rotation.y=-Math.atan2(rope.dz,rope.dx)
  hull(boat)
  const haul=puller(boat)
  parent.add(boat)
  return (time:number,dt:number,p:P)=>{
    const q=punt.advance(dt,p)
    const x=rope.x+rope.dx*punt.distance,z=rope.z+rope.dz*punt.distance
    const range=Math.hypot(x-q[0],z-q[1])
    boat.visible=range<242
    if(boat.visible){
      boat.position.set(x,0,z)
      haul(time,range)
    }
    return q
  }
}
