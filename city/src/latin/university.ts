import {type Frame,type P} from '../geometry'
import {archFace,bead,sash,sides} from '../mason'
import {course,rod,raised} from '../moulding'
import {pitched} from '../pitched'
import {sphere} from '../trinity/carving'
import {type Chapel,cream,copper,cutArch,gable,iron,pier,rake} from './craft'
import {leaf} from './openings'
import {
  bay,bayAt,building,cp,depth,eave,entryWidth,front,gateClear,gates,mainRidge,rear,spine,spineBack,spineRidge,westEnd,
} from './campusPlan'
import {baseStone,darkOak,green,honour,lancets,pearl,pilaster,silver,slate,star,studyWindow} from './academy'
import {mainSteps} from './malling'

function blankPanel(w:Chapel,f:Frame,x:number,n:number){
  const {body,trim}=w
  const y=8.763,l=1.863
  body.stone.box(0xb3a38b,f,x,y,n-.08,3.8,1.763,.331)
  body.get('whitewash').box(silver,f,x,y,n+.096,3.344,1.212,.067)
  for(const s of sides){
    trim.stone.box(pearl,f,x+s*l,y,n+.097,.169,1.797,.162)
    trim.stone.box(cream,f,x,y+.842*s,n+.105,3.877,.166,.167)
  }
}

function bayWindows(w:Chapel,f:Frame,x:number,id:number,central=false){
  const {body}=w
  const wash=body.get('whitewash')
  const span=2.04
  const panel=(a:number,b:number)=>pier(wash,silver,f,x-span,x+span,a,b,-.214,.274)
  panel(1.586,2.831)
  panel(7.451,9.951)
  panel(14.525,eave)
  if(central){
    leaf(w,f,x+.417,.017,.041,.826,2.195,darkOak)
    leaf(w,f,x-.417,.017,.041,.826,2.195,darkOak)
    gable(body,f,x,2.287,.168,1.216,.358,cream,.52)
  }
  blankPanel(w,f,x,-.093)
  for(const s of sides){
    const u=x+s*(central?2.104:.921)
    sash(body,w.trim,f,{x:u,y:.237,width:1.074,h:.883,id:id*17,frame:green,room:9})
    pier(wash,pearl,f,x+span*s-.193,x+span*s+.193,1.576,eave-.999,-.196,.342)
    if(!central){
      const b=s<0?x-1.521:x+.321
      pier(body.stone,baseStone,f,b,b+1.184,1.113,1.607,-.196,.423)
      pier(body.stone,baseStone,f,b,b+1.184,-.031,.252,-.196,.421)
    }
  }
  if(!central)body.stone.box(baseStone,f,x,.793,-.186,.741,1.619,.432)
  studyWindow(w,f,x,2.781,-.082,3.317,4.675,id)
  studyWindow(w,f,x,9.926,-.082,3.317,4.644,id+19)
}

function terminal(w:Chapel,f:Frame,x:number){
  const {body,trim}=w
  const k=eave-.117,rise=4.217,half=bay*.499
  const at=f.pos
  const p=body.get('whitewash')
  p.tri(pearl,at(x-half,k,-.287),at(x,k+rise,-.287),at(x+half,k,-.287))
  const profile:P[]=[[-.337,-.234],[-.316,.171],[-.19,.188],[-.118,.261],[-.077,.364],[.037,.369],[.056,-.456]]
  const l=half+.119,h=k+rise
  rake(body.stone,pearl,f,[x-l,k],[x,h],profile)
  rake(body.stone,pearl,f,[x,h],[x+l,k],profile)
  star(w,f,x,h-1.109,.089,.362)
  lancets(w,f,x,k+.131,.048,1.939)
  for(const s of sides){
    const ridgelength=4.917
    const a=at(x,h+.121,.311),b=at(x,h+.121,-ridgelength)
    const c=at(x+s*l,k,-ridgelength),d=at(x+s*l,k,.311)
    body.roof.quad(slate,a,b,c,d,2.669,3.09)
    rod(trim.iron,0x765d49,a,b,.06,7)
    for(let i=0;i<11;i++){
      const u=(i+.5)/11
      trim.stone.box(0xbeac96,f,x+s*(l*u-.156),h-rise*u-.189,.217,.132,.093,.162)
    }
  }
}

function faculty(w:Chapel,f:Frame,primary:boolean){
  const {body,trim}=w
  const p=body.get('whitewash')
  const z=entryWidth
  const id=primary?100:350
  for(const s of sides){
    const a=Math.min(s*westEnd,s*z),b=Math.max(s*westEnd,s*z)
    pier(p,silver,f,a,b,-.048,eave,-.806,.66)
    honour(w,f,a,b,eave,primary)
    for(let i=0;i<=3;i++){
      const x=(z+i*bay)*s
      const central=!primary&&i===1
      const pos=x+(i===0?1.267:i===3?-1.147:0)*s
      const width=i===3?1.487:1.374
      pilaster(w,f,pos,1.618,eave-1.139,width,primary)
      const span=i===0||i===3?(bay-4.065)*.5:bay-4.065
      const left=i===0?Math.min(x,x+span*s):i===3?Math.min(x,x-span*s):x-span*.5
      pier(p,silver,f,left,left+span,1.554,eave-.964,-.281,.577)
      pier(body.stone,baseStone,f,left,left+span,-.053,1.599,-.222,.552)
      if(primary&&i!==0&&i!==3){
        sphere(trim.stone,0xb19d83,f,x,eave+.091,.216,.213,10,.281)
        for(const d of sides){
          rod(trim.stone,cream,f.pos(x,eave+.228,.217),f.pos(x+d*.694,eave+.477,.267),.051)
          sphere(trim.stone,cream,f,x+d*.728,eave+.416,.244,.092)
        }
      }
      if(i===3)continue
      const u=s*bayAt(i)
      bayWindows(w,f,u,id+i*11+s+1,central)
      if(primary)terminal(w,f,u)
    }
    const e=s*(westEnd-.336)
    body.iron.post(copper,f.point(e,.366),.413,eave+.021,.113,.113,9)
    rod(trim.iron,copper,f.pos(e,.437,.365),f.pos(e,.122,.552),.114,9)
  }
}

function sidesOfSchool(w:Chapel){
  const {body}=w
  const wall=body.get('whitewash')
  for(const s of sides){
    const f=building(s*westEnd,depth/2,0,-s)
    const width=depth/2
    pier(wall,silver,f,-width,width,-.067,eave,-.754,.702)
    honour(w,f,-width,width,eave,true)
    if(s>0)bayWindows(w,f,0,500)
    for(const d of sides){
      const u=d*(width-1.013)
      pilaster(w,f,u,1.617,eave-1.139,1.474)
      const a=s>0?2.001:0
      const x=Math.min(d*a,d*width),r=Math.max(d*a,d*width)
      pier(wall,silver,f,x,r,1.446,eave-.988,-.195,.394)
      pier(body.stone,baseStone,f,x,r,-.033,1.582,-.168,.439)
    }
  }
}

function greatHall(w:Chapel){
  const {body,trim}=w
  const x=spine
  const p=body.get('whitewash')
  const d=spineBack-depth
  for(const s of sides){
    const f=building(s*x,(depth+spineBack)*.5,0,-s)
    const a=d*.5
    p.box(silver,f,0,eave/2,-.749,d+.117,eave,1.124)
    body.stone.box(baseStone,f,0,.532,-.017,d+.231,1.076,.259)
    honour(w,f,-a,a,eave,false)
    const step=(d-4.211)/5
    for(let i=0;i<5;i++){
      const u=(i-2)*step
      studyWindow(w,f,u,9.274,.179,2.313,4.609,302+11*i,3,2)
      if(i%2===1){
        body.stone.box(0x9a8f7a,f,u,4.319,.072,.77,7.728,.639)
        body.iron.post(copper,f.point(u,.433),.287,eave-.169,.099,.098)
        for(const h of [1.32,4.371,7.85,13.553])trim.iron.box(iron,f,u,h,.358,.424,.057,.332)
      }
    }
    course(body.stone,cream,f,-a,a,8.936,[[-.215,-.183],[-.189,.216],[-.064,.299],[.041,.319],[.094,-.252]])
    trim.stone.box(0xbeb39b,f,0,7.611,-.091,d-1.883,1.908,.175)
    for(const u of [-a+.738,a-.814])pilaster(w,f,u,1.317,eave-1.122,1.093,false)
  }
  const back=building(0,spineBack,1,0)
  p.box(silver,back,0,eave/2,-.424,spine*2,eave,.878)
  p.tri(silver,back.pos(-spine,eave,0),back.pos(0,spineRidge,0),back.pos(spine,eave,0))
  const door=building(-spine,16.387,0,1)
  for(const s of sides){
    leaf(w,door,.512*s,.066,1.61,1.001,2.618,darkOak,5)
    body.stone.box(cream,door,s*1.193,2.929,.15,.276,2.786,.489)
  }
  gable(body,door,0,4.438,.388,1.552,1.12,cream,.716)
  body.stone.box(0xbb9987,door,0,.812,.788,2.664,1.648,1.866)
  rod(trim.iron,iron,door.pos(-1.322,2.623,1.661),door.pos(1.317,2.623,1.661),.043)
  for(let i=0;i<=11;i++){
    const u=1.231+i*.321
    const h=(11-i)*.146
    body.stone.box(0xab8471,door,u,h*.5,.809,.331,h+.064,1.701)
    trim.iron.post(iron,door.point(u,1.647),h,h+.986,.023,.023,6)
  }
  rod(trim.iron,iron,door.pos(1.271,2.623,1.65),door.pos(4.723,.99,1.65),.038)
}

function entranceArcade(w:Chapel){
  const {body,trim}=w
  const p=body.get('whitewash')
  for(const {x,span} of gates){
    const f=building(x,.071,-1,0),h=7.144
    const y=3.539
    const r=gateClear
    cutArch(p,pearl,f,0,.044,r,y,h,0,-.974)
    for(const s of sides){
      const a=(r+span)*.5*s
      p.box(silver,f,a,h*.5,-.455,span-r,h,.958)
      body.stone.box(baseStone,f,a,.563,.032,span-r,1.136,.123)
      body.stone.box(cream,f,s*(r+.128),1.93,.079,.273,3.877,.367)
      const q=building(x-s*(r+.026),1.634,0,-s)
      leaf(w,q,0,.002,0,1.799,3.493,green,4)
      for(let j=0;j<4;j++)raised(trim.wood,darkOak,q,0,.444+j*.84,.132,1.279,.617,.057,.049)
    }
    bead(body.stone,cream,archFace(f,0,y,r,r),.109,.111,.151)
    honour(w,f,-span,span,h,true)
    if(x<0){
      const b=building(x,8.311,1,0)
      body.stone.box(cream,f,0,6.997,-4.334,span*2,.672,7.641)
      cutArch(p,silver,b,0,.015,span-.422,3.237,8.111,0,-.671)
      for(const s of sides)p.box(pearl,b,s*(span-.212),4.013,-.349,.426,8.219,.689)
      for(let j=-1;j<2;j++){
        const frame=building(x+j*1.005,8.512,1,0)
        sash(body,trim,frame,{x:0,width:.683,y:6.736,h:1.033,id:675,frame:green,room:9})
      }
      body.get('sheet').box(copper,f,0,8.194,-4.052,span*2+.166,.18,8.711)
      p.box(pearl,f,0,7.559,-1.03,span*2,.992,.197)
    }
  }
}

function roofs({body}:Chapel){
  const k=westEnd
  const ridge=pitched(body,[cp(-k,0),cp(k,0),cp(k,depth),cp(-k,depth)],eave,mainRidge-eave,slate,.418)
  for(const t of [.079,.26,.735,.91])ridge(t,0xb29c83,.963)
  const l=spine+.068
  const d=spineBack+.283
  const p=front.pos
  for(const s of sides){
    const edge=s*(l+.31),h=eave-.091
    body.roof.quad(slate,p(edge,h,1.139),p(0,spineRidge+.032,1.139),
      p(0,spineRidge+.032,-d),p(edge,h,-d),5.487,d*.47)
    body.iron.box(0x604e40,front,edge,h,.57-d/2,.116,.176,d+1.179)
  }
  for(const n of [10.115,23.89,37.57]){
    body.get('whitewash').box(0xb29c83,front,0,spineRidge,-n,1.079,2.411,1.066)
    body.stone.box(0xb7a58d,front,0,spineRidge+1.199,-n,1.244,.228,1.189)
  }
}

export function university(w:Chapel){
  faculty(w,front,true)
  faculty(w,rear,false)
  sidesOfSchool(w)
  greatHall(w)
  entranceArcade(w)
  mainSteps(w)
  roofs(w)
}
