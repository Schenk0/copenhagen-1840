import {clamp,type P} from '../../geometry'
import {axis,count,elevation,entry,first,floor,local,point,rises,room,run,stair,station} from './site'

type Box=[x0:number,x1:number,d0:number,d1:number,low:number,high:number]
const {left,right,front,head,mid,foot}=stair
const {left:a,right:b,front:fore,opening,span,wall,back,door,doorWidth,ceil}=room
const l=entry.x-entry.w*.5,r=l+entry.w
const low=floor-.148
const bounds:Box[]=[
  [left-.328,right+.3,front-.32,front,0,11],
  [right,right+.36,front,back,0,11],
  [b,left,front-.32,back,0,low],
  [b,left,0,door-doorWidth/2,low,11],
  [b,left,door+doorWidth/2,back,low,11],
  [b,left,door-doorWidth/2,door+doorWidth/2,floor+2.146,11],
  [left,l,back,11.14,0,11],[r,right,back,11.14,0,11],
  [l,r,back,11.14,entry.h,11],
  [mid-.088,mid+.088,head,foot,0,floor+.886],
  [left,mid,foot-.288,foot,0,first-.945],
  [mid,right,foot-.279,foot,floor-.122,floor+.977],
  [a-.29,a,0,11.13,low,11],
  [a,b,0,fore,low,11],[a,b,back,11.13,low,11],
  [a,opening-span/2,wall-.104,wall+.104,low,11],
  [opening+span/2,b,wall-.104,wall+.104,low,11],
  [opening-span/2,opening+span/2,wall-.104,wall+.104,floor+2.228,11],
  // In the study the middle casement stays within reach.
  [.427,1.238,1.691,3.789,floor,floor+1.123],
  [.479,1.211,4.379,5.282,floor,floor+2.458],
  [1.451,2.569,5.09,5.468,floor,floor+1.963],
  [3.512,5.089,.639,1.473,floor,floor+.841],
  [4.027,4.577,1.64,2.143,floor,floor+.933],
  [4.561,5.197,3.868,4.647,floor,floor+.816],
  // The door from the landing opens onto the bedroom.
  [.422,1.673,7.157,9.582,floor,floor+1.084],
  [.475,1.197,5.883,6.795,floor,floor+2.428],
  [1.456,2.54,5.802,6.207,floor,floor+1.788],
  [1.936,2.887,9.967,10.521,floor,floor+.791],
  [4.594,5.231,5.88,7.949,floor,floor+2.394],
  [4.211,4.777,8.231,8.778,floor,floor+.91]
]

function near([u,v]:P){
  return Math.abs(u-axis.x)<14.6&&Math.abs(v-axis.z)<14.6
}
function entrance(x:number,d:number){
  return x>left&&x<right&&d>foot-.816&&d<foot+.394
}
function high(x:number,d:number){
  return x>0&&x<right+.32&&d>0&&d<11.18
}

// Match one of the two superimposed runs to the previous boot height.
function index(x:number,d:number,h:number){
  const j=x>mid?0:1
  return h<(elevation(j,d)+elevation(j+2,d))*.5?j:j+2
}

export function level(p:P,h=0){
  if(!near(p))return
  const [x,d]=local(p)
  if(h<.001&&!entrance(x,d)||!high(x,d))return
  if(x<=left||x>=right||d<front)return h>floor-.294?floor:undefined
  if(d>=foot){
    if(h<first*.5)return 0
    return h>(first+floor)*.5?floor:first
  }
  return elevation(index(x,d,h),d)
}

export function flight(p:P,y:number){
  if(!near(p))return
  const [x,d]=local(p)
  if(x<left||x>right||d<head-.765||d>foot+.765)return
  const i=index(x,d,y)
  if(Math.abs(y-elevation(i,d))>.274)return
  const dir=i%2?-1:1
  return {station:station(i,d),dx:-axis.dz*dir,dz:axis.dx*dir,
    top:rises[i+1],drop:rises[i+1]-rises[i],run,count:count[i],first:0}
}

export function limit(p:P,y:number,pad:number){
  if(!near(p))return
  let [x,d]=local(p)
  if(y<.001&&!entrance(x,d)||!high(x,d))return
  // The walker is a disc in the local floor plane. A sweep advances
  // at most .18 m, less than the padding at either side of each wall.
  for(let i=0;i<2;i++){
    for(const [x0,x1,d0,d1,lo,hi] of bounds){
      if(y+1.124<lo||y+.027>hi||x<x0-pad||x>x1+pad||d<d0-pad||d>d1+pad)continue
      const u=x-clamp(x,x0,x1),v=d-clamp(d,d0,d1)
      const distance=Math.hypot(u,v)
      if(distance>=pad||!distance)continue
      x+=u*(pad/distance-1)
      d+=v*(pad/distance-1)
    }
  }
  return point(x,d)
}

export function blocked(p:P,y:number){
  if(y<-.1||y>11||!near(p))return
  const [x,d]=local(p)
  if(!high(x,d))return
  const flightArea=x>left-.2&&d>front-.2
  if(!flightArea&&y<low)return
  if(y>ceil-.128)return true
  const margin=.148
  for(const [x0,x1,d0,d1,lo,hi] of bounds){
    if(y>=lo-margin&&y<=hi+margin&&x>x0-margin&&x<x1+margin&&d>d0-margin&&d<d1+margin)return true
  }
  if(!flightArea)return y<floor+margin
  if(d>=foot)return y<margin||Math.abs(y-first)<.268||Math.abs(y-floor)<.268
  for(const i of [x>mid?0:1,x>mid?2:3]){
    const gap=y-elevation(i,d)
    if(gap>-.322&&gap<margin)return true
  }
  return false
}
