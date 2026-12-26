import type {Frame,P,V} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {sphere} from '../trinity/carving'
import {hens,spinningWheel} from './domesticMotion'
import {leafy,occupy,rose} from './domesticPlants'
import {setting,type Shop} from './tradesFixtures'

export {finishDomestic,plot} from './domesticPlants'
export {updateDomestic} from './domesticMotion'

const {PI,sin,cos}=Math
const sides=[-1,1]
const pine=0x9a7046,oak=0x765030,tar=0x463626,hemp=0xae8658,reed=0xc6a067
const hazel=0x987247,cream=0xf5ebd6
const shades=[0xf1dfbd,0x9faeaf,0xe3c699,0x975e51,0x8c7953,0x84694d]
const terracotta=[0xb8684a,0x9a523a,0xc17b59,0x986047]

function clothesline({work,f,put,rnd,paint}:Shop){
  const n=-3.316,x=.313,len=4.465,p=f.pos,high=2.549+rnd()*.274
  const ht=(t:number)=>high-.853*t*(1-t)-.153*t
  for(const a of [0,1]){
    const u=x+len*a
    work.wood.box(paint,f,u,high/2,n,.114,high+.073,.118)
    work.wood.box(oak,f,u,.163,n,.187,.326,.153)
    work.wood.box(pine,f,u,ht(a)-.053,n,.101,.142,.363)
    occupy(f,u,n,.167,.177)
  }
  for(let i=0;i<16;i++){
    const a=i/16,b=(i+1)/16
    rod(work.wood,hemp,p(x+a*len,ht(a),n),p(x+b*len,ht(b),n),.012,4)
  }
  const count=rnd()>.641?4:3
  const white=[0xfff9ea,0xf8e8d7,0xf3edda,0xe6e1d3,0xe1d0bb,0xb6c1bd]
  for(let j=0;j<count;j++){
    const t=(j+.5)/count,w=len/count*(.755+.129*rnd()),d=w/len/2
    const u=x+t*len,v=ht(t)
    const sheet=count===3&&j!==1||rnd()<.131
    const k=sheet?1.174+.387*rnd():.881+.211*rnd()
    const tilt=Math.atan((ht(t+d)-ht(t-d))/w)
    put(sheet?'sheet':'towel',u,v,n,0,[w/(sheet?1.172:.769),k,1.076],0,tilt,white[Math.floor(rnd()*6)])
    for(const s of sides)work.wood.box(pine,f,u+s*w*.463,ht(t+s*d)-.014,n,.048,.125,.061)
  }
}

function washing(shop:Shop){
  const {f,work,put,set,actor,rnd,x,side,s}=shop
  clothesline(shop)
  const p=f.pos,n=-1.267,scale=1.431,h=.429*scale
  set('washTub',x,n,.19*rnd(),scale)
  actor(x,n-.814,x,n,rnd()>.29?8:9,'brew')
  const stream=work.get('water'),foam=work.get('chips')
  for(let i=0;i<18;i++){
    const a=PI*i/9,b=a+PI/9
    const at=(t:number)=>p(x+cos(t)*.432,h,n+sin(t)*.432)
    const uv=(t:number):P=>[.5+.62*cos(t),.51+.132*sin(t)]
    stream.tri(0x61746a,p(x,h,n),at(a),at(b),[.5,.51],uv(a),uv(b))
    const r=.286+.106*rnd(),size=.013+.026*rnd()
    sphere(foam,i%4?0xb8c3b8:0xe6e1d3,f,x+r*cos(a),h+.006,n+r*sin(a),size,4,size*.444)
  }
  const cloth=work.get('whitewash')
  const drape=(i:number,j:number):V=>{
    const z=[.212,.431,.562,.632,.644][i],w=[.651,.771,.762,.524,.211][i]
    const wave=sin(j*3.743+i*.421)
    return p(x+s*(.031*j-.082+.041*i),w+.021*wave,n+z+.037*wave)
  }
  for(let i=0;i<4;i++)for(let j=0;j<11;j++){
    cloth.quad(j===1||j===9?0x8e6959:0xe8dfce,drape(i,j),drape(i+1,j),drape(i+1,j+1),drape(i,j+1))
  }
  // Sloped washboard and a board for the soap beside the second tub.
  set('tub',side,-1.301,.075,1.376)
  set('waterPail',side-.234*s,-2.131,.819,.939)
  const board=(u:number,a:number)=>p(side+u,.157+a*.932,-1.216-a*.468)
  for(const t of sides)rod(work.wood,pine,board(.241*t,0),board(.241*t,1),.064,4)
  work.wood.quad(oak,board(-.233,0),board(.233,0),board(.233,1),board(-.233,1))
  for(let i=0;i<8;i++){
    const t=.416+i*.062
    rod(work.wood,hemp,board(-.241,t),board(.241,t),.024,5)
  }
  const a=2.547-s*1.939
  set('case',a,-1.843,s*PI*.5)
  put('rugs',a,.352,-1.703,-.088,1,0,0,0xc6ccbe)
  put('bundle',a,.493,-1.72,.21,.885)
  set('pail',a,-.817,.529)
  if(rnd()<.318)actor(a+.398*s,-2.475,a,-1.843,19,'watch')
}

function run(w:Work,f:Frame,x:number,paint:number){
  const front=-.398,rear=-3.435,half=1.389
  const fence=(a:V,b:V,count:number,low=false)=>{
    for(const y of low?[.082,.41]:[.196,.587])rod(w.wood,oak,[a[0],y,a[2]],[b[0],y,b[2]],.052,4)
    for(let i=0;i<count;i++){
      const point=(d:number,h:number):V=>{
        const t=(i+.5+d*(low?.392:1))/count
        return [a[0]+(b[0]-a[0])*t,h,a[2]+(b[2]-a[2])*t]
      }
      const top=(low?.466:.733)+.047*cos(i*3.637)
      const l=point(-.247,top),r=point(.247,top)
      w.wood.quad(i%3?paint:pine,point(-.247,.067),l,r,point(.247,.067))
      w.wood.tri(paint,l,r,point(0,top+.085))
    }
  }
  const p=f.pos
  for(const s of sides){
    const u=x+s*half
    for(const n of [front,rear]){
      w.wood.box(oak,f,u,.434,n,.113,.871,.116)
      w.wood.box(pine,f,u,.876,n,.139,.058,.143)
    }
    fence(p(u,0,front),p(u,0,rear),13)
  }
  fence(p(x-half,0,front),p(x+half,0,front),10,true)
  fence(p(x-half,0,rear),p(x+half,0,rear),11)
  occupy(f,x,(front+rear)/2,half*2+.081,front-rear+.093,.321)
}

function poultry({work,f,rnd,actor,set,paint,s,phase}:Shop){
  const x=2.547-s*.841,house=-2.912,face=house+.556
  const wood=work.wood,p=f.pos
  run(work,f,x,paint)
  const tone=rnd()>.38?oak:paint
  for(const v of sides){
    for(const sign of sides)wood.box(tar,f,x+sign*.736,.386,house+v*.419,.126,.754,.126)
    wood.box(tone,f,x+v*.563,1.089,house,.674,1.109,1.099)
    for(let i=0;i<4;i++)wood.box(oak,f,x+v*(.249+.188*i),1.094,face,.038,1.073,.056)
    const edge=(u:number,n:number)=>p(x+v*u,2.088-.472*u,n)
    const r=house-.661,a=face+.122
    work.roof.quad(rnd()>.72?0x744832:0x884a32,edge(0,r),edge(1.034,r),edge(1.034,a),edge(0,a),.488,.639)
    rod(wood,pine,edge(0,a),edge(1.032,a),.048,4)
    wood.tri(tone,p(x-.898,1.629,house+v*.541),p(x+.898,1.629,house+v*.541),p(x,2.063,house+v*.541))
  }
  wood.box(tar,f,x,1.072,house-.083,.481,1.065,1.078)
  wood.box(paint,f,x,1.558,face-.019,.748,.267,.083)
  wood.box(oak,f,x,.544,house,1.898,.123,1.166)
  wood.box(tar,f,x,1.747,house-.573,1.223,.42,.074)
  const ramp=(a:number,t:number)=>p(x+a,.608-.541*t,face+.839*t)
  wood.quad(pine,ramp(-.267,0),ramp(.267,0),ramp(.267,1),ramp(-.267,1))
  for(let i=0;i<5;i++)rod(wood,oak,ramp(-.26,i/5),ramp(.26,i/5),.041,4)
  for(let i=0;i<33;i++){
    const t=x+1.079*cos(i*3.782),v=-1.24+.633*rnd()
    work.get('chips').tri(reed,p(t,.016,v),p(t+.033,.042,v-.046),p(t+.052,.013,v))
  }
  hens(work,f,x,-1.013,phase)
  const u=x+s*2.489
  actor(u,-1.722,u-.243*s,-.898,rnd()>.38?8:4,'stoop')
  set('eggs',u-.263*s,-.909,.647,1.053)
  set('sack',u+.177*s,-2.847,.119,1.217)
}

function spindle({work,f,rnd,s,set,put,actor,paint,phase}:Shop){
  const u=2.547+.624*s,n=-1.445,x=u-1.42*s,y=.733
  const b=work.wood,p=f.pos
  const bobbin=x+1.006*s
  // The wheel and flyer share one continuous band. Keep the low spokes
  // clear of the bench and support the axle from the back.
  spinningWheel(work,f,x,y,n,phase)
  b.box(paint,f,x+.436*s,.173,n,1.598,.118,.414)
  for(const a of [-.227,1.064]){
    for(const v of sides)rod(b,oak,p(x+a*s,.168,n+.137*v),p(x+(a+.088)*s,.007,n+.293*v),.079,5)
  }
  b.box(pine,f,x,.487,n-.128,.104,.699,.1)
  b.box(pine,f,bobbin,.474,n,.099,.621,.187)
  rod(b,tar,p(x,y,n-.131),p(x,y,n+.103),.043,7)
  const fly=.791
  rod(b,oak,p(bobbin-.246,fly,n),p(bobbin+.246,fly,n),.064,7)
  rod(work.get('whitewash'),0xe8e0cd,p(bobbin-.147,fly,n),p(bobbin+.147,fly,n),.099,8)
  for(const v of sides){
    const a=p(x+.144*s,y+v*.404,n+.018)
    rod(b,tar,a,p(bobbin,fly+v*.07,n+.019),.011,4)
    rod(b,pine,p(bobbin+.172*v,fly,n),p(bobbin+.172*v,fly+.148,n),.019,5)
  }
  const fibre=work.get('whitewash')
  for(const v of sides)rod(b,pine,p(bobbin+.147*v,fly,n),p(bobbin+.183*v,fly,n),.123,8)
  const c=x+.726*s
  rod(b,pine,p(c,.157,n-.077),p(c,1.703,n-.11),.029,6)
  fibre.post(0xc8ad85,f.point(c,n-.096),1.087,1.371,.056,.117,10)
  fibre.post(0xe4cfa8,f.point(c,n-.096),1.371,1.516,.12,.112,10)
  fibre.post(0xeee1c6,f.point(c,n-.096),1.516,1.653,.113,.037,10)
  b.post(0xaa613a,f.point(c,n-.096),1.399,1.444,.124,.125,10)
  rod(fibre,cream,p(c,1.211,n-.074),p(bobbin,fly,n+.085),.009,4)
  rod(fibre,cream,p(bobbin,fly,n+.089),p(u-.13*s,.732,n+.066),.008,4)
  occupy(f,x+s*.436,n,1.61,.62)
  set('stool',u,n-.39,s*.172)
  actor(u,n-.39,u-.267*s,n+.683,rnd()>.41?8:9,'sell')

  // Skeins hung on a bar to dry. Wind differently coloured strands over
  // the rail so the loops still have volume seen along the lane.
  const rail=-3.197
  for(const a of [.463,4.627]){
    b.box(paint,f,a,1.056,rail,.129,2.132,.144)
    occupy(f,a,rail,.187,.183)
  }
  b.box(oak,f,2.547,1.96,rail,4.566,.113,.173)
  const count=7+Math.floor(rnd()*3)
  for(let i=0;i<count;i++){
    const a=.867+3.379*i/(count-1),len=.787+.416*rnd()
    const colour=shades[Math.floor(rnd()*shades.length)]
    for(const v of sides){
      const shape=(j:number,t:number)=>{
        const arc=j*PI/6
        return p(a+.104*sin(arc+.417)+t,1.982-len*(1-cos(arc))*.5,rail+v*(.126+.04*sin(arc)))
      }
      for(let j=0;j<6;j++)fibre.quad(colour,shape(j,-.107),shape(j+1,-.101),shape(j+1,.116),shape(j,.104))
    }
    b.box(colour,f,a+.043,2.028,rail,.213,.047,.29)
    b.box(tar,f,a+.084,1.807,rail,.228,.027,.337)
  }
  const sack=u+s*1.063
  set('case',sack,-1.097,.094)
  put('bolts',sack,.354,-1.101,PI*.49,.852)
  set('bundle',sack,-1.792,.091,.9)
}

function posies({work,f,rnd,put,set,actor,paint,x,s,side}:Shop){
  const b=work.wood,p=f.pos
  const rail=-3.251,top=2.617
  for(const a of [.528,4.567]){
    b.box(paint,f,a,top/2,rail,.141,top,.143)
    b.box(pine,f,a,top,rail+.458,.139,.158,1.391)
    occupy(f,a,rail,.238,.238)
    rod(b,oak,p(a,top-.69,rail),p(a,top,rail+.714),.066,4)
  }
  for(let j=0;j<3;j++)b.box(paint,f,2.547,top+.097,rail-.082+.482*j,4.472,.126,.093)
  for(let j=0;j<6;j++){
    const a=.671+j*.726
    for(const v of sides)rod(b,hazel,p(a,.26,rail),p(a+v*.315,top-.087,rail),.023,4)
  }
  for(let i=0;i<4;i++)rod(b,oak,p(.518,.618+i*.568,rail),p(4.567,.618+i*.568,rail),.026,4)
  const flower=[0xb34239,0xde989c,0xe9bea8,0xbb6e58,0xf8dbc3]
  const tint=flower[Math.floor(flower.length*rnd())]
  for(let i=0;i<8;i++){
    const a=.638+i*.548
    const y=top-.169+.066*sin(5*i)
    leafy(work,f,a,rail+.541,y,.982,.731)
    for(let j=0;j<3;j++){
      const h=y-.648*(j+1)
      if(rnd()<.25)continue
      leafy(work,f,a,rail+.017,h,.814,.928)
      rose(work,f,a+.082,rail+.287,h+.422,.123,tint)
      rose(work,f,a-.116,rail+.317,h+.589,.102,rnd()>.59?cream:tint)
    }
  }
  const n=-1.706
  set('stool',x,n)
  actor(x,n,x-.243*s,n+.782,rnd()<.5?9:10,'flowers')
  b.box(oak,f,side,.634,n,1.189,.101,1.624)
  for(const a of sides)for(const v of sides)b.box(paint,f,side+.487*a,.311,n+v*.669,.082,.611,.081)
  occupy(f,side,n,1.194,1.621)
  for(let i=0;i<5;i++){
    const v=n+(i%3-1)*.471,u=side+(i<3?.265:-.266),h=.683
    const size=.147+.061*rnd(),c=terracotta[Math.floor(4*rnd())]
    b.post(c,f.point(u,v),h,h+.27,.113,size,7)
    b.post(c,f.point(u,v),h+.223,h+.302,size*1.068,size*1.087,7)
    leafy(work,f,u,v,h+.217,.513,.536)
    rose(work,f,u-.039,v+.127,h+.558,.109,flower[i])
  }
  put('roseTray',x+.803*s,.016,n+.321,.377,1.086)
  set('pitcher',side-.423*s,-.556,.478,1.062)
  set('basket',x-.751*s,n+.417,.21,1.63)
  for(let i=0;i<3;i++)put('posy',x-.751*s+.061*i,.137,n+.433,.941*i,.728,.436,.481*i)
}

const activities=[washing,poultry,spindle,posies]
export function household(work:Work,f:Frame,kind:number,seed:number){
  activities[kind](setting(work,f,seed))
}
