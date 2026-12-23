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
import {cross,portal} from './ridebane/site'

// The offline ray tracer and live renderer share a sampling lattice.
// Each active cell stores RGB irradiance and a first-order direction.
// Empty cells get zero weight. The texture slot follows the camera.
export type Volume={
  frame:Frame
  origin:P
  size:V
  contains:(u:number,n:number,height:number)=>boolean
}
const {abs,min,max}=Math
const pavilionDepth=(portal.front+portal.rear)/2
const gallery=portico(1)
export const volumes={
  school:schoolVolume,north:gateVolume,amager:amagerVolume,frelsers:frelsersTowerVolume,christians:christiansVolume,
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
