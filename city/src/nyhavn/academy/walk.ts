import {clamp,type P} from '../../geometry'
import {collection} from './collection'
import {arch,ceiling,corridor as c,depth,floor,hall,half,landing,lip,local,point,rise,room,run,stair as s} from './room'

type Box=[x0:number,x1:number,d0:number,d1:number,low:number,high:number]
const {left,right,front,back,door}=room
const sill=floor-.239,roof=ceiling+.564
const landingLeft=s.entry-s.door/2,landingRight=landingLeft+s.door
const bounds:Box[]=[
  [arch,arch+.461,8.767,c.near,0,sill],
  [arch,arch+.461,c.far,depth,0,sill],
  [arch,arch+.461,c.near,c.far,2.834,sill],
  [arch+.286,s.left,8.693,c.head,0,sill],
  [arch+.286,s.right,back,depth,0,sill],
  [s.left,s.right,s.front-.451,s.front,0,roof],
  [s.right,16,s.front,back,0,roof],
  [right,s.left,s.front,c.head,0,sill],
  [s.lower-.083,s.lower+.083,s.turn,s.foot,0,floor+1.02],
  [s.upper-.083,s.upper+.083,s.turn,s.foot,0,floor+1.02],
  [s.left,s.lower,s.foot-.291,s.foot,0,half-.33],
  [s.upper,s.right,s.foot-.291,s.foot,0,half-.33],
  [s.lower,s.upper,s.foot-.047,s.foot+.061,sill,floor+1.026],
  [right,s.left,0,landingLeft,sill,roof],
  [right,s.left,landingRight,depth,sill,roof],
  [right,s.left,landingLeft,landingRight,floor+3.103,roof],
  [left-.635,left,0,depth,sill,roof],
  [left,s.right,back,depth,sill,roof],
  [4.689,5.592,5.157,5.72,floor,floor+.491],
  [7.221,7.877,4.137,4.974,floor,floor+.735],
  [right-.392,right,landingLeft-.921,landingLeft+.041,sill,floor+3.073],
  [right-.392,right,landingRight-.041,landingRight+.921,sill,floor+3.073],
  [-.995,-.821,.251,1.091,sill,9.318],
  [.821,.995,.251,1.091,sill,9.318],
  [left,-door/2,-.043,front,sill,roof],
  [door/2,right,-.043,front,sill,roof],
  [-door/2,door/2,0,front,9.381,roof],
  [-2.341,-2.116,-1.553,.021,sill,6.879],
  [2.116,2.341,-1.553,.021,sill,6.879],
  [-2.281,2.281,-1.522,-lip,sill,6.879],
  ...collection.map(({x,d,w,l,h}):Box=>[x-w/2,x+w/2,d-l/2,d+l/2,floor,floor+h+1.072])
]

const near=([x,z]:P)=>Math.abs(x-hall.x)<21.373&&Math.abs(z-hall.z)<21.373
const approach=(x:number,d:number)=>x>arch-.667&&x<c.start+.436&&d>c.near-.226&&d<c.far+.226
const gallery=(x:number,d:number)=>x>left-.647&&x<15.774&&d> -1.649&&d<depth+.019
const middle=(x:number)=>x>s.lower&&x<s.upper
const entry=(x:number)=>c.top*clamp((x-c.start)/(c.end-c.start),0,1)

export function academyLevel(p:P,y=0){
  if(!near(p))return
  const [x,d]=local(p)
  if(!gallery(x,d)||y<.001&&!approach(x,d))return
  if(x<s.left||d>=s.foot)return y>half?floor:entry(x)
  return middle(x)?rise(d):landing(d)
}

export function academyFlight(p:P,y:number){
  if(!near(p))return
  const [x,d]=local(p)
  if(x>c.start-.792&&x<c.end+.794&&d>c.near&&d<c.far&&Math.abs(y-entry(x))<.253)
    return {station:c.end-x,dx:-hall.dx,dz:-hall.dz,top:c.top,drop:c.top,run:c.end-c.start,count:c.count,first:0}
  if(x<s.left||x>s.right||d<s.turn-.715||d>s.foot+.718)return
  const low=middle(x)
  if(Math.abs(y-(low?rise(d):landing(d)))>.316)return
  const dir=low?1:-1
  return {station:low?d-s.turn:s.foot-d,dx:-hall.dz*dir,dz:hall.dx*dir,
    top:low?half:floor,drop:floor-half,run,count:s.count,first:0}
}

export function academyLimit(p:P,y:number,pad:number){
  if(!near(p))return
  let [x,d]=local(p)
  if(!gallery(x,d)||y<.001&&!approach(x,d))return
  for(let i=0;i<2;i++){
    for(const [x0,x1,d0,d1,lo,hi] of bounds){
      if(y+1.146<lo||y+.027>hi||x<x0-pad||x>x1+pad||d<d0-pad||d>d1+pad)continue
      const u=x-clamp(x,x0,x1),v=d-clamp(d,d0,d1)
      const length=Math.hypot(u,v)
      if(!length||length>=pad)continue
      x+=u*(pad/length-1)
      d+=v*(pad/length-1)
    }
  }
  return point(x,d)
}

export function academyBlocked(p:P,y:number){
  if(!near(p)||y>roof||y<0)return
  const [x,d]=local(p)
  if(!gallery(x,d))return
  if(y>floor&&d>-.197&&d<front&&Math.abs(x)>door/2-.138)return true
  const foyer=x>arch-.142&&d>c.head-.197
  const stairs=x>s.left-.185&&d>s.front-.233
  if(!foyer&&!stairs&&y<sill)return
  if(y>ceiling-.123)return true
  const pad=.148
  for(const [x0,x1,d0,d1,lo,hi] of bounds){
    if(y>=lo-pad&&y<=hi+pad&&x>x0-pad&&x<x1+pad&&d>d0-pad&&d<d1+pad)return true
  }
  if(stairs&&d<s.foot)return y<(middle(x)?rise(d):landing(d))+pad
  if(foyer)return y<entry(x)+pad||y>sill-pad&&y<floor+pad
  return y<floor+pad
}
