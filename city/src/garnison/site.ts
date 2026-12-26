export {garnisonTrees} from './walks'
import {clamp,frame,type Frame,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {axis,pt} from '../amalienborg/site'
export {axis,pt,route} from '../amalienborg/site'

export const nave=frame(pt(-327.791,134.79),-axis.dz,axis.dx)
export const hall=frame(pt(-249.841,278.576),axis.dx,axis.dz)
export const cross=26.486,east=41.2,half=7.25,wing=14.75
export const courtSpan=48.18,depth=11.418
export const courtFar=courtSpan/2
export const cabinets=[-19.51,-12.914,-3.39,3.39,12.914,19.51]
export const cuts=[-8.42,8.42]
export const islands=cabinets.flatMap(x=>[-1,1].map(s=>rectangle(hall,x-1.621,x+1.621,2.117*s,3.307*s)))
export const displays=cuts.flatMap(x=>[-1,1].map(s=>rectangle(hall,x-.185,x+.185,1.451*s,5.219*s)))
export const hallPosts=[-18.27,-12.81,-4.14,4.14,12.81,18.27]
export const pedestals=hallPosts.flatMap(x=>[-1,1].map(s=>rectangle(hall,x-.627,x+.627,4.177*s,5.181*s)))

export function turn(f:Frame,x:number,n:number,dx:number,dn:number){
  return frame(f.point(x,n),f.dx*dx+f.dz*dn,f.dz*dx-f.dx*dn)
}
export function local(f:Frame,[x,z]:P):P{
  x-=f.x
  z-=f.z
  return [x*f.dx+z*f.dz,x*f.dz-z*f.dx]
}
export const alongNave=(x:number,n:number,dx:number,dn:number)=>turn(nave,x,n,dx,dn)
const left=cross-half,right=cross+half
export const masonry=.794,floor=.143,crest=9.234,pewStart=6.79
export const churchEdges=[
  {f:alongNave(0,0,0,1),span:half,port:1.369,west:true,lights:[-5.276,5.276]},
  {f:alongNave(east,0,0,-1),span:half,port:0,lights:[-4.726,0,4.726]},
  ...[-1,1].flatMap(s=>[
    {f:alongNave(cross,s*wing,s,0),span:half,port:1.074,lights:[-4.67,0,4.67]},
    {f:alongNave(left*.5,s*half,s,0),span:left*.5,port:0,lights:[-4.739,0,4.739]},
    {f:alongNave((east+right)*.5,s*half,s,0),span:(east-right)*.5,port:0,lights:[0]},
    {f:alongNave(left,s*(half+wing)*.5,0,1),span:(wing-half)*.5,port:0,lights:[0]},
    {f:alongNave(right,s*(half+wing)*.5,0,-1),span:(wing-half)*.5,port:0,lights:[0]},
  ])
]
export const chapelWalls=churchEdges.flatMap(({span,f,port})=>port?
  [rectangle(f,-span,-port,-masonry,0),rectangle(f,port,span,-masonry,0)]:
  [rectangle(f,-span,span,-masonry,0)])
export const naveBenches=[
  ...[-1,1].flatMap(s=>[
    rectangle(nave,pewStart,18.929,s*1.537,s*4.204),
    rectangle(nave,19.271,24.066,s*1.537,s*5.712),
    rectangle(nave,22.386,24.066,s*5.712,s*11.624),
    rectangle(nave,28.996,31.097,s*3.212,s*11.671)
  ]),
  rectangle(nave,37.14,40.5,-2.899,2.899)
]

export const stair={start:4.162,top:9.597,inner:4.333,outer:6.349,count:17,rise:3.076}
export const deck=floor+stair.rise,rail=3.684,galleryEnd=22.51
export const stairEdges=[
  rectangle(nave,stair.start,stair.top,stair.inner-.076,stair.inner+.08),
  rectangle(nave,stair.start,stair.top,stair.outer-.062,stair.outer+.08),
  rectangle(nave,stair.top-.091,stair.top,stair.inner,stair.outer)
]
const onStair=(u:number,n:number)=>n>stair.inner&&n<stair.outer&&u>=stair.start&&u<=stair.top
const nearLoft=([x,z]:P)=>Math.abs(x-nave.x)<27&&Math.abs(z-nave.z)<17
const slope=(u:number)=>floor+stair.rise*(u-stair.start)/(stair.top-stair.start)

export function limit(p:P,y:number,pad:number){
  if(y<=floor+.0001||!nearLoft(p))return
  const [u,n]=local(nave,p)
  if(u<stair.start-.353||u>galleryEnd+.334||n<rail-.269||n>stair.outer+.27)return
  const x=n<stair.inner+pad&&y>deck-.189?Math.max(u,stair.top+pad):u
  const inner=x<stair.top+pad?stair.inner:rail+.176
  return nave.point(Math.min(x,galleryEnd-pad),clamp(n,inner+pad,stair.outer-pad))
}
export function flight(p:P,y:number){
  if(!nearLoft(p))return
  const [u,n]=local(nave,p)
  if(n<stair.inner||n>stair.outer||u<stair.start-.68||u>stair.top+.69||y<floor+.05&&u>stair.top-.5)return
  return {station:stair.top-u,dx:-nave.dx,dz:-nave.dz,run:stair.top-stair.start,
    top:deck,drop:stair.rise,count:stair.count,first:0}
}
export function blocked(p:P,y:number){
  if(!nearLoft(p))return
  const [u,n]=local(nave,p)
  if(u<stair.start||u>galleryEnd||n<rail-.211||n>stair.outer+.057)return
  if(onStair(u,n))return y<slope(u)+.117||y>deck+2.661
  if(n<rail+.132||u<stair.top&&y>deck)return true
  return y>deck+2.71||y<deck+.147&&y>deck-.442
}
export function churchLevel(p:P,prior=0){
  if(Math.abs(p[0]-nave.x)>48||Math.abs(p[1]-nave.z)>36)return
  const [u,n]=local(nave,p)
  if(onStair(u,n))return slope(u)
  if(prior>deck-.276&&u>=stair.top&&u<=galleryEnd&&n>rail&&n<=stair.outer)return deck
  if(u>=0&&u<=east&&Math.abs(n)<=half||Math.abs(u-cross)<=half&&Math.abs(n)<=wing)return floor
}

export const hallDoor=1.309
export const courtEdges=[-1,1].flatMap(s=>[
  {f:turn(hall,0,s*depth*.5,s,0),wide:courtSpan/2,door:0,bays:14},
  {f:turn(hall,s*courtSpan*.5,0,0,-s),wide:depth/2,door:hallDoor,bays:3}
])
export const hallWalls=courtEdges.flatMap(({f,wide,door})=>door?
  [rectangle(f,-wide,-door,-.481,0),rectangle(f,door,wide,-.481,0)]:
  [rectangle(f,-wide,wide,-.481,0)])
