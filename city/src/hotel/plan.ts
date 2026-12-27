import {salonBounds} from './salon-plan'
import type {District} from '../district'
import {look} from '../gates/site'
import {clamp,type P} from '../geometry'
import {axis,ceil,dining,first,floor,gate,key,local,plot,point,room,stair,vista,type Bound} from './site'

const {left,mid,right,front,foot,head,back}=stair
const h=first*.5
export const run=head-foot,count=11
const l=gate.x-gate.half,r=gate.x+gate.half
const near=room.door-room.w*.5,far=room.door+room.w*.5

// The street map has one outline. At street height, the arched passage
// leads to the first stair. On the second floor it opens the other way.
const footprint=[
  [plot[0],point(l,0),point(l,.431),point(room.left,.431),point(room.left,room.back),
    point(left,room.back),point(left,back),plot[8]],
  [plot[1],point(r,0),point(r,back),point(left,back),plot[8],plot[7],...plot.slice(3,7).reverse(),plot[2]],
  [point(mid-.071,foot),point(mid+.071,foot),point(mid+.071,head),point(mid-.071,head)]
]

const walls:Bound[]=[
  ...salonBounds,
  [r,26.8,0,gate.back,0,ceil],[l,r,gate.back,11,0,ceil],
  [l,r,0,.49,gate.head,ceil],
  [right,l,0,near,0,ceil],[right,l,far,11,0,ceil],
  [right,l,near,far,2.656,ceil],
  [left,right,0,front,0,ceil],[left,right,back,11,0,ceil],
  [left-1,left,0,back,0,floor-.2],
  [mid-.073,mid+.073,foot,head,0,floor+.976],
  [mid,right,foot,foot+.157,0,h+.183],
  [left,mid,foot-.047,foot+.086,floor-.106,floor+1.01],
  // Door and recess on the upper landing.
  [room.right,left,0,near,floor-.154,ceil],[room.right,left,far,back,floor-.154,ceil],
  [room.right,left,near,far,floor+2.628,ceil],
  [room.left-1,room.left,0,7,floor-.142,ceil],
  [room.left,room.right,0,room.front,floor-.14,ceil],
  [room.left,room.right,room.back,7,floor-.14,ceil],
  [9.871,11.02,.459,1.386,floor,9.183]
]

function here(p:P){
  if(p[0]<130||p[0]>157||p[1]< -52||p[1]> -14)return
  const q=local(p)
  if(q[0]<6.083||q[0]>r+.212||q[1]<0||q[1]>back+.159)return
  return q
}

export const station=(i:number,d:number)=>i%2?d-foot:head-d
export const elevation=(i:number,d:number)=>h*(i+1-clamp(station(i,d)/run,0,1))
function turn(x:number,d:number,y:number){
  const k=x<mid?0:1
  return y<elevation(k,d)+h?k:k+2
}
function level(p:P,y=0){
  const q=here(p)
  if(!q)return
  const [x,d]=q
  if(x>=right&&y<h)return 0
  if(d<=foot||x<left)return y<h?0:y<first+h?first:floor
  if(d>=head)return y<first?h:first+h
  return elevation(turn(x,d,y),d)
}
function flight(p:P,y:number){
  const q=here(p)
  if(!q)return
  const [x,d]=q
  if(x<=left||x>=right||d<foot-.701||d>head+.701)return
  const i=turn(x,d,y)
  if(Math.abs(elevation(i,d)-y)>.29)return
  const dir=i%2?1:-1
  return {station:station(i,d),dx:-axis.dz*dir,dz:axis.dx*dir,
    top:h*(i+1),drop:h,run,count,first:0}
}
function limit(p:P,y:number,pad:number){
  const q=here(p)
  if(!q)return
  let [x,d]=q
  if(y<h&&(x<left-.2||d<.72&&(x<l||x>r)))return
  for(let i=0;i<2;i++)for(const [a,b,u,v,lo,hi] of walls){
    if(y+1.18<lo||y+.027>hi||x<a-pad||x>b+pad||d<u-pad||d>v+pad)continue
    const dx=x-clamp(x,a,b),dz=d-clamp(d,u,v)
    const len=Math.hypot(dx,dz)
    if(len>=pad||!len)continue
    x+=dx*(pad/len-1)
    d+=dz*(pad/len-1)
  }
  return point(x,d)
}
function blocked(p:P,y:number){
  const q=here(p)
  if(!q)return
  const [x,d]=q
  if(y>=ceil-.142)return true
  const m=.146
  if(x<left&&y<floor-.14)return true
  for(const [a,b,u,v,lo,hi]of walls){
    if(y>lo-m&&y<hi+m&&x>a-m&&x<b+m&&d>u-m&&d<v+m)return true
  }
  if(x>right)return y>3.317||y<m
  if(x<left||d<=foot)return y<m||Math.abs(y-first)<.235||Math.abs(y-floor)<.235
  if(d>=head)return Math.abs(y-h)<.252||Math.abs(y-first-h)<.252
  const gap=y-elevation(x<mid?0:1,d)
  return gap>-.322&&gap<m||gap>first-.322&&gap<first+m
}

const street=point(gate.x-3.432,-8.163),entry=point(gate.x,-1.689)
const start=point((left+mid)/2,room.door),top=point((mid+right)/2,room.door)
const fold=[point((left+mid)/2,9.552),point((mid+right)/2,9.552),top]
const climb=[entry,point(gate.x,1.07),point(gate.x,room.door),start,...fold,start,...fold,
  point(16.492,room.door),dining]
const see=[dining,point(11.65,3.46),vista]
const [x,z]=point(18,3)
export const hotel:District={
  sites:[{name:'Hotel Royal',x,z,omit:[key],footprints:footprint}],
  visits:[
    look('Hotel Royal',street,point(gate.x,0),2.585,
      'After the fire of 1795 Heinrich Wilhelm Løbel had this hotel built on the corner of Fortunstræde. Step between the stone posts. The open door on your left leads up four flights to a room overlooking the canal.'),
    look('Salonen ved Stranden',dining,point(9.11,2.413),floor+1.41,
      'Rooms at the Royal looked out over one of the busiest waterways in Copenhagen. The hotel closed in 1876. The staircase, room and furnishings here are imagined.',floor),
    look('Udsigten fra Hotel Royal',vista,point(10.506,.244),floor+1.197,
      'Look past the masts to Højbro and the weigh house. Neubourg recorded the view later that summer. Press E to try a camera at the window, Space to expose a plate and C to compare it with the original.',floor),
    look('Galeaserne ved Højbro',[88,-22],[79,-14.274],1.512,
      'See the two masts of the little coaster nearest the bridge. Neubourg’s photograph from the hotel window shows boats moored side by side. The type and size of each vessel are estimates. Walk east along Ved Stranden to find the brass lettering over the gate.')
  ],
  passages:[climb,see],level,flight,limit,blocked
}
