import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type Frame,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,lot]=numberedHouses[2520]
const [parish,hall]=numberedHouses[2360]
const [corner,ground]=numberedHouses[3516]
if(key!=='Christianshavns Kvarter:296'||parish!=='Christianshavns Kvarter:292'||corner!=='Christianshavns Kvarter:293')
  throw Error('Missing parcels on Prindsensgade')

const [a,b,c,d,e,g]=lot
export const plot={a,b,c,d,e,g}
export const axis=along(a,b),rear=along(d,e),width=dist(a,b),span=dist(d,e)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5)
export const room={left:.21,right:3.474,front:.346,back:10.126}
export const floor=.326,ceiling=3.186
export const entry={x:.796,w:1.215,head:2.583}
export const steps={start:-.521,end:.074}
export const bath={x:2.321,d:7.424,r:.413,h:.874}
export const stance=.661
export const worker=point(bath.x,bath.d+stance)

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
type Solid=[l:number,r:number,a:number,b:number,h:number]
const solids:Solid[]=[
  [l,l+.114,steps.end,1.581,2.273],
  [1.617,right,front,1.166,1.247],
  [2.651,right,1.257,4.627,2.176],
  [left,.563,2.37,4.146,1.527],
  [bath.x-.472,bath.x+.472,bath.d-.46,bath.d+.486,bath.h+.52],
  [bath.x-.351,bath.x+.351,bath.d+.441,bath.d+.953,1.78],
  [2.962,right,5.972,8.574,1.137],
  [1.56,right,9.492,back,1.086]
]
function box(f:Frame,x:number,u:number,s:number,t:number){
  return [f.point(x,-s),f.point(u,-s),f.point(u,-t),f.point(x,-t)]
}
const footprints=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),e,g],
  [point(r,0),b,c,d,point(right,back),point(right,front),point(r,front)],
  [d,e,point(left,back),point(right,back)],
  ...solids.map(([x,u,z,v])=>box(axis,x,u,z,v))
]
function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>12||Math.abs(b)>8)return
  const p=a*axis.dx+b*axis.dz,d=b*axis.dx-a*axis.dz
  if(p>-.04&&p<width+.081&&d>steps.start-.614&&d<back+.313)return [p,d]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front&&x>l&&x<r)return floor*clamp((d-steps.start)/run,0,1)
  if(x>left&&x<right&&d>=front&&d<=back)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:2,first:0}
}

// The first bay of No. 292 opens east. Keep its axis straight through
// the slight skew of the rear wall, clear of the ranges beyond.
export const [east,west,far,near]=hall
export const face=along(east,west),broad=dist(east,west)
export const gate={x:broad*.1,w:2.562,head:2.754,rise:.897}
export const court=face.point(broad*.5,-5.7)
const [p,m]=position(face,near),[q,n]=position(face,far)
export const yard=(u:number)=>face.point(u,m+(n-m)*(u-p)/(q-p))
const u=gate.x-gate.w*.5,v=gate.x+gate.w*.5
const walls=[[east,face.point(u,0),yard(u),near],[face.point(v,0),west,far,yard(v)]]
export const field=along(ground[0],ground[1]),length=dist(ground[0],ground[1])
export const opening={x:7.465,half:1.423}
export const beds=[[1.389,4.637,2.337,8.762],[10.237,12.277,1.838,10.923],[13.348,15.774,1.838,10.923]]
export const reel=along(field.point(5.483,-6.59),field.point(6.483,-6.776))
const gap=opening.x,half=opening.half
const fences=[
  box(field,0,gap-half,0,.314),box(field,gap+half,length,0,.314),
  box(reel,-.547,.547,-.836,-.311),box(reel,-.279,.279,-.312,.272),
  ...beds.map(([x,u,s,t])=>box(field,x,u,s,t))
]
function blocked(p:P,y:number){
  if(y>gate.head-.187&&p[0]>843&&p[0]<865&&p[1]>667&&p[1]<690){
    const [x,n]=position(face,p)
    if(x>u-.15&&x<v+.15&&n<.144&&n> -11.459)return true
  }
  const q=local(p)
  if(!q||q[1]<-.093)return
  const [x,d]=q
  if(d<front+.129)return x<=l+.137||x>=r-.142||y>floor+2.039
  if(x<left+.129||x>right-.16||d>back-.142||y>ceiling-.146||y<floor+.11)return true
  for(const [a,b,z,v,top] of solids){
    if(x>a-.142&&x<b+.142&&d>z-.142&&d<v+.142&&y<floor+top+.172)return true
  }
  return false
}

const street=point(.512,-7.397),door=point(.87,-1.824),inside=point(1.004,1.839)
const dipping=point(1.562,5.281),arch=face.point(2.013,7.417)
const garden=field.point(8.013,-3.395),out=field.point(gap,2.936)
export const lys:District={
  sites:[
    {name:'Lund · Lysestøber',x:centre[0],z:centre[1],omit:[key],footprints},
    {name:'Vor Frelsers Arbeidshuus',x:court[0],z:court[1],omit:[parish],footprints:walls},
    {name:'Hjørnet ved Sophiegaden',x:garden[0],z:garden[1],omit:[corner],footprints:fences}
  ],
  visits:[
    look('Lund · Lysestøber',street,point(2.048,0),3.181,
      'One stone step and one wooden step lead into the candlemaker’s narrow house. An account from 1804 records both. The directory puts Lund here at No. 296 on Prindsensgade.'),
    look('Ved Lysestøbningen',dipping,point(bath.x+.076,bath.d+.156),floor+1.153,
      'Watch the last drop fall. Each dip in hot tallow adds a skin to the wick. On the bench, metal moulds offer a second way to make a candle. The workshop is imagined. We know Lund’s trade, but which method he used here is uncertain.',floor),
    look('Vor Frelsers Arbeidshuus',arch,face.point(3.559,0),2.251,
      'This was once a school for girls. The city took the building over for poor relief in 1800. Look above the carriage gate for the date of the original foundation. Follow the passage into the yard.'),
    look('Hjørnet ved Sophiegaden',garden,field.point(5.893,-6.719),1.344,
      'A row of small dwellings stood here until 1819. The ground seems to have stayed open until a new workhouse went up in 1859. The garden and the woman winding yarn are imagined.')
  ],
  passages:[
    [street,door,inside,dipping],
    [arch,face.point(gate.x,2.17),face.point(gate.x,-13.49),point(21.646,-24.731),
      point(18.9,-24.218),field.point(3.146,-10.607),field.point(gap,-9.327),garden,out]
  ],
  level,flight,blocked
}
