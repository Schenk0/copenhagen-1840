import * as T from 'three'
import {dressed} from '../costume'
import {Activity} from '../exercits/activity'
import {box,pile} from '../gammelholm/layout'
import {contact,iron,oak,pine,rope,store,tar} from '../gammelholm/timber'
import {Batch,dist,frame,random,type P} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {stand} from '../placement'
import {footingPose} from '../posture'
import {timber} from '../siding'
import {beam,ring} from '../timbers'
import {line,under} from '../wain'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {atTop,count,high,platform,rig,run,span,top,width} from './site'
import {drop,release,stroke} from './signals'

const {sin,cos,PI}=Math
const wheel=10.334,face=-.674,bed=1.267
const plain=frame([0,0],1,0)

export function trestle({body,trim}:YardWork){
  const f=platform,p=f.pos,b=body.wood,r=random(1818)
  const stations=[-top,-top+run/2,-span/2,-span/4,0,span/4,span/2,top-run/2,top]
  for(const s of sides){
    const n=s*width
    b.box(tar,f,0,.148,n,top*2+.171,.246,.27)
    b.box(oak,f,0,high-.269,n,span+.142,.324,.194)
    for(const t of sides){
      for(const v of [n,n*.247])beam(b,oak,p(t*top,.001,v),p(t*span/2,high-.121,v),.178,.197)
    }
    for(const [i,x] of stations.entries()){
      const y=atTop(x)
      b.box(tar,f,x,.5*y+.579,n,.187,y+1.141,.163)
      trim.iron.box(iron,f,x,y+.149,n,.204,.082,.182)
      if(!i)continue
      const u=stations[i-1],z=atTop(u)
      for(const a of [.137,1.096])beam(b,a>.7?pine:oak,p(x,y+a,n),p(u,z+a,n),.132,.131)
      rod(trim.wood,rope,p(x,y+.617,n),p(u,z+.617,n),.029)
      if(i<2||i===stations.length-1)continue
      beam(b,pine,p(x,.217,n-.032*s),p(u,z-.203,n-.032*s),.159,.146)
      beam(b,tar,p(x,y-.209,n+.081*s),p(u,.224,n+.081*s),.147,.128)
    }
    const step=run/count
    for(let i=0;i<count;i++){
      const u=s*(top-(i+.5)*step),y=high*(i+1)/count
      b.box(i%2?oak:pine,f,u,y-.047,0,step+.009,.094,width*2)
      b.box(tar,f,u+s*(step/2-.022),y-.112,0,.044,.159,width*2)
    }
  }
  for(const x of stations.slice(1,-1)){
    b.box(oak,f,x,atTop(x)-.27,0,.212,.176,width*2+.58)
    if(Math.abs(x)<=span/2)beam(b,oak,p(x,.018,-width),p(x,high-.285,width),.211,.137)
  }
  for(let i=-6;i<=6;i++)for(let j=-1;j<=1;j++){
    const c=[0xbd915d,0x966d42,0xaa8452][Math.floor(r()*3)]
    b.box(c,f,j*span/3,high-.076,i*.222,span/3-.01,.152,.219)
  }
  contact(f,0,0,2*top,2*width)
  onDuty(f.point(4.036,-.736),rig.point(1,1),2,'draw')
  onDuty(f.point(4.842,-.611),f.point(4.054,-.733),4,'talk')
}

export function pileFrame({body,trim}:YardWork){
  const f=rig,p=f.pos,b=body.wood
  for(const s of sides){
    const n=face
    b.box(oak,f,.596*s,wheel/2-.66,n,.336,wheel+2.35,.533)
    b.box(tar,f,.591*s,.094,.489,.677,.416,4.632)
    beam(b,pine,p(.584*s,9.638,n+.336),p(1.603*s,.232,2.426),.274,.231)
    for(let i=0;i<5;i++){
      const y=.777+i*2.186
      trim.iron.box(iron,f,.596*s,y,n,.37,.127,.567)
      trim.iron.box(iron,f,.381*s,y,n,.089,.129,.345)
    }
    rod(b,tar,p(.546*s,wheel+.18,n),p(8.726*s,.357,.416),.047)
    b.post(tar,f.point(8.726*s,.416),-.98,.648,.163,.156,9)
    prop(box(f,s*8.726,.416,.339,.339))
    b.box(oak,f,.524*s,wheel,1.599,.287,.271,5.861)
    beam(b,oak,p(.524*s,wheel-.11,4.257),p(.524*s,wheel-2.914,.513),.193,.218)
    beam(b,pine,p(.525*s,wheel-.013,.227),p(.576*s,wheel-2.69,n),.093,.144)
  }
  for(const c of [-.32,3.966]){
    rod(body.iron,iron,p(-.167,wheel,c),p(.167,wheel,c),.354,18)
    rod(body.iron,iron,p(-.897,wheel,c),p(.897,wheel,c),.096,8)
    for(let i=0;i<10;i++){
      const node=(t:number)=>p(0,wheel+.373*sin(t),c+.373*cos(t))
      rod(trim.wood,rope,node(PI*i/10),node(PI*(i+1)/10),.046)
    }
  }
  rod(b,rope,p(0,wheel+.371,-.32),p(0,wheel+.371,3.966),.037)
  b.box(oak,f,0,wheel+.433,face,1.773,.294,.476)
  for(const s of sides){
    b.box(tar,f,s*.831,wheel*.472,face-.398,.084,wheel-.367,.098)
    for(let j=0;j<12;j++)trim.iron.box(iron,f,s*.832,.648+.782*j,face-.374,.114,.064,.276)
  }

  b.post(0x926138,f.point(0,face),-3.7,bed,.261,.238,12)
  body.iron.post(iron,f.point(0,face),bed-.147,bed,.271,.261,12)
  for(let i=-21;i<=23;i++){
    if(i===0)continue
    const x=i*.583
    const h=.108+.039*cos(i*9)+(i>1?.447+.421*sin(i*.36):0)
    b.post(i%3?oak:tar,f.point(x,face),-3.27,h,.311,.291,9)
    trim.wood.post(pine,f.point(x,face),h-.021,h+.007,.262,.256,9)
    if(i%4===0)trim.iron.post(iron,f.point(x,face),h-.142,h-.069,.302,.301,9)
  }
  for(const s of sides)b.box(tar,f,0,-.309,face+.248*s,27.893,.281,.207)
  onDuty(f.point(3.43,2.982),f.point(.379,3.862),4,'greet')
  onDuty(f.point(-4.633,1.489),f.point(0,-.411),5,'watch')
  const put=stand(f)
  put('hawser',5.873,1.169)
  put('cask',7.443,1.386,.377)
  put('case',7.822,2.251,.112)
  put('tub',-5.721,1.631)
}

export function planks(w:YardWork){
  for(const stock of [
    pile(rig,-21.219,1.872,11.419,2.106,1.71,true),
    pile(rig,23.582,1.967,12.933,2.433,1.311,true),
    pile(rig,24.063,4.689,13.269,1.755,1.69),
    pile(rig,13.422,23.494,8.046,2.239,1.59)
  ]){
    store(w,stock)
    prop(stock.bounds)
  }
  onDuty(rig.point(-19.847,3.676),rig.point(-20.648,2.134),1,'tend')
  onDuty(rig.point(23.619,6.461),rig.point(23.421,4.845),3,'watch')
}

// One main rope goes over two sheaves and splits into the men's lines.
// Three successive reaches lift the weight. The fall takes 0.692 seconds
// under gravity. The same clock supplies the impact sound.
export function hammer(parent:T.Group){
  const root=new Activity('Rambukken'),b=new Batch()
  root.rotation.y=-Math.atan2(rig.dz,rig.dx)
  root.position.set(rig.x,0,rig.z)
  parent.add(root)
  b.box(tar,plain,0,.522,0,.838,1.027,.612)
  for(const y of [.073,.227,.793,.982])b.box(iron,plain,0,y,0,.878,.108,.697)
  ring(b,iron,plain,0,1.108,0,.135,.041)
  const weight=b.mesh(root,timber)!
  weight.layers.enable(1)
  weight.position.z=-face
  const vertical=(z:number)=>{
    const cable=new Batch()
    cable.post(rope,[0,0],-1,0,.043,.043,7)
    const dropLine=cable.mesh(root,timber)!
    dropLine.position.set(0,wheel,z)
    dropLine.layers.enable(1)
    return dropLine
  }
  const head=vertical(-face),tail=vertical(-4.339)
  const crew=[4,3,1,4,3,4].map((id,j)=>{
    const x=(j-2.5)*.753,n=4.859-.136*Math.abs(x)+(j%2)*.404
    const {actor,detail,pose}=dressed(id,j%3)
    actor.position.set(x,.034,-n)
    root.add(actor)
    under(actor,0,-.023,.832,1.182)
    const grasp=reaching(pose),plant=footingPose(pose)
    const hand=new T.Vector3(),axis=new T.Vector3(0,1,0)
    const cord=line(root,3,.021)
    const {head,spine,chest,pelvis}=pose
    return (t:number,y:number,d:number)=>{
      detail(d)
      const beat=3*t/release,phase=beat%1
      const pull=T.MathUtils.smoothstep(phase,.051+.032*sin(j*5),.746+.034*sin(j*6.811))
      const regrip=beat<2?T.MathUtils.smoothstep(phase,.781,.997):0
      const lift=t>=release?T.MathUtils.smoothstep(t,release,release+drop):1-pull+regrip
      const reach=.894+.773*lift,lean=1-lift,swivel=.063*sin(t*3.411+j)
      pelvis.bone.position.y=.883-.121*lean
      spine.bone.rotation.set(.164+.315*lean,swivel,-.048*x)
      chest.bone.rotation.set(.059+.118*lean,.031*x,swivel)
      head.bone.rotation.set(.044+.211*lean-.247*lift,.046*x+.055*cos(t+j),0)
      for(const [i,{s}] of pose.sides.entries()){
        plant(i,s*.198,.091,s*.169,0,s*.138,1)
        grasp(i,hand.set(.024*s,reach+.075*s,.396),axis)
      }
      cord.points[0].set(0,y,-4.339)
      cord.points[1].set(x,reach+.032,-n+.396)
      cord.points[2].set(x+.114*sin(t*8+j),.187,-n+.498)
      cord.update(.012)
    }
  })
  let last=-1
  const centre=rig.point(0,2)
  return (time:number,p:P)=>{
    const d=dist(centre,p)
    root.visible=d<157
    if(!root.visible||d>52&&time-last<.091)return
    last=time
    const t=time%stroke
    const lift=.5*9.81*drop*drop
    const rise=Math.floor(3*t/release)+T.MathUtils.smoothstep(3*t/release%1,.051,.746)
    const y=lift*(t<release?rise/3:Math.max(0,1-((t-release)/drop)**2))
    weight.position.y=bed+y
    head.scale.y=wheel-bed-y-1.193
    tail.scale.y=wheel-6.331+y
    for(const pull of crew)pull(t,6.331-y,d)
  }
}
