import type {P} from './geometry'
import {along,clamp,dist} from './geometry'
import {entrance,type Entry} from './entrances'
import {laneHouse} from './loevstraede'
import {ulfeldtHouse} from './ulfeldt'
import {numberedHouses} from './properties'

// An open shop keeps the surveyed street elevation, roof and plot. Only
// the lower part of the footprint changes. Split off the interior before
// building the collision grid so a walk can lead all the way to the counter.
function shop(key:string,depth:number,thickness:number,light?:{bay:number;height:number}){
  const lot=numberedHouses.find(([k])=>k===key)
  if(!lot)throw new Error('Unlisted shop '+key)
  const [,p,seed]=lot
  const f=along(p[0],p[1]),w=dist(p[0],p[1])
  const address=laneHouse(key,f.x)??ulfeldtHouse(key,f.x,f.z)
  if(!address)throw new Error('Missing shop elevation '+key)
  const {bays,base,h,floors,door,lot:lotNumber}=address
  const bay=w/bays,pitch=(h-base)/floors
  const e=entrance(bay,bays,bay*(door+.5),seed,base+pitch-.2/floors,base,lotNumber)
  if(!e||e.gate)throw new Error('Expected shop door '+key)
  const entry:Entry={...e,walkIn:true}
  if(light)entry.workLight={bay:light.bay,sill:e.bottom+light.height}
  const {x,half,width,bottom:floor,steps,top,rise}=entry
  const pt=f.point
  function rect(l:number,r:number,a:number,b:number){
    return [pt(l,a),pt(l,b),pt(r,b),pt(r,a)]
  }
  const walls=[
    rect(0,x-half,0,-.331),rect(x+half,w,0,-.331),
    rect(x-half,x-half+.102,-.308,-.966),rect(x+half-.102,x+half,-.308,-.966),
    [p[0],pt(thickness,0),pt(thickness,-depth),p.at(-1)!],
    [p[1],pt(w-thickness,0),pt(w-thickness,-depth),p[2]],
    [pt(thickness,-depth),pt(w-thickness,-depth),...p.slice(2)]
  ]
  const centre=pt(w/2,-depth/2)
  const radius=Math.max(w,depth)*.74+1.6
  function local([px,pz]:P):P|undefined{
    if(Math.abs(px-centre[0])>radius||Math.abs(pz-centre[1])>radius)return
    const a=px-f.x,b=pz-f.z,u=a*f.dx+b*f.dz,n=a*f.dz-b*f.dx
    if(u<0||u>w||n< -depth||n>1.38)return
    return [u,n]
  }
  const run=.258*steps,start=.153,ceiling=base+pitch-.203
  function level(p:P){
    const q=local(p)
    if(!q)return
    const [u,n]=q
    if(n<=0)return floor
    if(Math.abs(u-x)<width&&n<start+run)return floor*clamp(1-(n-start)/run,0,1)
  }
  function flight(p:P){
    const q=local(p)
    if(q&&Math.abs(q[0]-x)<width&&q[1]>-.62){
      return {station:q[1]-.024,dx:f.dz,dz:-f.dx,top:floor,run,drop:floor,count:steps,first:0}
    }
  }
  function blocked(p:P,y:number){
    const q=local(p)
    if(q&&q[1]<.14&&y>(q[1]>-.47?top-rise-.142:ceiling-.16))return true
  }
  // Let the lens follow a walker over the sill. At full street range a
  // narrow doorway would otherwise frame a nearly black room from outside.
  function shoulder([px,pz]:P,dx:number,dz:number){
    const out=dx*f.dz-dz*f.dx
    if(out<=0||Math.abs(px-centre[0])>radius||Math.abs(pz-centre[1])>radius)return Infinity
    const a=px-f.x,b=pz-f.z,u=a*f.dx+b*f.dz,n=a*f.dz-b*f.dx
    if(u<0||u>w||n< -depth)return Infinity
    if(n<-.16)return Math.max(.18,(-.99-n)/out)
    const side=Math.max(0,Math.abs(u-x)-half+.3)
    return .18+Math.hypot(n+.16,side*1.94)*2.22/out
  }
  return {key,seed,f,pt,w,centre,bay,bays,pitch,base,depth,thickness,ceiling,floor,entry,walls,rect,level,blocked,flight,shoulder}
}

export const faber=shop('Frimands:124',8.18,.236)
export const skomager=shop('Frimands:120',8.44,.25,{bay:2,height:.735})
export const vaertshuus=shop('Frimands:121',8.62,.26)
export const wahl=shop('Frimands:118',8.48,.326)
export const openShops=new Map([faber,skomager,vaertshuus,wahl].map(h=>[h.seed,h]))
export type Shop=ReturnType<typeof shop>
