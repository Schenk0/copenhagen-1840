import * as T from 'three'
import {dressed} from '../costume'
import {contact,iron,oak,pine,rope,tar} from '../gammelholm/timber'
import {Batch,frame,type Frame} from '../geometry'
import {reaching} from '../handwork'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {rod} from '../moulding'
import {footingPose} from '../posture'
import {metal,timber} from '../siding'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {bore,shear} from './site'

const axis=frame([0,0],1,0)
const {PI,sin,cos}=Math

// Animated gear casts into the live shadow map and stays out of
// the cached skylight pass, which would freeze it in one position.
function animate(...pieces:T.Mesh[]){
  for(const piece of pieces){
    piece.userData.moving=true
    piece.layers.enable(1)
  }
}

function drum(w:YardWork,parent:T.Group,f:Frame,n:number){
  const b=w.body.wood,p=f.pos,h=1.118,r=.341
  for(const s of sides){
    const u=s*1.126
    b.box(tar,f,u,.653,n,.288,1.346,.372)
    b.box(oak,f,u,.184,n,.391,.352,1.64)
    for(const t of sides)beam(b,oak,p(u,.223,n+.641*t),p(u,.961,n),.151,.213)
    w.body.iron.box(iron,f,u,h+.103,n,.347,.317,.43)
  }
  const moving=new Batch()
  const q=axis.pos
  rod(moving,tar,q(-1.603,0,0),q(1.686,0,0),.142,12)
  rod(moving,rope,q(-.785,0,0),q(.785,0,0),.228,16)
  for(const s of sides){
    const x=1.493*s
    rod(moving,iron,q(.741*s,0,0),q(.824*s,0,0),.273,12)
    rod(moving,iron,q(x,0,0),q(x,r,0),.058,7)
    rod(moving,pine,q(x,r,0),q(x+s*.751,r,0),.049,7)
    for(let i=0;i<6;i++)rod(moving,oak,q(.909*s,0,0),q(.909*s,.421*cos(PI*i/3),.421*sin(PI*i/3)),.038,6)
  }
  const winch=moving.mesh(w.body.group,timber)!
  animate(winch)
  winch.position.set(...p(0,h,n))
  const {actor,detail,pose}=dressed(1,2)
  actor.userData.moving=true
  actor.position.set(...p(-2.41,.039,n))
  actor.rotation.y=Math.atan2(f.dx,f.dz)
  parent.add(actor)
  const {pelvis,head,spine,chest}=pose
  const touch=reaching(pose),step=footingPose(pose)
  const palm=new T.Vector3(),forward=new T.Vector3(0,0,1)
  return (angle:number,distance:number)=>{
    winch.rotation.set(angle,-Math.atan2(f.dz,f.dx),0,'YXZ')
    actor.visible=distance<98
    if(!actor.visible)return
    detail(distance)
    const drop=1-cos(angle),shift=-sin(angle)
    pelvis.bone.position.y=.877-.056*drop
    spine.bone.rotation.set(.147+.193*drop,.294*shift,-.127*shift)
    chest.bone.rotation.set(.07,.084*shift,-.112*shift)
    head.bone.rotation.set(.022+.131*drop,-.23+.217*shift,.039)
    for(const [i,{s}] of pose.sides.entries()){
      palm.set(shift*r,h-.039+cos(angle)*r,.427+s*.108)
      touch(i,palm,forward)
      step(i,s*.226,.093,.092*s,0,.146*s,1)
    }
  }
}

function sheaves(w:YardWork,f:Frame,h:number,n:number){
  const p=f.pos
  for(const s of sides){
    for(let j=0;j<4;j++){
      w.body.wood.box(oak,f,s*.368,h-.569,j*.144+n-.213,.108,1.364,.164)
    }
    w.body.iron.box(iron,f,s*.391,h-1.071,n,.132,.093,.632)
  }
  for(const x of [-.173,.173]){
    rod(w.body.iron,iron,p(x-.128,h-.527,n),p(x+.128,h-.527,n),.261,14)
    const g=frame(f.point(x,n),f.dz,-f.dx)
    ring(w.trim.wood,rope,g,0,h-.527,0,.268,.035)
  }
  rod(w.body.wood,tar,p(-.598,h-.527,n),p(.598,h-.527,n),.081,9)
}

// The existing well curb is a collar for the driving rods. A capped
// casing prevents a glimpse of open water in the unsuccessful bore.
export function boring(w:YardWork,parent:T.Group){
  const f=bore,p=f.pos,b=w.body.wood,h=12.36
  const leg=(x:number,n:number,y:number)=>{
    const r=2.874-2.013*y/h
    return p(x*r,y,n*r)
  }
  for(const a of sides){
    for(const v of sides){
      beam(b,oak,leg(a,v,-.081),leg(a,v,h),.31,.372)
      w.body.stone.box(0x807467,f,a*2.871,.251,v*2.894,.757,.533,.761)
      contact(f,a*2.87,v*2.894,1.157,1.124)
    }
    for(const y of [2.786,5.694,8.678,11.548]){
      beam(b,tar,leg(-1,a,y),leg(1,a,y),.234,.262)
      beam(b,tar,leg(a,-1,y),leg(a,1,y),.234,.262)
      if(y<3)continue
      beam(b,pine,leg(a,-1,y-2.87),leg(a,1,y),.138,.151)
      beam(b,oak,leg(1,a,y-2.87),leg(-1,a,y),.133,.176)
    }
    b.box(tar,f,0,h+.016,a*.76,2.426,.338,.357)
    b.box(oak,f,a*.364,h+.223,0,.36,.319,2.241)
    rod(w.body.iron,iron,p(a*.346,h+.413,-.785),p(a*.346,h-.636,-.785),.042)
  }
  for(let i=0;i<30;i++){
    const y=2.776+i*.292
    rod(w.trim.wood,oak,leg(.233,-1,y),leg(.541,-1,y),.035)
  }
  for(const s of [.233,.541])beam(w.body.wood,pine,leg(s,-1,2.682),leg(s,-1,h),.082,.086)
  sheaves(w,f,h,0)
  const wind=drum(w,parent,f,3.698)
  b.post(tar,f.point(0,0),.926,.998,1.263,1.242,16)
  for(let j=-5;j<=5;j++){
    const width=2*Math.sqrt(1.5-(j*.212)**2)
    b.box(j%2?oak:pine,f,j*.212,1.022,0,.204,.082,width)
  }
  w.body.iron.post(iron,f.point(0,0),1.032,1.302,.269,.211,11)
  const rods=new Batch(),lines=new Batch()
  rods.post(iron,f.point(0,0),-.026,7.873,.081,.082,10)
  for(let j=0;j<4;j++)rods.post(0x634c35,f.point(0,0),.95+j*2,1.136+j*2,.128,.128,10)
  rods.box(iron,f,0,7.693,0,.644,.409,.337)
  for(const s of sides){
    rods.box(0x513527,f,.167*s,7.031,0,.118,1.116,.267)
    rod(lines,rope,p(.173*s,0,0),p(.173*s,-1,0),.034)
    rod(b,rope,p(.173*s,1.137,3.478),p(.173*s,h-.407,.242),.033)
  }
  const string=rods.mesh(w.body.group,metal)!
  const fall=lines.mesh(w.body.group,timber)!
  animate(string,fall)
  fall.position.y=h-.523
  onDuty(f.point(2.346,.841),f.point(0,0),5,'watch')
  onDuty(f.point(.621,-1.917),f.point(-.32,0),3,'tend')
  return (t:number,distance:number)=>{
    const a=t*.287%1
    const stroke=a<.78?.5-.5*cos(PI*a/.78):Math.max(0,1-((a-.78)/.212)**2)
    const dy=.686*stroke
    string.position.y=dy
    fall.scale.y=fall.position.y-7.842-dy
    wind(dy/.229,distance)
  }
}

export function lift(w:YardWork,parent:T.Group){
  const f=shear,p=f.pos,b=w.body.wood
  const h=12.862,n=-4.93
  for(const s of sides){
    const x=2.198*s
    w.body.stone.box(0x7d6956,f,x,.322,.663,.823,.688,1.814)
    contact(f,x,.876,1.346,2.444)
    b.box(tar,f,x,.685,1.459,.476,.392,3.992)
    beam(b,oak,p(x,.577,.462),p(-.171*s,h+.247,n),.351,.362)
    beam(b,tar,p(x,.698,3.024),p(.778*s,8.7,-2.974),.281,.304)
    for(let i=0;i<4;i++){
      const y=1.46+i*3.486
      w.body.iron.box(iron,f,s*(2.315-.193*y),y,1.189-.443*y,.423,.204,.474)
    }
    rod(b,rope,p(.204*s,h-.066,n),p(3.233*s,.397,4.421),.051,7)
    b.post(tar,f.point(3.233*s,4.421),-.199,1.181,.244,.191,8)
    for(let j=0;j<4;j++)ring(w.trim.wood,rope,f,3.233*s,.442+j*.076,4.421,.211,.039,PI/2)
  }
  b.box(tar,f,0,h+.074,n,1.81,.237,.504)
  sheaves(w,f,h,n)
  const wind=drum(w,parent,f,2.518)
  const load=new Batch(),lines=new Batch()
  for(let i=0;i<5;i++){
    const d=i%2?.198:-.198
    load.box(i%2?0xa57448:0x98633f,f,0,1.196+.328*Math.floor(i/2),n+d,6.949-i*.23,.307,.376)
  }
  for(const s of sides){
    const x=s*2.223
    for(const v of [-.428,.428]){
      rod(load,rope,p(x,1.046,n+v),p(.29*s,3.812,n),.034)
    }
    rod(load,rope,p(x,1.026,n-.455),p(x,1.026,n+.455),.037)
    rod(lines,rope,p(.173*s,0,n),p(.173*s,-1,n),.04)
    rod(b,rope,p(.173*s,1.124,2.309),p(.173*s,h-.31,n+.161),.033)
  }
  rod(load,tar,p(-.407,3.761,n),p(.407,3.761,n),.211,10)
  const timberLoad=load.mesh(w.body.group,timber)!
  const hanging=lines.mesh(w.body.group,timber)!
  animate(timberLoad,hanging)
  hanging.position.y=h-.521
  onDuty(f.point(.937,3.67),f.point(.785,2.621),3,'tend')
  onDuty(f.point(-3.263,1.584),f.point(-1.988,-2.366),4,'watch')
  return (t:number,distance:number)=>{
    const rise=1.634*(1+.997*sin(t*.384))
    timberLoad.position.y=rise
    hanging.scale.y=hanging.position.y-3.791-rise
    wind(rise/.226,distance)
  }
}
