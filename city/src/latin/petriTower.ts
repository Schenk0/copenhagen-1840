import {type Frame} from '../geometry'
import {arch,archFace,sides} from '../mason'
import {course,rod} from '../moulding'
import {mould,outline,pointed,sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,cutArch,gilt,grey,iron,pier,plaster,sandstone} from './craft'
import {leaf} from './openings'
import {blindArch,chalk,infill,lancet,marl,plasterwork,stoneWall,white} from './petriGlass'
import {
  axis,deck,organ,passage,pocket,side,sill,spire,towerAt,towerDepth,towerEast,towerRoom,
  westEnd,westFace,westRoom,
} from './petriSite'
import {tau} from './site'

const height=22.684
const cap=4.597
export function around(r:number){
  return [side(towerAt,-r,-1,0),side(towerAt+r,0,0,-1),side(towerAt,r,1,0),side(towerAt-r,0,0,1)]
}
function backdrop(w:Chapel,f:Frame,x:number,h:number,n:number,r:number,c:number){
  const at=(i:number)=>f.pos(x+r*Math.sin(tau*i/28),h+r*Math.cos(tau*i/28),n)
  for(let i=0;i<28;i++)w.body.iron.tri(c,f.pos(x,h,n),at(i),at(i+1))
}

function tie(w:Chapel,f:Frame,x:number,h:number){
  const m=w.trim.iron
  m.box(iron,f,x,h,.058,.057,1.077,.072)
  m.box(iron,f,x,h+.078,.076,.177,.142,.101)
  for(const s of sides)rod(m,iron,f.pos(x,h+s*.396,.064),f.pos(x+.068*s,h+s*.434,.061),.035,5)
}

function chapel(w:Chapel){
  const {body,trim}=w
  const p=plasterwork(w)
  const back=white(w)
  const thick=westRoom-westEnd
  const low=4.081
  const depth=towerEast-organ
  const a=westFace
  const y=22.912
  const upper=side(towerEast,0,0,-1)
  infill(w,a,-1.34,1.34,-.065,low,thick)
  lancet(w,a,{x:0,bottom:low,spring:10.91,half:1.101,rise:1.657,thick,top:y,tower:true})
  for(const s of sides){
    infill(w,a,s>0?1.336:-pocket,s>0?pocket:-1.336,-.078,y,thick)
    const f=side(towerAt,pocket*s,s,0)
    infill(w,f,-towerDepth,towerDepth,-.065,y,pocket-towerRoom,0xcbb38f)
    for(const x of [-4.842,-1.619,1.671,4.811]){
      tie(w,f,x,13.787)
      tie(w,f,x,21.482)
    }
    const width=s<0?.983:.831
    blindArch(w,f,-3.683,5.206,.527,9.729,.748)
    blindArch(w,f,1.937,9.881,1.451,17.963,1.181)
    blindArch(w,f,3.456,5.848,width*.674,10.192,.808)
    blindArch(w,a,s*3.392,5.108,.591,9.86,.842)
    blindArch(w,a,s*2.351,14.33,.364,15.833,.627)
    outline(body.stone,marl,a,s*3.561,height,.091,.777,.777,.099)
    for(const x of [1.223,3.718])tie(w,a,s*x,16.3)
    const col=s>0?0xc1ac8d:0xc9ae8a
    infill(w,upper,s<0?-pocket:passage,s<0?-passage:pocket,-.047,y,depth,col)
    pier(back,plaster,upper,s<0?-pocket:passage,s<0?-passage:pocket,.066,14.611,.013,.043)
    const face=s>0?side(organ,-towerRoom,0,-1):side(organ,towerRoom,0,1)
    back.box(plaster,face,0,5.145,-.31,.284,10.316,.591)
    const u=s*3.51
    outline(trim.stone,stoneWall,f,u,height,.035,.817,.817,.099)
    if(s>0)continue
    for(const v of [-.253,.253])leaf(w,f,-1.643+v,.072,.118,.518,1.987,0x524333,2)
  }
  cutArch(back,plaster,upper,0,sill,passage,2.447,y,0,-depth)
  back.box(plaster,upper,0,sill-.067,-depth*.5,2*passage,.149,depth)
  blindArch(w,a,0,.131,1.329,1.431,.805,.044)
  arch(trim.stone,stoneWall,archFace(a,0,1.431,1.303,.806),.014,.193,.018,.171,15)
  blindArch(w,a,0,16.891,1.257,18.929,1.227)
  for(const u of [-.51,.51])blindArch(w,a,u,17.926,.249,18.32,.241,.124)
  for(const v of [4.091,2.849,1.673,.547]){
    trim.stone.box(0xad9a85,a,0,v,.021,pocket*2,.087,.134)
    for(const s of sides)trim.stone.box(0xad9a85,side(towerAt,s*pocket,s,0),1.136,v,.031,7.004,.087,.129)
  }
  const stairX=towerAt-2.314
  turnings(p,0xcab08c,axis,stairX,-pocket,[[-.091,1.357],[height-.264,1.357],[height-.004,1.445]],8,Math.PI/8)
  turnings(body.get('sheet'),0x687868,axis,stairX,-pocket,[
    [height-.031,1.518],[height+.157,1.292],[height+1.216,1.121],[height+1.828,.766],[height+2.311,0],
  ],8,Math.PI/8)
  for(let i=0;i<18;i++){
    const a=-(1+i%3)*Math.PI/4
    const f=side(stairX+1.255*Math.cos(a),-pocket+1.255*Math.sin(a),Math.sin(a),-Math.cos(a))
    const y=1.173+i*1.177
    body.wood.box(0x392d22,f,0,y,.021,.167,.648,.034)
    trim.stone.box(0x927c65,f,0,y-.347,.066,.213,.066,.112)
  }
  p.box(chalk,axis,towerAt,(deck+y)*.5,0,towerDepth*2,deck-y,pocket*2)
  p.box(0xbaa17f,axis,towerAt,17.773,0,towerDepth*2-.343,6.273,pocket*2-.342)
}

function clock(w:Chapel,f:Frame){
  const {body,trim}=w
  const y=spire-1.947,r=1.441
  const m=body.iron,c=0x293838
  const disk=(angle:number,t:number,n:number)=>f.pos(-t*Math.sin(angle),y+t*Math.cos(angle),n)
  m.box(c,f,0,y,.071,3.142,3.142,.177)
  backdrop(w,f,0,y,.178,r,0x243633)
  for(const q of [r,.988])outline(m,gilt,f,0,y,.212,q,q,.041,40)
  for(const u of sides)for(const v of sides){
    const x=1.216*u,h=y+1.216*v
    sphere(m,gilt,f,x,h,.178,.113,7)
    rod(trim.iron,gilt,f.pos(x-.148,h,.169),f.pos(x+.148,h,.169),.031)
    rod(trim.iron,gilt,f.pos(x,h+.145,.163),f.pos(x,h-.145,.163),.031)
  }
  const hours=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  for(let i=0;i<12;i++){
    const hour=hours[i],a=tau*i/12
    for(let j=0;j<hour.length;j++){
      const centre=a+(j-.5*(hour.length-1))*.076
      const mark=(q:number,v:number)=>disk(centre+q,v,.234)
      if(hour[j]==='I')rod(trim.iron,gilt,mark(0,1.066),mark(0,1.346),.025,4)
      else for(const s of sides)rod(trim.iron,gilt,mark(hour[j]==='X'?-.046*s:0,1.066),mark(.044*s,1.346),.026,4)
    }
    for(let j=-2;j<3;j++){
      const u=a+tau*j/60
      rod(trim.iron,cream,disk(u,1.391,.21),disk(u,1.437,.211),.011,4)
    }
  }
  for(const [a,d] of [[.75*tau,1.298],[8.75*tau/12,.974]]){
    rod(m,0xf7cb6b,disk(a,-.338,.263),disk(a,d,.263),.05,7)
    m.quad(gilt,disk(a,d+.073,.271),disk(a+.193,d*.77,.271),disk(a,d*.377,.271),disk(a-.193,d*.77,.271))
  }
  sphere(m,gilt,f,0,y,.283,.158,11)
}

export function tower(w:Chapel){
  chapel(w)
  const {body,trim}=w
  const p=plasterwork(w)
  p.box(0xc5ac87,axis,towerAt,(spire+deck)*.5,0,cap*2,spire-deck,cap*2)
  const ledge=6.028
  for(const f of around(ledge)){
    course(body.stone,marl,f,-ledge-.086,ledge+.086,deck,[[-.637,-.534],[-.612,-.182],[-.466,-.082],[-.217,.018],[-.093,.138],[.015,.138],[.068,-1.629]])
    for(let j=0;j<=5;j++){
      const x=ledge*(j/2.5-1)
      trim.stone.box(0xbdaa8b,f,x,deck-.439,-.063,.231,.769,.355)
      body.iron.box(iron,f,x,deck+.576,.056,.073,1.016,.071)
      sphere(trim.iron,iron,f,x,deck+1.051,.062,.073)
    }
    for(const h of [.604,1.025])body.iron.box(iron,f,0,deck+h,.06,2*ledge,.071,.074)
  }
  for(const f of around(cap)){
    clock(w,f)
    for(const s of sides){
      const x=s*2.797,h=spire-2.157
      backdrop(w,f,x,h,.069,.617,0x2d2726)
      outline(body.stone,sandstone,f,x,h,.102,.641,.641,.082)
      for(let j=-1;j<2;j++){
        trim.iron.box(iron,f,x+j*.288,h,.106,.039,1.22,.034)
        trim.iron.box(iron,f,x,h+j*.283,.104,1.22,.044,.034)
      }
      for(let j=0;j<16;j++){
        const d=(spire-deck-.108)/16,len=j%2?.844:1.338
        body.stone.box(0xbda381,f,s*(cap-len*.5),deck+d*(j+.5),.038,len+.1,d-.041,.199)
      }
      for(let j=0;j<6;j++){
        body.stone.box(sandstone,f,s*1.253,deck+.199+j*.389,.132,j%2?.427:.694,.355,.281)
      }
      body.wood.box(0x344636,f,s*.488,deck+1.229,.115,.961,2.262,.136)
      for(let j=0;j<10;j++)trim.wood.box(0x574e40,f,s*.489,deck+.256+j*.216,.21,.913,.093,.083)
    }
    const a=archFace(f,0,deck+2.328,.973,.973)
    arch(trim.stone,sandstone,a,.009,.488,.052,.25,9)
    for(let j=0;j<12;j++)body.wood.tri(0x344634,f.pos(0,deck+2.246,.188),a(j*Math.PI/12,0,.188),a((j+1)*Math.PI/12,0,.188))
    mould(trim.iron,grey,pointed(f,0,deck+2.336,.966,.967),[[-.074,.167],[.017,.233]])
    course(body.stone,marl,f,-cap-.32,cap+.32,spire,[[-.293,-.028],[-.256,.112],[-.164,.242],[-.036,.339],[.036,.371],[.047,-.663]])
  }
}
