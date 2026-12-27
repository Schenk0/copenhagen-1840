import type {Plan} from '../courts'
import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {propertyLines} from '../properties'

const key='Christianshavns Kvarter:337'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing courtyard house in Sophiegaden')
const [a,b,c,e]=parcel[1]
export const plot:Plan=[a,b,c,e]
export const axis=along(a,b),width=dist(a,b)
// Distances d run from the street into the house. The plot tapers by
// half a metre and the right party wall leans left towards the yard.
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const end=along(c,e),rearWidth=dist(c,e)
export const floor=6.56,ceil=9.51,first=floor*.5
export const entry={x:1.027,w:1.261,head:2.739}
export const stair={left:.286,right:3.244,mid:1.748,front:5.486,foot:7.096,head:9.706,back:12.082}
export const room={left:.286,right:4.892,front:.421,back:5.282,door:2.466,w:1.283}
export const residentAt=point(1.492,1.018)
const {left,right,front,foot,head,mid,back}=stair
const h=first*.5
export const run=head-foot,count=9
export const station=(i:number,d:number)=>i%2?d-foot:head-d
export const elevation=(i:number,d:number)=>h*(i+1-clamp(station(i,d)/run,0,1))
const doorL=entry.x-entry.w*.5,doorR=entry.x+entry.w*.5
const jambL=room.door-room.w*.5,jambR=room.door+room.w*.5

// The street graph sees the outside walls and the stairwell. The lower
// hallway and the flat occupy the same plan, with different partitions.
const outline=[
  [a,point(doorL,0),point(doorL,.391),point(left,.391),point(left,back),e],
  [b,c,point(right,back),point(right,front),point(room.right,room.back),
    point(room.right,room.front),point(doorR,room.front),point(doorR,0)],
  [point(left,back),point(right,back),c,e],
  [point(mid-.071,foot),point(mid+.071,foot),point(mid+.071,head),point(mid-.071,head)]
]

type Bound=[l:number,r:number,a:number,b:number,bottom:number,top:number]
const bounds:Bound[]=[
  [-.42,left,-.034,12.58,0,ceil],
  [left,doorL,0,.427,0,first],[doorR,width,0,.427,0,first],
  [doorL,doorR,0,.427,2.214,first],
  [left,.442,.422,1.568,0,2.176],
  [1.894,width,.393,front,0,floor-.083],
  [left,1.894,room.back,front,first-.164,floor-.083],
  [right,width,front,back,0,ceil],
  [left,right,back,12.578,0,ceil],
  [mid-.088,mid+.088,foot,head,0,floor+1.02],
  // The return ends over a closed cupboard, the top run behind a rail.
  [mid,right,foot,foot+.209,0,first-1.026],
  [2.209,right,11.498,back,h,h+.552],
  [left,mid,foot-.047,foot+.082,floor-.136,floor+1.001],
  [left,room.right,0,room.front,floor-.122,ceil],
  [room.right,width,room.front,room.back,floor-.122,ceil],
  [left,jambL,room.back,front,floor-.122,ceil],
  [jambR,room.right,room.back,front,floor-.122,ceil],
  [jambL,jambR,room.back,front,floor+2.187,ceil],
  [jambR-.11,jambR,4.074,room.back,floor,floor+2.164],
  // Worktable and stool, settle with its book stand and chair, linen
  // press, stove and washstand. No route behind the open door.
  [.342,1.516,1.702,2.466,floor,floor+.843],
  [.631,1.182,2.411,2.719,floor,floor+.402],
  [4.206,4.888,1.613,3.717,floor,floor+1.078],
  [4.284,4.722,.914,1.349,floor,floor+.608],
  [3.593,4.156,3.779,4.317,floor,floor+.891],
  [3.533,4.805,4.608,5.285,floor,floor+1.912],
  [.282,1.041,4.386,5.289,floor,floor+1.827],
  [.322,.852,2.973,3.914,floor,floor+.948]
]

function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>13.8||Math.abs(b)>13.8)return
  const u=a*axis.dx+b*axis.dz,d=b*axis.dx-a*axis.dz
  if(u<-.033||u>width||d<0||d>12.54)return
  return [u,d]
}

// A landing shares its map position with another one one storey up.
// Match the run nearest the previous foot height before moving forward.
function flightIndex(x:number,d:number,y:number){
  const i=x<mid?0:1
  return y<elevation(i,d)+h?i:i+2
}

function level(p:P,y=0){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<=foot)return y<h?0:y<first+h?first:floor
  if(d>=head)return y<first?h:first+h
  return elevation(flightIndex(x,d,y),d)
}

function flight(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(x<=left||x>=right||d<foot-.74||d>head+.74)return
  const i=flightIndex(x,d,y)
  if(Math.abs(elevation(i,d)-y)>.29)return
  const dir=i%2?1:-1
  return {station:station(i,d),dx:-axis.dz*dir,dz:axis.dx*dir,
    top:h*(i+1),drop:h,run,count,first:0}
}

function limit(p:P,y:number,pad:number){
  const q=local(p)
  if(!q)return
  let [x,d]=q
  if(y<.01&&d<.793&&Math.abs(x-entry.x)>.753)return
  for(let i=0;i<2;i++)for(const [l,r,a,b,lo,hi] of bounds){
    if(y+1.18<lo||y+.027>hi||x<l-pad||x>r+pad||d<a-pad||d>b+pad)continue
    const u=x-clamp(x,l,r),v=d-clamp(d,a,b)
    const len=Math.hypot(u,v)
    if(len>=pad||!len)continue
    x+=u*(pad/len-1)
    d+=v*(pad/len-1)
  }
  return point(x,d)
}

function blocked(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(y>ceil-.128)return true
  if(x>mid&&d>=foot&&d<foot+.235&&y<first-.18)return true
  const m=.146
  for(const [l,r,a,b,lo,hi] of bounds){
    if(y>lo-m&&y<hi+m&&x>l-m&&x<r+m&&d>a-m&&d<b+m)return true
  }
  if(d<=foot)return y<m||Math.abs(y-first)<.23||Math.abs(y-floor)<.23
  if(d>=head)return Math.abs(y-h)<.24||Math.abs(y-first-h)<.24
  const gap=y-elevation(x<mid?0:1,d)
  return gap>-.315&&gap<m||gap>first-.315&&gap<first+m
}

const step=point(entry.x,-2.116),street=point(1.197,-5.904),window=point(2.512,3.559)
const turn=[point(entry.x,10.614),point(room.door,10.614),point(room.door,6.287)]
const path=[step,point(entry.x,1.351),point(entry.x,6.287),...turn,
  point(entry.x,6.287),...turn,point(room.door,4.317),window]
const [x,z]=point(width/2,6)

export const sophiegade:District={
  sites:[{name:'Sophiegaden No. 337',x,z,omit:[key],footprints:outline}],
  visits:[
    look('Sophiegaden No. 337',street,point(width/2,0),2.551,
      'On Saturday evening two women’s shoes went missing, one large and one smaller. The notice asks the finder to bring them to the second floor here. Look for 337 beside the door. The number belongs to the whole quarter.'),
    look('Paa anden Sal',window,point(2.137,.894),floor+1.236,
      'The notice offers a reward but gives no name. It tells us the address and the floor. The people and furnishings here are imagined. See how the street fills the room through the open casement.',floor)
  ],
  passages:[path],level,flight,limit,blocked
}
