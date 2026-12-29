import {Batch, type Frame, type P} from '../geometry'
import {archFace, bead, type Work, sides} from '../mason'
import {raised, rod} from '../moulding'
import {archTop, fold, granite, gunmetal, ledge, lightStone, mould, pointed, sandstone, turnings} from './carving'
import {continuous,drumSurface,vault} from './finishes'
import {axis,deck,drum,floor,gateHigh,gateWidth,inside,polar,radius,tangent,tau} from './site'
import {portal} from './portal'
import {rebus} from './rebus'
import {observatoryRoof} from './observatory'

const putty=0xc6b69b, stoneFrame=0xd4c19e
const cap=33.093
const pierHalf=.0079
const wallFinish=0xd2cfc0
const jamb=0.82
const alcove=1.09
const jambH=2.97
const alcoveH=2.235

type Light={t:number,y:number,attic:boolean}

function curve(b:Batch,c:number,t0:number,t1:number,r:number,low:number,high:number,pier=false){
  if(high<=low || t1<=t0)return
  const steps=Math.max(1,Math.ceil((t1-t0)*136))
  const u=(t:number)=>t*drum*tau+(pier?128:0)
  for(let i=0;i<steps;i++){
    const a=t0+i*(t1-t0)/steps,d=t0+(i+1)*(t1-t0)/steps
    const l=polar(a,low,r),m=polar(a,high,r),n=polar(d,high,r),p=polar(d,low,r)
    b.tri(c,l,m,n,[u(a),low],[u(a),high],[u(d),high])
    b.tri(c,l,n,p,[u(a),low],[u(d),high],[u(d),low])
  }
}

function lights(i:number){
  const lights:Light[]=[]
  if(i===4)return lights
  const first=i===0?2:i===1||i===2?1:0
  for(let j=first;j<8;j++){
    const t=j+i/8
    if(i===0&&j>5||t>7.433)continue
    lights.push({t,y:Math.max(floor(t),1.843),attic:false})
  }
  if(i!==0)lights.push({t:i/8,y:30.274,attic:true})
  return lights
}

function skin(b:Batch,i:number,outer:boolean,openings:Light[]){
  const r=outer?drum:inside,colour=outer?wallFinish:0xfff1d8
  const t=i/8,margin=.0625
  const w=Math.asin((i===0?gateWidth*.5:outer?jamb:alcove)/r)/tau
  const aperture=Math.asin((outer?jamb:alcove)/r)/tau
  const h=outer?cap:deck-.24
  let base=i===0?(outer?gateHigh+gateWidth*.5:2.86):-.117
  curve(b,colour,t-margin,t-w,r,-.101,h)
  curve(b,colour,t+w,t+margin,r,-.101,h)
  if(i===0){
    curve(b,colour,t-w,t-aperture,r,base,h)
    curve(b,colour,t+aperture,t+w,r,base,h)
  }
  for(const light of openings){
    const sill=light.y+(outer?.423:light.attic?.392:.114)
    curve(b,colour,t-aperture,t+aperture,r,base,sill)
    base=light.y+(light.attic?(outer?2.549:2.54):outer?jambH:alcoveH)
  }
  curve(b,colour,t-aperture,t+aperture,r,base,h)
}

function pier(main:Work,middle:Work,b:Batch,i:number){
  const t=i/8+.0625
  curve(b,0xcbbb9e,t-pierHalf,t+pierHalf,radius,1.98,cap,true)
  for(const s of sides){
    const turn=t+s*pierHalf
    const at=(r:number,h:number)=>polar(turn,h,r)
    const a=at(drum-.026,1.98),d=at(drum-.026,cap),e=at(radius,cap),q=at(radius,1.98)
    const u=128+turn*drum*tau,v=u+s*(radius-drum+.026)
    b.tri(0xbda989,a,d,e,[v,1.98],[v,cap],[u,cap])
    b.tri(0xbda989,a,e,q,[v,1.98],[u,cap],[u,1.98])
  }
  const f=tangent(t,radius-.006)
  for(let j=0;j<7;j++){
    const y=floor(t+j)+3.36
    middle.iron.box(0x463b32,f,0,y,.024,.044,.427,.054)
    middle.iron.box(0x433830,f,0,y,.046,.319,.053,.041)
    middle.iron.box(0x534539,f,0,y,.085,.075,.097,.056)
  }
  for(let j=0;j<3;j++){
    const turn=(3*i+j+1.5)/24
    const g=tangent(turn,drum-.082)
    const w=j===0?.85:.58
    const c=j===0?0xc7ac89:0xbba786
    main.stone.box(c,g,0,33.77,.267,w,.672,.677)
    middle.stone.box(lightStone,g,0,34.088,.298,w+.169,.109,.779)
    middle.stone.box(c,g,0,33.459,.195,w-.062,.18,.535)
    middle.stone.box(c,g,0,33.354,.124,w-.145,.109,.306)
    for(const s of sides)rod(middle.stone,c,g.pos(s*w*.34,33.41,.295),g.pos(s*w*.34,33.961,.60),.102,6)
  }
}

function fieldArch(main:Work,middle:Work,t:number){
  const n=drum-.094
  for(let j=-1;j<=1;j++){
    const at=t+j*.03687,f=tangent(at,n)
    const rx=.728, spring=31.84
    const arch=pointed(f,0,spring,rx,rx)
    archTop(main.get('straw'),0xbda280,arch,.228,cap)
    mould(main.get('straw'),0xcbb694,arch,[[0,.054],[0,.227],[.145,.227]])
    mould(middle.stone,0xd3c09d,arch,[[-.017,.183],[-.017,.257],[.052,.257],[.069,.207]],10)
    if(j!==1){
      const u=tangent(at+.01843,n)
      main.stone.box(ledge,u,0,spring-.092,.161,.326,.219,.299)
      middle.stone.box(sandstone,u,0,spring-.232,.124,.211,.157,.246)
    }
  }
}

function reveal(main:Work,middle:Work,indoors:Work,bay:Batch,f:Frame,{y,t,attic}:Light){
  const outer=Math.sqrt(drum*drum-jamb*jamb)
  const inner=Math.sqrt(inside*inside-alcove*alcove)
  const glass=outer-.271
  const sill=y+.423,base=attic?y+.552:y+.337
  const top=attic?y+2.549:y+jambH
  const lowArch=attic?y+2.54:y+alcoveH
  const {pos}=f
  const b=indoors.get('whitewash')
  const box=pointed(f,0,lowArch-.418,alcove,.418)
  archTop(b,0xfff6e8,box,inner,lowArch+.005)
  for(const s of sides){
    b.quad(0xece1cb,pos(s*alcove,base,inner),box(s,0,inner),pos(s*jamb,y+1.941,glass),pos(s*jamb,sill,glass))

  }
  // A level bench cuts across the sloping brick walk in each recess.
  const ledge=indoors.stone
  const depth=glass-inner+.10
  b.box(0xdac6a9,f,0,base-.193,inner+.354,2*alcove+.013,.358,.731)
  ledge.box(0xc8b598,f,0,base-.046,inner+depth*.5-.057,2*alcove+.062,.094,depth)
  ledge.box(0xb9a58b,f,0,base-.095,inner-.027,2*alcove+.047,.058,.103)
  b.box(0xede2ce,f,0,(base+sill)*.5,glass-.079,jamb*2+.22,Math.abs(sill-base)+.011,.168)
  const rise=attic?.505:.59
  const far=pointed(f,0,y+1.941,jamb,rise)
  for(let i=0;i<12;i++){
    const a=i/6-1,d=(i+1)/6-1
    b.quad(0xe6dac3,box(a,0,inner),far(a,0,glass),far(d,0,glass),box(d,0,inner))
  }
  main.stone.box(0xad9d87,f,0,sill-.067,outer-.066,1.752,.142,.598)
  middle.stone.box(0xe0cda9,f,0,sill-.016,outer+.159,1.857,.064,.209)
  const outerArch=pointed(f,0,y+1.84,jamb,attic?.662:1.074)
  const stone=main.get('straw')
  // Carry the cylinder and its plaster round the arch, including the
  // unrolled coordinates. A flat patch here leaves a rectangular scar.
  const head=(i:number)=>{
    const [x,h,z]=outerArch(i/8-1,0,outer)
    const u=t%1+Math.asin(((x-f.x)*f.dx+(z-f.z)*f.dz)/drum)/tau
    return {u:u*drum*tau,h,base:polar(u,h,drum),cap:polar(u,top,drum)}
  }
  for(let i=0;i<16;i++){
    const a=head(i),d=head(i+1)
    bay.tri(wallFinish,a.base,a.cap,d.cap,[a.u,a.h],[a.u,top],[d.u,top])
    bay.tri(wallFinish,a.base,d.cap,d.base,[a.u,a.h],[d.u,top],[d.u,d.h])
  }
  mould(stone,stoneFrame,outerArch,[[0,glass],[0,outer+.026],[.107,outer+.055]],14)
  const trace:P[]=[[0,-.243],[.006,-.119],[.051,-.087],[.09,-.087],[.09,-.018],[.15,-.018],[.176,.021],[.214,.019]]
  const rebate=pointed(f,0,y+1.84,jamb-.128,attic?.545:.907)
  mould(middle.stone,0xcdbb96,rebate,trace.map(([a,z])=>[a,outer+z]),12)
  for(const s of sides){
    const u=s*(jamb-.128)
    fold(middle.stone,stoneFrame,f,u,sill,y+1.843,trace.map(([a,z])=>[a*s,outer+z]))
    stone.quad(putty,pos(s*jamb,sill,glass),pos(s*jamb,y+1.856,glass),pos(s*jamb,y+1.856,outer),pos(s*jamb,sill,outer))
  }
}

function lancets(main:Work,middle:Work,fine:Work,indoors:Work,f:Frame,{y,attic}:Light){
  const glass=Math.sqrt(drum*drum-jamb*jamb)-.271
  const {pos}=f
  const sill=y+.427, spring=y+1.747
  const rx=.279, mid=.357
  const stone=main.stone, tone=0xc8b590
  const b=main.get('crownGlass')
  const atTop=y+(attic?2.467:2.736)
  // Iron guards (1833) in the open spiral. Keep glass in the upper rooms.
  for(const s of sides){
    const x=s*mid
    const a=archFace(f,x,spring,rx,rx)
    const sub=pointed(f,x,spring,rx,rx)
    archTop(stone,tone,sub,glass,atTop,10)
    archTop(indoors.get('whitewash'),0xf2e5d1,sub,glass-.081,atTop,10)
    if(attic){
      for(let i=0;i<8;i++){
        const l=i*Math.PI/8,r=(i+1)*Math.PI/8
        b.tri(0xadc2bb,pos(x,spring,glass),a(l,0,glass),a(r,0,glass))
      }
      b.quad(0xa6bab8,pos(x-rx,sill,glass),pos(x-rx,spring,glass),pos(x+rx,spring,glass),pos(x+rx,sill,glass),1,3)
    }
    bead(middle.wood,0x645a48,a,0,glass-.039,.041,10)
    for(const u of [x-rx,x+rx])middle.wood.box(0x776b59,f,u,(spring+sill)/2,glass,.044,spring-sill,.113)
    for(let j=0;j<=3;j++){
      const h=sill+(spring-sill)*j/3
      middle.iron.box(gunmetal,f,x,h,glass+.039,rx*2+.047,.032,.039)
    }
    for(const u of [-.128,.128]){
      middle.iron.box(gunmetal,f,x+u,spring-.547,glass+.064,.024,1.59,.03)
      for(const j of [1,2])fine.iron.box(0x625441,f,x+u,sill+(spring-sill)*j/3,glass+.061,.046,.069,.055)
    }
    const side=mid+rx
    stone.box(tone,f,s*(side+jamb)/2,(sill+atTop)/2,glass-.04,jamb-side,atTop-sill,.082)
    indoors.get('whitewash').box(0xf5ebd6,f,s*(side+jamb)/2,(sill+atTop)/2,glass-.09,jamb-side,atTop-sill,.026)
  }
  stone.box(tone,f,0,(sill+atTop)/2,glass-.031,2*(mid-rx),atTop-sill,.089)
  indoors.get('whitewash').box(0xede2c9,f,0,(sill+atTop)/2,glass-.089,2*(mid-rx),atTop-sill,.031)
  if(!attic){
    const h=y+2.243
    const wheel=archFace(f,0,h,.112,.112)
    const glare=middle.get('chips')
    for(let j=0;j<14;j++){
      const a=j*tau/14,d=(j+1)*tau/14
      glare.tri(0x352f28,pos(0,h,glass+.024),wheel(a,0,glass+.024),wheel(d,0,glass+.024))
      middle.stone.quad(lightStone,wheel(a,0,glass+.039),wheel(a,.066,glass+.062),wheel(d,.066,glass+.062),wheel(d,0,glass+.039))
    }
  }
}

function foot(main:Work,middle:Work){
  const gap=Math.asin(2.326/radius)/tau
  const count=51
  const profile:P[]=[[-.09,7.794],[.354,7.794],[.397,7.736],[1.894,7.736],[1.943,7.808],[2.058,7.814],[2.141,7.721],[2.181,7.721],[2.196,7.502]]
  for(let i=0;i<count;i++){
    const a=gap+(1-2*gap)*i/count,d=gap+(1-2*gap)*(i+1)/count
    for(let j=1;j<profile.length;j++){
      const [y0,r0]=profile[j-1],[y1,r1]=profile[j]
      const b=j===3?main.get('whitewash'):main.stone
      const inset=j===1?.000117:0
      b.quad(j===1?granite:j===3?0xbbac94:0xc2af92,polar(a+inset,y0,r0),polar(a+inset,y1,r1),polar(d-inset,y1,r1),polar(d-inset,y0,r0))
    }
    if(i%4===0){
      const f=tangent(a,7.734)
      raised(middle.stone,granite,f,0,.35,-.061,.406,.688,.153,.045)
    }
  }
}

export function tower(main:Work,middle:Work,fine:Work,indoors:Work){
  const outer=new Batch(),inner=new Batch()
  for(let i=0;i<8;i++){
    const holes=lights(i)
    skin(outer,i,true,holes)
    skin(inner,i,false,holes)
    pier(main,middle,outer,i)
    fieldArch(main,middle,i/8)
    for(const opening of holes){
      const f=tangent(i/8,0)
      reveal(main,middle,indoors,outer,f,opening)
      lancets(main,middle,fine,indoors,f,opening)
    }
  }
  continuous(outer.mesh(main.group,drumSurface))
  continuous(inner.mesh(middle.group,vault))
  foot(main,middle)
  turnings(main.stone,sandstone,axis,0,0,[[32.89,7.49],[32.91,7.69],[33.007,7.798],[33.177,7.834],[33.24,7.729],[34.081,7.729],[34.166,7.927],[34.363,7.984],[34.442,8.107],[34.605,8.107],[34.665,7.892],[deck,7.847]],96)
  portal(main,middle,fine,indoors)
  rebus(main,middle)
  observatoryRoof(main,middle,fine)
}
