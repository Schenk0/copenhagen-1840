import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,frame,type P} from '../geometry'
import {propertyLines} from '../properties'
import {marketAxis,ulfeldtHouse} from '../ulfeldt'

const key='Frimands:101'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==5)throw Error('Missing house on Ulfeldtsplads')
const [a,b,c,h,e]=parcel[1]
export const plot={a,b,c,h,e}
export const design=ulfeldtHouse(key,...a)!
export const width=dist(a,b),street=along(a,b)
export const front=(u:number,v:number)=>street.point(u,-v)
export const storey=(design.h-design.base-.2)/design.floors
export const floor=design.base+storey,ceil=floor+storey-.208
export const entry={u:width*.25,w:1.448,top:3.451}
export const steps={height:.57,start:.129,run:.771,count:3,half:.902}

// The first two bays face the market across a deep bevel in the
// corner. Run the stair parallel to the long wall of the yard.
const side=along(e,h)
export const axis=frame(e,side.dz,-side.dx),length=dist(e,h)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const room={left:.375,right:6.207,front:.419,back:5.918,wall:.422,door:4.832,w:1.304}
export const stair={left:2.331,right:3.917,foot:4.832,head:10.552,count:20,back:12.712,side:5.726}
export const salon=room.back+.172
export const centre=point(3.21,6.17)
export const run=stair.head-stair.foot,drop=floor-steps.height
export const climb=(d:number)=>steps.height+drop*clamp((d-stair.foot)/run,0,1)
export function local([x,z]:P):P{
  const a=x-axis.x,b=z-axis.z
  return [a*axis.dx+b*axis.dz,b*axis.dx-a*axis.dz]
}
export function frontage([x,z]:P):P{
  const a=x-street.x,b=z-street.z
  return [a*street.dx+b*street.dz,b*street.dx-a*street.dz]
}
const [u0,v0]=local(front(0,room.wall))
const [u1,v1]=local(front(1,room.wall))
export const start=(room.front-v0)/(v1-v0),end=(room.right-u0)/(u1-u0)
export const corners=[
  point(room.left,room.front),point(room.left,room.back),point(room.right,room.back),
  front(end,room.wall),front(start,room.wall)
]
const l=entry.u-entry.w*.5,r=entry.u+entry.w*.5
const {left,right,head,back,side:outer}=stair
const {door,w}=room
const outline=[
  a,front(l,0),front(l,room.wall),corners[4],corners[0],corners[1],
  point(left,room.back),point(left,back),point(outer,back),point(outer,room.back),
  corners[2],corners[3],front(r,room.wall),front(r,0),b,c,h,e
]

// Ground passage and first-floor room share the sloping frontage.
// Horizontal bounds are in the yard frame, except at the angled door.
type Box=[l:number,r:number,a:number,b:number,low:number,high:number]
const bounds:Box[]=[
  [-.3,left,.11,salon,0,floor-.2],[room.left-.43,room.left,0,room.back,0,ceil],
  [room.right,7,0,salon,0,ceil],[0,3.54,0,room.front,0,ceil],
  [5.232,7,1.3,2.994,0,floor-.2],[right,7,2.848,salon,0,floor-.2],
  [0,left,room.back,back,0,ceil],[outer,7,room.back,back,0,ceil],
  [0,7,back,back+.4,0,ceil],
  [right-.051,right+.092,room.back,head,0,floor+.962],
  [0,door-w*.5,room.back,salon,floor-.112,ceil],
  [door+w*.5,7,room.back,salon,floor-.112,ceil],
  [door-w*.5,door+w*.5,room.back,salon,floor+2.104,ceil],
  [door+w*.5-.092,door+w*.5,4.652,room.back,floor,floor+2.106],
  // The bureau and writer, square piano, stool, chair, low table and stove.
  [1.357,2.962,.444,1.138,floor,floor+.989],
  [1.893,2.432,1.134,1.833,floor,floor+.945],
  [.624,2.296,5.118,5.903,floor,floor+.926],
  [1.254,1.713,4.512,4.976,floor,floor+.459],
  [.547,1.091,2.785,3.291,floor,floor+.897],
  [5.504,6.204,3.239,4.16,floor,floor+.803],
  [3.097,3.808,5.092,5.904,floor,floor+2.083]
]
const doorBounds:Box[]=[
  [0,l,-.013,room.wall,0,floor-.1],[r,width,-.013,room.wall,0,floor-.1],
  [l,r,0,room.wall,entry.top-.492,ceil],[0,width,0,room.wall,floor-.112,ceil]
]

function near([x,z]:P){
  return x>=-221.2&&x<=-206.49&&z>=-198.06&&z<=-183
}
function inHouse(p:P){
  const [x,d]=local(p)
  return d>=.05&&d<=back+.34&&x>0&&x<(d<salon?6.409:5.875)
}
function level(p:P,y=0){
  if(!near(p))return
  const [u,v]=frontage(p)
  if(v<0){
    // Ease off the exposed sides of the short stoop as the player's
    // feet cross its edge while walking along the row of house fronts.
    const side=steps.half+.281-Math.abs(u-entry.u)
    if(-v<steps.start+steps.run&&side>0)
      return steps.height*Math.min(1,(steps.run+steps.start+v)/steps.run,side/.506)
    return
  }
  if(!inHouse(p))return
  const [x,d]=local(p)
  if(d<salon&&y>2.631)return floor
  if(x>right&&d>=salon||d>=head)return floor
  return climb(d)
}
function flight(p:P,y:number){
  if(!near(p))return
  const [u,v]=frontage(p)
  if(Math.abs(u-entry.u)<steps.half&&v<.516&&v> -1.612&&y<1.17){
    return {station:-v-steps.start,dx:street.dz,dz:-street.dx,top:steps.height,
      run:steps.run,drop:steps.height,count:steps.count,first:0}
  }
  const [x,d]=local(p)
  if(x<=left||x>=right||d<stair.foot-.763||d>head+.747||Math.abs(climb(d)-y)>.29)return
  return {station:head-d,dx:axis.dz,dz:-axis.dx,top:floor,run,drop,count:stair.count,first:0}
}

function resolve(x:number,d:number,y:number,pad:number,boxes:Box[]):P{
  for(const [l,r,a,b,low,high] of boxes){
    if(y+1.23<low||y+.027>high||x<=l-pad||x>=r+pad||d<=a-pad||d>=b+pad)continue
    const u=x-clamp(x,l,r),v=d-clamp(d,a,b)
    const len=Math.hypot(u,v)
    if(len>=pad||!len)continue
    x+=u*(pad/len-1)
    d+=v*(pad/len-1)
  }
  return [x,d]
}

function limit(p:P,y:number,pad:number){
  if(!near(p)||!inHouse(p))return
  const [u,v]=frontage(p)
  if(v<0||y<.036&&v<room.wall+.079)return
  let q=p
  for(let i=0;i<2;i++){
    q=point(...resolve(...local(q),y,pad,bounds))
    q=front(...resolve(...frontage(q),y,pad,doorBounds))
  }
  return q
}

function blocked(p:P,y:number){
  if(!near(p)||!inHouse(p))return
  const [u,v]=frontage(p)
  if(v<0)return
  const [x,d]=local(p)
  const m=.121
  const hit=([l,r,a,b,low,high]:Box,u:number,v:number)=>
    y>low-m&&y<high+m&&u>l-m&&u<r+m&&v>a-m&&v<b+m
  if(y>ceil-m||bounds.some(b=>hit(b,x,d))||doorBounds.some(b=>hit(b,u,v)))return true
  if(d<=salon&&Math.abs(y-floor)<.239)return true
  if(d>=salon&&x>right)return Math.abs(y-floor)<.241
  const gap=y-climb(d)
  return gap>-.268&&gap<m
}

const streetView=front(1.411,-5.941)
const window=point(4.011,2.44),plinth=marketAxis.point(0,0)
const x=(left+right)*.5
const path=[front(entry.u,-1.993),front(entry.u,1.85),point(x,3.781),
  point(x,11.673),point(door,11.673),point(door,4.412),window]

export const parasol:District={
  sites:[{name:'Ulfeldtsplads No. 101',x:centre[0],z:centre[1],omit:[key],footprints:[outline]}],
  visits:[
    look('Ulfeldtsplads No. 101',streetView,front(width*.5,0),4.213,
      'Look for the locksmith’s key. Peter Faber’s family lived on the ground floor of this corner house. The parasol notice sends the finder one floor higher.'),
    look('Paa første Sal',window,plinth,0,
      'The notice describes a green silk parasol edged in white. It names no one here. From this imagined room, look over the booths towards Ulfeldt’s monument.',floor)
  ],
  passages:[path],level,flight,limit,blocked
}
