import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {archTop,fold,mould,outline,pointed,sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,cutArch,gilt,iron,pier} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {ashlar,drab,oil,shadow,verdigris} from './lights'
import {axis,belfry,side,tau,top,tower} from './site'

const centre=(tower[2]+tower[3])*.5
const half=(tower[1]-tower[0])*.5
const plate=0x303934,bronze=0x886738
const around=(r:number)=>[
  side(belfry,centre+r,1,0),side(belfry+r,centre,0,-1),
  side(belfry,centre-r,-1,0),side(belfry-r,centre,0,1),
]

export function dial(w:Chapel,f:Frame,x:number,h:number,n:number,r:number){
  const {body,trim}=w
  const p=(a:number,s:number,d:number)=>f.pos(x-r*s*Math.sin(a),h+r*s*Math.cos(a),n+r*d)
  for(let i=0;i<36;i++)body.iron.tri(plate,f.pos(x,h,n),p(i*tau/36,1,0),p((i+1)*tau/36,1,0))
  outline(body.iron,brass,f,x,h,n+.021,r,r,.058*r,28)
  outline(trim.iron,gilt,f,x,h,n+.029,r*.661,r*.661,r*.021,28)
  const numbers=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  for(let i=0;i<12;i++){
    const a=i*tau/12
    rod(trim.iron,gilt,p(a,.933,.039),p(a,.973,.039),.021*r)
    lettering(trim.iron,gilt,f,x-.806*r*Math.sin(a),h+r*(.806*Math.cos(a)-.074),n+.032*r,numbers[i],r*.159,r*.331)
  }
  const time=8.75*tau/12
  rod(body.iron,gilt,p(time,-.264,.126),p(time,.739,.126),r*.043)
  for(const s of sides)body.iron.tri(gilt,p(time,.901,.126),p(time+s*.137,.611,.126),p(time,.478,.126))
  sphere(body.iron,brass,f,x,h,n+.143*r,.131*r,9)
}

function recess(w:Chapel,f:Frame,x:number,y:number,r:number,rise:number,c:number,n=.012){
  const b=w.body.get('render')
  const h=y+1.528
  const arc=pointed(f,x,h,r,rise)
  b.box(c,f,x,y+.764,n,2*r,1.533,.033)
  for(let j=0;j<12;j++)b.tri(c,f.pos(x,h,n+.015),arc(j/6-1,0,n+.016),arc((j+1)/6-1,0,n+.016))
  const profile:P[]=[[0,n],[.047,n+.121],[.134,n+.124],[.167,n-.014]]
  mould(w.body.stone,drab,arc,profile,12)
  for(const s of sides)fold(w.body.stone,drab,f,x+s*r,y,h,profile.map(([u,z])=>[s*u,z]))
  w.body.stone.box(ashlar,f,x,y-.016,n+.041,2*r+.251,.111,.234)
}

function lower(w:Chapel,f:Frame,i:number){
  for(const y of [14.824,25.223]){
    course(w.body.stone,ashlar,f,-half-.064,half+.064,y,[[-.072,0],[-.045,.139],[.055,.111],[.122,-.048]])
    for(const x of [-2.006,-.579,.579,2.006]){
      w.trim.iron.box(iron,f,x,y-.689,.052,.054,1.168,.109)
      w.trim.iron.box(iron,f,x,y-.689,.089,.224,.114,.139)
    }
  }
  if(i===2)return
  for(const y of [7.616,11.31,15.954,19.666]){
    if(y<15&&i!==0)continue
    recess(w,f,0,y,.789,1.016,shadow)
    for(const s of sides){
      recess(w,f,s*.333,y+.082,.224,.266,plate,.042)
      if(y>15.5)recess(w,f,s*2.013,y,.582,.841,shadow)
    }
  }
  if(i===0){
    w.body.wood.box(plate,f,0,1.367,.027,1.777,2.304,.113)
    for(const s of [-1,0,1])w.trim.wood.box(0x6a543b,f,s*.467,1.372,.123,.064,2.34,.139)
    for(let i=0;i<6;i++)w.trim.wood.box(0x6a543b,f,0,.259+i*.451,.121,1.802,.053,.141)
  }
}

function bells(w:Chapel,f:Frame){
  const {body,trim}=w
  const b=body.get('render')
  const low=25.661,upper=29.401,thickness=.771
  const main=pointed(f,0,upper,1.772,2.964)
  for(const s of sides){
    const x=s*.834
    const a=Math.min(half*s,s*1.771),d=Math.max(half*s,s*1.771)
    pier(b,oil,f,a,d,25.133,top,-thickness*.5,thickness)
    cutArch(b,shadow,f,x,low,.644,28.145,upper,0,-thickness)
    for(const u of [s*.091,s*1.592])b.box(shadow,f,u,(low+upper)*.5,-thickness*.5,.249,upper-low,thickness)
    const shape=pointed(f,x,28.145,.668,.668)
    mould(trim.stone,ashlar,shape,[[0,-.076],[0,.081],[.087,.079],[.137,-.074]])
    for(const q of sides)trim.stone.box(ashlar,f,x+q*.711,26.898,.061,.092,2.484,.167)
    for(let i=0;i<7;i++){
      const y=25.932+i*.358
      body.wood.box(0x392c23,f,x,y,-.487,1.357,.247,.146)
      trim.wood.box(0x4b3b31,f,x,y+.117,-.407,1.346,.074,.214)
    }
  }
  b.box(shadow,f,0,25.367,-.354,3.54,.609,.709)
  archTop(b,oil,main,0,top,18)
  archTop(b,shadow,main,-thickness,top,18)
  const rim:P[]=[[-.049,-.341],[0,.028],[.049,.139],[.149,.141],[.181,-.041]]
  mould(body.stone,drab,main,rim,18)
  for(const s of sides)fold(body.stone,drab,f,s*1.772,low,upper,rim.map(([u,z])=>[s*u,z]))
  for(let i=0;i<18;i++)b.tri(shadow,f.pos(0,upper,-.289),main(i/9-1,0,-.289),main((i+1)/9-1,0,-.289))
  dial(w,f,0,30.493,-.192,.735)
  course(body.stone,ashlar,f,-half-.219,half+.219,top,[
    [-.541,-.093],[-.449,.168],[-.293,.265],[-.217,.387],[-.058,.429],[.023,.537],[.063,-.193]
  ])
}

function railing(w:Chapel,f:Frame){
  const b=w.body.iron,t=w.trim.iron
  for(const y of [37.609,37.758,38.379,38.592])b.box(plate,f,0,y,.043,4.261,.057,.091)
  for(const x of [-2.041,-1.007,0,1.007,2.041]){
    b.box(plate,f,x,38.098,.041,.067,1.01,.087)
    sphere(t,bronze,f,x,38.674,.037,.052)
  }
  for(const s of sides){
    const x=s*1.527
    for(const q of sides){
      outline(t,iron,f,x+q*.182,38.123,.059,.19,.276,.028,13)
      tongue(t,plate,f,s*.471,38.017,.041,[[.349*q,.367],[.043*q,.174],[.167*q,-.103],[.351*q,-.058],[.35*q,.122]],.031)
    }
  }
  lettering(t,bronze,f,0,37.948,.107,'C VI',.362,1.536)
}

function helm(w:Chapel,profile:P[],bands:number){
  const b=w.body.get('sheet')
  for(const f of around(0)){
    const pos=(k:number,t:number)=>{
      const [y,d]=profile[k]
      return f.pos((2*t/bands-1)*d,y,d)
    }
    for(let i=1;i<profile.length;i++)for(let j=0;j<bands;j++){
      const c=[0x47685e,0x557268,0x61776a,0x5c776a][(j+Math.floor(i*.271))%4]
      b.quad(c,pos(i-1,j),pos(i,j),pos(i,j+1),pos(i-1,j+1),.752,.443)
      rod(w.trim.iron,0x39594a,pos(i-1,j),pos(i,j),.037,5)
    }
  }
}

export function steeple(w:Chapel){
  const {body,trim}=w
  const p=axis.point(belfry,centre)
  body.get('render').box(oil,axis,belfry,12.631,centre,2*half,25.323,2*half)
  body.iron.box(0x302a22,axis,belfry,30.667,centre,5.917,7.018,5.917)
  for(const [i,f] of around(half).entries()){
    lower(w,f,i)
    bells(w,f)
  }
  helm(w,[[34.121,3.873],[34.327,3.63],[34.649,3.421],[35.119,3.276],[35.864,3.111],
    [36.433,2.909],[36.984,2.595],[37.318,2.264],[37.491,1.894]],9)
  body.get('sheet').box(verdigris,axis,belfry,37.513,centre,4.295,.217,4.295)
  for(const f of around(2.07))railing(w,f)
  for(const f of around(1.086)){
    cutArch(body.get('sheet'),verdigris,f,0,37.589,.656,39.756,41.081,.031,-.331)
    for(const s of sides){
      body.get('sheet').box(verdigris,f,s*.871,39.333,-.177,.431,3.492,.421)
      trim.iron.box(0x3c5649,f,s*1.015,39.343,.021,.108,3.481,.097)
      trim.iron.box(0x617e6d,f,s*.862,40.873,.056,.523,.178,.253)
    }
    course(body.get('sheet'),verdigris,f,-1.359,1.359,41.059,[[-.132,-.092],[-.078,.154],[.037,.216],[.176,.283],[.198,-.227]])
  }
  helm(w,[[41.274,1.386],[41.483,1.267],[41.904,1.141],[42.41,.989],[42.684,.772],[42.907,.381],[43.204,.127]],5)
  turnings(body.iron,bronze,axis,belfry,centre,[[43.139,.218],[43.302,.184],[44.091,.082],[44.912,.043],[47.761,.047]],10)
  sphere(body.iron,gilt,axis,belfry,45.327,centre,.224,11)
  body.iron.post(gilt,p,46.006,47.621,.058,.054,8)
  body.iron.box(gilt,axis,belfry,47.053,centre,.937,.079,.077)
  body.iron.box(cream,axis,belfry,46.41,centre,.528,.059,.051)
}
