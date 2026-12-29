import type {Flight,Site} from '../district'
import {bankLevel} from './bank'
import {clamp,frame,type Frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {at,bank,crane,local} from '../orlog/site'

const {PI,cos,sin}=Math
function along([x,z]:P,degrees:number){
  const turn=PI*degrees/180
  return frame([x,z],cos(turn),sin(turn))
}

// x follows the quay or the adjacent building. A positive n is to
// the left when facing along x. Each court keeps its own bearings.
export const cable=along([663,85],-21.65)
export const canal=along([633,-55],-113.9)
export const arsenal=frame([1299,-113],bank.dx,bank.dz)
export const channel=frame([1472,-233],bank.dx,bank.dz)
export const pit=frame([1623,-384],bank.dx,bank.dz)
export const basin=frame([1645,-686],bank.dx,bank.dz)
export const slip=frame([1605,-1150],1,0)
export const battery=frame([1675,-1399],1,0)
export const stage=along(slip.point(21,11.917),-9.78)
export const reach=31.369,run=8.296,height=4.382,width=1.537
export const steps=25
export const plankHeight=(u:number)=>height*clamp(Math.min(u,reach-u)/run,0,1)
export const capstan=at(crane,-15.001,-5.691)
export const reserve=[[-9.595,-6.92],[-20.624,-6.716],[10.113,-5.774],[14.163,-5.774],[18.175,-5.774]].map(([x,n])=>at(crane,x,n))
export const gin=at(arsenal,3.396,-11.927)
export const dryer=at(channel,-22.17,-7.428,.115)
export const bench=at(pit,4.87,8.314)
export const purchase=at(basin,-7.747,-12.731)
export const reel=at(cable,8.44,11.54)
export const watch=at(battery,1.203,-20.47,-.272)

export function path(f:Frame,...points:P[]){return points.map(p=>f.point(...p))}
export function footprint(f:Frame,length:number,depth:number,x=0,n=0){
  return rectangle(f,x-length*.5,x+length*.5,n-depth*.5,n+depth*.5)
}
export function circle(f:Frame,r:number){
  return Array.from({length:16},(_,i)=>f.point(r*cos(i*PI/8),r*sin(i*PI/8)))
}
export function mark(name:string,f:Frame,...footprints:P[][]):Site{
  return {name,x:f.x,z:f.z,omit:[],footprints}
}

// Two flights flank the open shipwrights' staging. Permanent rail
// footprints allow entry at either end and keep the deck in bounds.
export const cheeks=[1,-1].map(s=>footprint(stage,reach,.16,reach/2,width*s))
const near=([x,z]:P)=>x>stage.x-2&&x<stage.x+reach+2&&Math.abs(z-stage.z)<10
export function level(p:P){
  if(!near(p))return bankLevel(p)
  const [u,n]=local(stage,p)
  if(u>=0&&u<=reach&&Math.abs(n)<width)return plankHeight(u)
}
export function flight(p:P):Flight|undefined{
  if(!near(p))return
  const [u,n]=local(stage,p),station=run-Math.min(u,reach-u)
  if(Math.abs(n)>width||station<-.81||station>run+.81)return
  const s=u<reach*.5?-1:1
  return {station,dx:s*stage.dx,dz:s*stage.dz,top:height,run,drop:height,count:steps,first:0}
}
