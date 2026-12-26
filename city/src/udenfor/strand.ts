import * as T from 'three'
import {barrow} from '../carts'
import {Batch,dist,frame,random,type Frame,type P,type V} from '../geometry'
import {marketCart} from '../farm'
import {box} from '../gammelholm/layout'
import {contact} from '../gammelholm/timber'
import {onDuty} from '../holmen/yard/exterior'
import {waterline} from '../landing'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {timber} from '../siding'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {aisle,angle,green,iron,linen,oak,pine,red,straw,tar} from './rural'
import {beach,eels,reed,shelter,shore} from './site'

const {sin,cos,PI}=Math

// Willow ribs flare into a basket. The smaller return cone faces inward.
function trap(w:YardWork,f:Frame,x:number,h:number,n:number){
  const pt=(i:number,l:number,r:number)=>f.pos(x+l,h+r*sin(i*PI/6),n+r*cos(i*PI/6))
  for(let i=0;i<12;i++){
    rod(w.trim.wood,pine,pt(i,-.672,.096),pt(i,.644,.281),.016,4)
    rod(w.trim.wood,oak,pt(i,.238,.052),pt(i,.644,.281),.013,4)
    for(let j=0;j<7;j++){
      const l=-.672+j*.219,r=.097+.031*j
      rod(w.trim.wood,j%3?oak:tar,pt(i,l,r),pt(i+1,l,r),.014,4)
    }
  }
}

function dryingNet(w:YardWork,f:Frame,length:number){
  const p=f.pos
  const mesh=w.trim.wood,frame=w.body.wood
  const node=(u:number,v:number)=>{
    const x=(u-.5)*length,dip=sin(u*PI)
    return p(x,2.663-.627*dip-v*(1.576+.143*cos(u*34)),.069*sin(u*31)*v+.126*sin(v*PI))
  }
  for(const s of sides){
    const x=s*length/2
    frame.post(tar,f.point(x,0),-.117,2.976,.095,.063)
    beam(frame,oak,p(x,.017,-.775),p(x,1.987,.002),.097,.125)
    prop(box(f,x,-.32,.217,.913))
  }
  prop(box(f,0,0,length,.158))
  for(let i=0;i<24;i++){
    const a=i/24,b=a+1/24
    rod(frame,tar,node(a,0),node(b,0),.023)
    rod(mesh,oak,node(a,1),node(b,1),.012)
    const [x,y,z]=node(a,0)
    if(i%2===0)mesh.post(pine,[x,z],y-.061,y+.061,.067,.053)
    for(let j=0;j<6;j++){
      const v=j/6,t=(j+1)/6
      rod(mesh,0x806848,node(a,v),node(b,t),.006,3)
      rod(mesh,0x806848,node(b,v),node(a,t),.006,3)
    }
  }
}

function landing(w:YardWork,f:Frame,length:number){
  const put=stand(f),p=f.pos
  for(const s of sides){
    const x=s*2.85
    for(const n of [length-2.37,length+.536,length+2.821]){
      const high=n>length?.546:1.289
      w.body.wood.post(tar,f.point(x,n),-2.98,high,.126,.099)
      w.trim.iron.post(iron,f.point(x,n),high-.136,high-.054,.123,.119)
      if(n<length)prop(box(f,x,n,.236,.241))
    }
    rod(w.trim.wood,0x927951,p(x,1.033,length-2.37),p(3.811*s,-.745,length+3.663),.017)
  }
  put('hawser',-2.513,length-3.626,.019)
  put('cask',3.971,length-3.132,.63)
  onDuty(f.point(3.746,length-4.107),f.point(2.214,length-2.126),4,'watch')
}

export function skiff(k:number){
  const boat=new T.Group()
  const b=new Batch(),p=frame([0,0],1,0)
  const colour=k===0?red:k===1?green:0x9b713a
  const span=3.993
  const sheer=(i:number)=>.351+.251*(i/9)**2
  const width=(i:number)=>1.078-.952*(i/9)**2
  const hull=(i:number,h:number,r:number,s:number)=>p.pos(i*span/9,sheer(i)+h,width(i)*r*s)
  for(let i=-9;i<9;i++){
    const a=(h:number,r:number,s:number)=>hull(i,h,r,s)
    const d=(h:number,r:number,s:number)=>hull(i+1,h,r,s)
    b.quad(oak,a(-.391,.76,-1),d(-.391,.76,-1),d(-.391,.76,1),a(-.391,.76,1))
    for(const s of sides){
      for(const [h,y,c] of [[-.642,-.264,tar],[-.264,-.141,colour],[-.141,-.072,linen],[-.072,0,tar]]){
        const r=1+h*.529,t=1+y*.529
        b.quad(c,a(h,r,s),a(y,t,s),d(y,t,s),d(h,r,s))
      }
      beam(b,tar,a(0,1,s),d(0,1,s),.093,.072)
      if(i%2===0)beam(b,oak,a(-.423,.692,s),a(-.018,.933,s),.062,.087)
    }
    if(i%5===0)b.box(pine,p,i*span/9,sheer(i)-.087,0,.369,.084,width(i)*1.919)
  }
  for(const s of sides)b.box(tar,p,s*span,.346,0,.124,.766,.286)
  if(k===1){
    const cloth=new MarketCloth()
    rod(b,tar,[-.93,0,0],[-.84,5.818,0],.066,7)
    rod(b,pine,[-1.954,4.031,0],[1.839,5.652,0],.055)
    rod(b,oak,[-3.883,.543,0],[-.84,5.761,0],.018)
    rod(b,oak,[-.84,5.763,0],[3.781,.643,0],.018)
    cloth.patch(18,19,3.713,{field:0xbb7553,trim:0x89422a,braid:0},(u,v)=>{
      const x=-1.928+3.733*u+.353*v
      const wind=sin(PI*u)*sin(PI*v)
      return {p:[x,4.038+1.619*u-v*(3.073+1.464*u),-.461*wind-.068],
        grain:[u*3.746,v*3.911],hem:(1-v)*3.776,slack:wind*.629}
    })
    cloth.mesh(boat)
  }else for(const s of sides){
    rod(b,pine,[-2.701,.368,.244*s],[1.566,.268,.583*s],.037)
    beam(b,oak,[1.559,.268,.583*s],[2.358,.296,.566*s],.116,.055)
  }
  b.mesh(boat,timber)
  return boat
}

export function moorings(parent:T.Group){
  const boats=[at(beach,0,20.437),at(shore,.187,15.279),at(eels,-5.414,10.437,.211)]
    .map((f,i)=>{
      const boat=skiff(i)
      boat.name='Fortøjet jolle'
      boat.userData.moving=true
      parent.add(boat)
      const centre=f.point(0,0)
      boat.position.set(f.x,waterline,f.z)
      return {boat,centre,yaw:-angle(f),i}
    })
  return (time:number,p:P)=>{
    for(const {boat,centre,yaw,i} of boats){
      boat.visible=dist(p,centre)<241
      if(!boat.visible)continue
      const t=time+i*12.934
      boat.position.y=waterline+.033*sin(t*1.173)+.012*cos(2*t)
      boat.rotation.set(.041*sin(t*1.245),yaw+.017*sin(t*.366),.014*sin(t*1.617),'YXZ')
    }
  }
}

export function fisher(w:YardWork){
  const f=beach,place=stand(f),put=dress(f)
  aisle(w,shelter,'fish')
  landing(w,f,17.146)
  dryingNet(w,at(f,-8.137,4.667,-.436),7.642)
  for(const s of sides){
    const x=s*4.461
    place('cask',x,-.291)
    place('tub',x-.152*s,.554)
    place('case',x+.149*s,-2.015)
    put('case',x+.146*s,.421,-2.013,-.118)
    place('barrelBasket',x-.007*s,-3.583,.267)
    trap(w,f,x-.259*s,.961,-2.126)
  }
  onDuty(f.point(-3.311,-.22),f.point(-4.171,.166),1,'stoop')
  onDuty(f.point(3.011,-2.311),f.point(3.483,-.862),7,'talk')
  onDuty(f.point(3.31,-.963),f.point(2.933,-2.264),4,'tend')
  for(let i=0;i<6;i++)rod(w.body.wood,i%2?oak:pine,
    f.pos(6.141+.151*i,.049,-4.717),f.pos(5.444+.192*i,3.182+sin(i)*.613,-1.784),.043)
  prop(box(f,6.42,-3.127,1.392,3.016))
  barrow(f.point(-9.147,-5.506),angle(f)-.161,'empty')
  place('cask',-4.631,-6.331)
  place('case',-3.639,-6.718,-.139)
  put('eel',-3.746,.352,-6.678,.221)
  onDuty(f.point(-3.113,-7.293),f.point(-3.668,-6.633),4,'stoop')
  for(const x of [6.417,7.236,8.15])place('tub',x,3.146,.372)
  onDuty(f.point(7.493,4.016),f.point(7.191,3.146),3,'tend')
}

export function weirs(w:YardWork){
  const f=eels,put=dress(f)
  const r=random(173)
  for(let i=-8;i<17;i++){
    const n=7.645+.552*i+.417*sin(i*.431),x=11.771+i*1.942
    const h=.448+.67*r()
    w.body.wood.post(oak,f.point(x,n),-2.311,h,.071,.036)
    if(i>-8)rod(w.trim.wood,tar,f.pos(x-1.942,.168,n-.736),f.pos(x,.214,n),.014)
    if(i%3)continue
    for(let j=0;j<7;j++)sphere(w.trim.wood,j%2?pine:red,f,x-j*.724,-1.11,n,.077,6,.069)
  }
  dryingNet(w,at(f,-3.662,2.851),8.248)
  const place=stand(f)
  place('tub',1.936,2.437)
  place('case',2.833,2.324)
  place('hawser',5.418,1.662)
  for(let j=0;j<5;j++)put('eel',2.91,.37+j*.013,2.231+j*.046,r()*.474)
  for(let i=0;i<3;i++)trap(w,f,7.139+i*.496,.289,1.47+.615*i)
  prop(box(f,7.545,2.107,2.343,1.783))
  onDuty(f.point(1.943,1.667),f.point(2.114,2.536),4,'stoop')
  onDuty(f.point(4.114,2.542),f.point(4.261,3.973),3,'watch')
  onDuty(f.point(-1.273,1.619),f.point(-3.693,1.778),11,'talk')
  onDuty(f.point(-2.367,1.587),f.point(-1.276,1.651),4,'tend')
}

export function bundles({body,trim}:YardWork,f:Frame,x:number,n:number,count:number){
  const r=random(1747+count),g=new Batch()
  for(let i=0;i<count;i++){
    const a=x+.522*i,v=n+.148*sin(i*9),h=1.417+r()*.743
    const at=(k:number,t:number):V=>{
      const radius=.116+.229*Math.abs(t-.633)
      return f.pos(a+radius*cos(k*.7854)+.139*t,t*h,v+radius*sin(k*.7854))
    }
    for(let j=0;j<8;j++){
      g.quad(0xfde19d,at(j,0),at(j,.566),at(j+1,.566),at(j+1,0),.291,1.418)
      g.quad(0xf6d894,at(j,.566),at(j,1),at(j+1,1),at(j+1,.566),.21,1.249)
      g.tri(0xdcbf87,at(j,1),at(j+1,1),f.pos(a+.139,h+.02,v))
      for(let k=0;k<3;k++){
        const d=j+k/3,colour=[0x987536,0xb79354,0xc9a869][k]
        const y=k===1?.944:1.02+r()*.117
        const base=at(d,.741),head=at(d,y)
        trim.get('chips').tri(colour,base,head,at(d+.267,y-.043))
        trim.get('chips').tri(colour,base,at(d+.267,y-.043),at(d+.267,.741))
      }
      for(const y of [.377,.697])rod(trim.wood,tar,at(j,y),at(j+1,y),.016,4)
      rod(trim.wood,j%2?oak:pine,at(j,.641),at(j,r()*.149+.913),.008,4)
    }
  }
  g.mesh(body.group,straw)
  prop(box(f,x+.261*(count-1),n,count*.526,.661))
  contact(f,x+.261*(count-1),n,count*.578,1.19)
}

export function rushes(w:YardWork){
  const f=reed
  for(let i=-1;i<=1;i++)bundles(w,f,-10.732,1.932+i*1.369,14)
  bundles(w,f,4.182,1.986,9)
  const wagon=at(f,4.814,-3.784,-.147)
  marketCart(wagon.point(0,0),angle(wagon),2,'wicker')
  onDuty(wagon.point(.213,1.243),wagon.point(-.212,.592),4,'tend')
  onDuty(f.point(-3.212,2.351),f.point(-4.087,2.116),3,'tend')
  onDuty(f.point(-3.171,3.304),f.point(-3.143,2.198),9,'talk')
  for(const x of [-7.181,3.861]){
    w.body.wood.post(oak,f.point(x,7.842),0,2.293,.096)
    prop(box(f,x,7.842,.194,.194))
  }
  rod(w.body.wood,tar,f.pos(-7.181,1.731,7.842),f.pos(3.861,1.714,7.842),.076)
  for(let i=-6;i<4;i++){
    const x=i+.285*sin(i*3.88)
    rod(w.body.wood,i%2?pine:oak,f.pos(x,.087,9.331),f.pos(x,2.312+.143*cos(i),7.589),.049)
  }
}

export function bank(w:YardWork){
  const f=shore
  landing(w,f,11.632)
  dryingNet(w,at(f,7.348,5.316,-.161),6.43)
  stand(f)('case',-5.032,2.81,.131)
  stand(f)('cask',-6.119,3.349)
  trap(w,f,-5.121,.598,2.811)
  onDuty(f.point(-4.573,1.973),f.point(-5.141,2.824),1,'watch')
  onDuty(f.point(-3.761,2.348),f.point(-4.463,1.973),4,'talk')
}
