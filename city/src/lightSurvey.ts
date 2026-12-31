import * as cellar from './saebe/plan'
import {ostergadeVolume} from './ostergade/probes'
import {holmensgadeVolume} from './holmensgade/probes'
import {teglgaardVolume} from './teglgaard/probes'
import {hotelVolume} from './hotel/probes'
import {kladeboVolume} from './kladebo/probes'
import {parkvejVolume} from './parkvej/probes'
import {overgadeVolume} from './overgade/probes'
import {oesterbroegadeVolume,littleVolume} from './oesterbroegade/probes'
import {frimandVolume} from './frimand/probes'
import {nyboVolume} from './nyboder/probes'
import {peblingeVolume} from './peblinge/probes'
import {optikVolume} from './optik/probes'
import {lysVolume} from './lys/probes'
import {sadelVolume} from './sadel/probes'
import {syposeVolume} from './sypose/probes'
import {parasolVolume} from './parasol/probes'
import {kobbertrykVolume} from './kobbertryk/probes'
import {parykVolume} from './paryk/probes'
import {svaneVolume} from './svane/probes'
import {sophieVolume} from './sophiegade/probes'
import {faber,skomager,vaertshuus,wahl,type Shop} from './shopfront'
import {lodge,half as clubWidth,depth as clubDepth} from './enghave/site'
import {societyVolume} from './kalleboder/probes'
import {wardVolume} from './hospital/probes'
import {garnisonVolume,kunstVolume} from './garnison/probes'
import {cottage as flat,cottageSpan} from './kalvebod/site'
import {springVolume,drillVolume} from './broend/probes'
import {magasinVolume} from './oestervold/probes'
import {theatreVolume} from './vestre/probes'
import {arsenalVolume} from './toejhus/probes'
import {church as garrison} from './kastellet/plan'
import {home,inside} from './nyboder/site'
import {westVolume,eastVolume} from './porte/probes'
import {holmVolume} from './christians/holmProbes'
import {studyVolume} from './kongens/study/probes'
import {christiansVolume} from './christians/probes'
import {schoolVolume} from './rasphus/school/site'
import {amagerVolume} from './christiansvold/probes'
import {frelsersTowerVolume} from './frelsers/probes'
import {domhusVolume} from './nytorv/probes'
import {gateVolume} from './gates/probes'
import {lodgingVolume,academyVolume} from './nyhavn/probes'
import {spiritVolume,hospitalVolume} from './spirit/probes'
import {nikolajVolume} from './nikolaj/probes'
import type {Frame,P,V} from './geometry'
import {clamp} from './geometry'
import {exchangeAxis} from './boursePlan'
import {axis} from './palace/plan'
import {flight,gatePiers,hall,mid,palace} from './palace/castlePlan'
import {stables} from './ridebane/probes'
import {petriVolume} from './latin/petriprobes'
import {kapelVolume} from './latin/kapelProbes'
import {vorFrue} from './latin/probes'
import {portico} from './ridebane/arcadePlan'
import {shop as armourer,width as length,depth as breadth,ceiling as beams} from './holmplads/workrooms'
import {cross,portal} from './ridebane/site'

// The offline ray tracer and live renderer share a sampling lattice.
// Each active cell stores RGB irradiance and a first-order direction.
// Empty cells get zero weight. The texture slot follows the camera.
export type Volume={
  bottom?:number
  frame:Frame
  origin:P
  size:V
  contains:(u:number,n:number,height:number)=>boolean
}
const {abs,min,max}=Math
const pavilionDepth=(portal.front+portal.rear)/2
const gallery=portico(1)
// The cottage fronts face away from one another. Keep the two rooms
// in the same grid so both ends of the passage can be seen at once.
const first=inside(home.l),second=inside(home.r)
const dx=second.x-first.x,dz=second.z-first.z
const offsetX=dx*first.dx+dz*first.dz
const offsetN=dx*first.dz-dz*first.dx
function cottage(u:number,n:number,width:number){
  return n<=.126&&n>=-home.l.deep-.126&&u>=-.192*width&&u<=.808*width
}
// The last row of probes just outside the door lets the eye adapt at
// the threshold. Keep the samples clear of the backs of the shutters.
function shop({f,w,depth,floor,ceiling}:Shop,size:V):Volume{
  return {
    frame:f,origin:[-.5,1-size[1]*.5],size,
    contains:(u,n,h)=>u>.034&&u<w-.04&&n> -depth&&n<.124&&h>floor-.191&&h<ceiling
  }
}
export const volumes={
  arsenal:arsenalVolume,
  theatre:theatreVolume,
  magasin:magasinVolume,
  garnison:garnisonVolume,
  kunst:kunstVolume,
  ward:wardVolume,
  society:societyVolume,
  svane:svaneVolume,
  paryk:parykVolume,
  kobbertryk:kobbertrykVolume,
  parasol:parasolVolume,
  sypose:syposeVolume,
  sadel:sadelVolume,
  lys:lysVolume,
  optik:optikVolume,
  peblinge:peblingeVolume,
  nybo:nyboVolume,
  frimand:frimandVolume,
  oesterbroegade:oesterbroegadeVolume,
  little:littleVolume,
  overgade:overgadeVolume,
  parkvej:parkvejVolume,
  holmensgade:holmensgadeVolume,
  teglgaard:teglgaardVolume,
  ostergade:ostergadeVolume,
  hotel:hotelVolume,
  kladebo:kladeboVolume,
  sophiegade:sophieVolume,
  wahl:shop(wahl,[29,21,11]),
  bager:shop(faber,[21,20,10]),
  vaertshuus:shop(vaertshuus,[16,21,9]),
  skomager:shop(skomager,[19,20,10]),
  saebe:{
    frame:cellar.f,origin:[-.5,-7.5],size:[16,18,5],bottom:cellar.floor,
    contains:(u:number,n:number,y:number)=>u>.039&&u<cellar.w-.04&&n> -cellar.depth&&n<.061&&y>cellar.floor-.19&&y<cellar.ceiling
  } satisfies Volume,
  enghave:{
    frame:lodge,origin:[-15.5,-6],size:[63,25,12],
    contains:(u,n,h)=>Math.abs(u)<clubWidth-.146&&h<5.14&&
      (Math.abs(n)<clubDepth-.127||Math.abs(n)<clubDepth+.194&&Math.abs(u)<1.334&&h<3.51)
  },
  spring:springVolume,
  drill:drillVolume,
  gunsmiths:{
    frame:armourer,origin:[-.5,-.5],size:[62,15,7],
    contains:(u,n,h)=>u>-.16&&u<length&&n>.076&&n<breadth&&h<beams
  },
  holms:{
    frame:flat,origin:[-5,-9.5],size:[21,21,6],
    contains:(u,n,h)=>Math.abs(u)<cottageSpan*.5&&n<0&&n> -8.733&&h<2.486
  },
  cottages:{
    frame:first,origin:[-2,-25.5] as P,size:[29,53,6] as V,
    contains:(u:number,n:number,y:number)=>y<2.58&&(cottage(u,n,home.l.width/home.l.count)||
      cottage(offsetX-u,offsetN-n,home.r.width/home.r.count))
  },
  garrison:{
    frame:garrison.f,origin:[-18.5,-8.5] as P,size:[75,35,19] as V,
    contains:(u:number,n:number,y:number)=>abs(u)<18.12&&abs(n)<8.05&&y<8.76
  },
  school:schoolVolume,north:gateVolume,west:westVolume,east:eastVolume,amager:amagerVolume,frelsers:frelsersTowerVolume,christians:christiansVolume,
  vorFrue,stables,petri:petriVolume,kapel:kapelVolume,nikolaj:nikolajVolume,
  spirit:spiritVolume,hospital:hospitalVolume,domhus:domhusVolume,lodging:lodgingVolume,academy:academyVolume,study:studyVolume,holm:holmVolume,
  exchange:{
    frame:exchangeAxis,origin:[-63,-9.5],size:[253,39,20],
    contains:(u,n,h)=>abs(n)<9.42&&(h>4.77||u>50&&abs(n)<2.57||h>3.74&&(u+25.024)**2+(n+2.85)**2<72)
  },
  vestibule:{
    frame:axis(mid,0),origin:[-19.5,-27],size:[79,61,17],
    contains:(u,n,h)=>{
      const x=abs(u),d=abs(n-hall.centre)
      const offset=min(abs(x-palace.nichePitch),abs(x-2*palace.nichePitch))
      if(h>2.25&&h<7.3&&n>=1.5&&offset**2+min(n-palace.nose,0)**2+max(h-6.204,0)**2<.91**2)return true
      if(n< -26.5||n>2.5||h<=flight.rise*clamp((x-flight.start)/flight.run,0,1))return false
      if(gatePiers.some(i=>abs(n-i)<=1.074&&x>=2.19&&(x<=4.106||x>=7.39)))return false
      return x<2.33||x<9.55&&d<8.05||x<=19&&d<2.24
    }
  },
  pavilions:{
    frame:cross(0,pavilionDepth),origin:[-37.5,-4],size:[151,36,19],
    contains:(u,n,h)=>{
      if(abs(u)>13.857){
        const {step,count,depth,reveal,pier}=gallery
        const a=abs(u)-14.127,b=pavilionDepth-n-264.713
        if(a<.525||a>step*count-.525||b<0||b>depth||h>6.083)return false
        const dx=(a%step)-step*.5
        return b>reveal||dx*dx+max(h-3.79,0)**2<((step-pier)*.5)**2
      }
      const x=abs(abs(u)-portal.centre),d=abs(n)
      if(h>6.56)return x*x+d*d+(max(0,h-6.879)*1.21)**2<4.131
      if(d>2.184)return d<3.25&&x<portal.gate&&x*x+max(0,h-portal.spring)**2<2.594
      return x<=2.19 || x<=2.74&&d*d+max(0,h-portal.spring)**2<2.54&&h>.52
    }
  }
} satisfies Record<string,Volume>
