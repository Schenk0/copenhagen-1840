import * as T from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {box} from '../gammelholm/layout'
import {Batch,dist,frame,random,type P,type V} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {sides} from '../mason'
import {paint} from '../materials'
import {rod} from '../moulding'
import {footingPose} from '../posture'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {angle,iron,linen,oak,pine,red,tar} from '../udenfor/rural'
import {under} from '../wain'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {half,landing,net as f} from './site'

const {sin,cos,PI}=Math
const ahead=11.382,left=-1.372,mast=3.739,arm=8.648,tail=3.451
const radius=2.673,cord=4.477,deck=.109
const axis=frame([0,0],1,0)

export function stage({body,trim}:YardWork){
  const b=body.wood,p=f.pos,r=random(184003)
  const span=landing+.72
  const gap=(span+.717)/61
  for(let j=0;j<61;j++){
    const n=(j+.5)*gap-.717
    b.box(j%5===1?oak:j%3===0?0x846349:0xa27d56,f,0,deck-.066,n,
      half*2+.154,.132,gap-.008-.007*r())
  }
  for(const s of sides){
    const u=s*half
    for(const i of [1,.386])b.box(tar,f,i*u,-.141,span/2,.182,.264,span+.334)
    for(let i=0;i<7;i++){
      const n=i*span/6
      b.post(tar,f.point(u,n),-2.659,1.046+.194*r(),.166,.104,7)
      b.box(oak,f,0,-.331,n,half*2+.437,.223,.201)
      trim.iron.post(iron,f.point(u,n),.91,1.014,.133,.132,7)
      if(i===6)continue
      const end=(i+1)*span/6
      b.box(oak,f,u,.962,(n+end)/2,.089,.092,end-n)
      for(let j=0;j<5;j++){
        const q=(v:number)=>p(u,.526-.11*sin(v*PI),n+(end-n)*v)
        rod(trim.wood,pine,q(j/5),q((j+1)/5),.023)
      }
    }
    const x=left+s*.294
    b.post(oak,f.point(x,ahead),-1.942,mast+.319,.139,.118,8)
    for(const t of sides)beam(b,tar,p(x,.124,ahead+t*1.387),p(x,2.911,ahead),.123,.164)
    trim.iron.post(iron,f.point(x,ahead),mast+.141,mast+.266,.14)
    b.box(tar,f,x,.217,ahead,.269,.183,2.916)
  }
  for(const h of [.426,1.018])b.box(oak,f,0,h,span,2*half,.097,.097)
  rod(body.iron,iron,p(left-.559,mast,ahead),p(left+.559,mast,ahead),.072,9)
  prop(box(f,left,ahead,.813,2.97))
  prop(box(f,left,ahead-tail,.477,.436))
  for(let i=0;i<4;i++){
    const stick=1.859-.143*i
    rod(b,i%2?pine:oak,p(stick,.171,2.716+i*.148),p(1.621,1.441,5.384+.411*i),.029)
  }
  prop(box(f,1.683,3.911,.46,2.603))
  onDuty(f.point(1.387,11.316),f.point(-.345,16.712),4,'watch')
  onDuty(f.point(1.442,10.177),f.point(1.387,11.316),7,'talk')
}

// The arm pivots at the timber fork. The submerged bag hangs from the
// moving end, so the four bent spars stay upright as the lever rises.
function tackle(group:T.Group){
  const spar=new Batch(),p=axis.pos
  rod(spar,oak,p(0,0,-tail),p(0,0,arm),.105,9)
  for(const s of sides){
    rod(spar,pine,p(0,0,-2.81),p(s*.131,.441,.125),.042)
    rod(spar,tar,p(s*.131,.441,.125),p(0,0,arm-.215),.026)
    spar.box(tar,axis,s*.142,.089,-tail+.357,.183,.327,.83)
    for(const n of [-tail+.086,-tail+.567])spar.box(iron,axis,0,.079,n,.497,.381,.066)
  }
  for(const n of [-tail,-1.13,0,3.846,6.771,arm-.117])
    spar.box(n===arm-.117?red:tar,axis,0,0,n,.223,.224,.153)
  rod(spar,tar,p(0,-.083,0),p(0,.554,0),.061)
  const lever=spar.mesh(group,timber)!
  lever.position.set(left,mast,-ahead)
  const ribs=new Batch(),cloth=new Batch()
  const knot=(x:number,z:number):V=>{
    const sag=(2-x*x-z*z)*.511
    return [radius*x,-cord-sag,radius*z]
  }
  for(const s of sides)for(const t of sides){
    const v=(u:number):V=>[s*radius*u,-1.812-(cord-1.812)*u**2,t*radius*u]
    for(let j=0;j<10;j++)rod(ribs,j%4?pine:tar,v(j/10),v((j+1)/10),.047-.002*j,5)
    rod(ribs,oak,[0,-.321,0],v(.518),.017,5)
  }
  rod(ribs,tar,[0,0,0],[0,-1.834,0],.033)
  ring(ribs,iron,axis,0,-.194,0,.164,.021)
  ring(ribs,iron,axis,0,-1.833,0,.132,.029,1.571)
  const slices=16
  for(let i=0;i<slices;i++){
    const a=2*i/slices-1,b=a+2/slices
    for(const s of sides){
      rod(ribs,oak,knot(a,s),knot(b,s),.022,4)
      rod(ribs,tar,knot(s,a),knot(s,b),.022,4)
    }
    for(let j=0;j<slices;j++){
      const c=2*j/slices-1,d=c+2/slices
      cloth.quad(0x806044,knot(a,c),knot(a,d),knot(b,d),knot(b,c))
    }
  }
  const mesh=paint(64,64,c=>{
    c.strokeStyle='#f3e7d2'
    c.lineWidth=2.8
    for(const s of sides)for(let i=-1;i<4;i++){
      c.beginPath()
      c.moveTo(i*32,0)
      c.lineTo(i*32+64*s,64)
      c.stroke()
    }
  })
  const sling=new T.Group()
  group.add(sling)
  const netting=cloth.mesh(sling,new T.MeshStandardMaterial({map:mesh,side:T.DoubleSide,
    vertexColors:true,alphaTest:.32,roughness:.921}))!
  const sticks=ribs.mesh(sling,timber)!
  const hauling=new Batch()
  rod(hauling,linen,[0,0,0],[0,1,0],.027)
  const line=hauling.mesh(group,timber)!
  line.position.set(left,deck,-ahead)
  for(const m of [lever,sticks,line,netting])m.layers.enable(1)
  return {lever,sling,line}
}

// Short streams leave the lower belly as it breaks the surface. The
// strands die out individually on meeting the morning water level.
function runoff(group:T.Group){
  const r=random(8643)
  const count=146
  const lines=new T.BufferGeometry()
  const position=new T.BufferAttribute(new Float32Array(count*6),3).setUsage(T.DynamicDrawUsage)
  lines.setAttribute('position',position)
  const drops=new T.LineSegments(lines,new T.LineBasicMaterial({
    color:0xddd8ad,transparent:true,opacity:.573,depthWrite:false
  }))
  group.add(drops)
  drops.frustumCulled=false
  const seeds=Array.from({length:count},()=>{
    const x=r()*2-1,z=r()*2-1
    return {x:x*radius,z:z*radius,depth:cord+(2-x*x-z*z)*.511,phase:.829*r()}
  })
  return (time:number,range:number,p:T.Vector3)=>{
    drops.visible=range<59&&p.y-cord>waterline&&time<6.36
    if(!drops.visible)return
    let j=0
    for(const d of seeds){
      const t=(time+d.phase)%.829
      const h=p.y-d.depth-4.905*t*t
      if(h<waterline||time>4.167+d.phase*2.636)continue
      const x=p.x+d.x+t*.173,z=p.z+d.z
      position.setXYZ(j++,x,h,z)
      position.setXYZ(j++,x+.004,Math.max(waterline,h-.193*t-.027),z)
    }
    lines.setDrawRange(0,j)
    position.needsUpdate=true
  }
}

export function dipping(parent:T.Group){
  const group=new Activity('Sænkenet')
  group.position.set(f.x,0,f.z)
  group.rotation.y=-angle(f)
  parent.add(group)
  const {lever,sling,line}=tackle(group)
  const drip=runoff(group)
  const {actor,detail,pose}=dressed(3)
  const hands=reaching(pose),plant=footingPose(pose)
  const palm=new T.Vector3(),axis=new T.Vector3(0,1,0)
  actor.position.set(left+.242,deck+.022,-ahead+tail-.554)
  under(actor,0,.078,.817,1.171)
  group.add(actor)
  const centre=f.point(0,ahead)
  const ease=T.MathUtils.smoothstep
  let previous=-1
  return (time:number,p:P)=>{
    const range=dist(p,centre)
    group.visible=range<215
    if(!group.visible||range>66&&time-previous<.103)return
    previous=time
    const t=(time+2.617)%13.581
    const rise=ease(t,.417,3.79)*(1-ease(t,6.534,10.889))
    const a=-.218+.621*rise
    lever.rotation.x=a
    sling.position.set(left,mast+arm*sin(a),-ahead-arm*cos(a))
    sling.rotation.z=.014*sin(t*4.44)*rise
    line.position.z=-ahead+tail*cos(a)
    line.scale.y=mast-tail*sin(a)-deck
    drip(t,range,sling.position)
    detail(range)
    const sway=sin(PI*time*1.873)
    pose.pelvis.bone.position.y=.904-.193*rise
    pose.spine.bone.rotation.set(.144+.287*rise,.098*sway,-.067)
    pose.chest.bone.rotation.y=.166*sway
    pose.head.bone.rotation.set(-.137-.172*rise,.361+.083*sway,0)
    for(const [i,{s}] of pose.sides.entries()){
      plant(i,s*.21,.091,s*.169,0,s*.138,1)
      hands(i,palm.set(left-actor.position.x+.027*s,1.496+.143*s+.181*sin(PI*time*1.873+s)-.491*rise,
        line.position.z-actor.position.z),axis)
    }
  }
}
