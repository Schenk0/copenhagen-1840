import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

function parcel(i:number,n:number){
  const [key,shape]=numberedHouses[i]
  if(key!=='Nørre:'+n)throw Error('Missing house on Sankt Peders Stræde')
  return shape
}

const [a,b,c,d,e,f]=parcel(304,119)
const [p,q,r,,s]=parcel(408,142)
export const west=[p,q,r,...parcel(409,142).slice(1),s]
export const east=parcel(1190,143)
export const axis=along(a,b)
export const point=(u:number,d:number)=>axis.point(u,-d)
export const floor=.361,ceiling=3.575
const stop=14.378
const l=point(stop,0),m=along(b,c).point(1.742,0)
export const outline=[a,l,m,c,d,e,f]
export const entry=along(l,m),span=dist(l,m),half=.721
export const centre=point(10.764,2.638)
export const counter={left:6.37,right:12.467,front:2.543,back:3.32,top:.956}
export const scales={x:10.576,d:2.974}
export const worker=point(10.572,3.588)
export const room={left:6.162,right:15.527,front:.343,back:5.023}

const step=.305,run=step*2,lip=.104
export const tread={step,run,lip}
const at=(x:number,n:number)=>entry.point(span*.5+x,n)
const {left,right,front,back}=room
type Fitting=[u:number,v:number,p:number,q:number,h:number]
const stock:Fitting[]=[
  [left,6.853,front,back,2.511],
  [6.79,11.337,front,.758,.947],
  [counter.left,counter.right,counter.front,back,1.796],
  [11.871,14.864,4.379,back,2.657],
  [14.829,right,3.683,back,1.321]
]
const outer=at(-half,0),other=at(half,0)
const footprints=[
  [a,l,outer,at(-half,-front),point(left,front),point(left,back),d,e,f],
  [other,m,c,point(right,back),point(right,2.011),at(half,-front)],
  [c,d,point(left,back),point(right,back)],
  ...stock.map(([u,v,z,k])=>[point(u,z),point(v,z),point(v,k),point(u,k)])
]

function local(p:P){
  if(Math.abs(p[0]-centre[0])>9||Math.abs(p[1]-centre[1])>9)return
  const [x,n]=position(axis,p),[u,v]=position(entry,p)
  return {x,d:-n,u:u-span*.5,v}
}
function level(p:P){
  const z=local(p)
  if(!z)return
  const {x,d,u,v}=z
  if(v>=-front-.14&&Math.abs(u)<half&&v<run+lip+.3)return floor*clamp((run+lip-v)/run,0,1)
  if(v<=0&&x>left&&x<right&&d>=front&&d<=back)return floor
}
function flight(p:P){
  const z=local(p)
  if(!z||Math.abs(z.u)>half||z.v>run+lip+.62||z.v<lip-.62)return
  return {station:z.v-lip,dx:entry.dz,dz:-entry.dx,top:floor,run,drop:floor,count:2,first:0}
}
function blocked(p:P,y:number){
  const z=local(p)
  if(!z||z.v>.037||z.x<left-.37||z.x>right+.501||z.d<-.099||z.d>back+.392)return
  const {x,d,u,v}=z
  if(v>-.497)return Math.abs(u)>half-.142||y>=floor+2.276
  if(x<=left+.132||x>=right-.131||d<=front+.127||d>=back-.133||y<floor+.123||y>=ceiling-.112)return true
  for(const [a,b,c,k,h] of stock){
    if(x>a-.136&&x<b+.136&&d>c-.138&&d<k+.137&&y<floor+h+.153)return true
  }
  return false
}

const crossroads=point(18.631,6.574),blue=point(11.256,-2.945)
const street=point(22.191,-5.986),doorstep=at(0,1.861),inside=at(0,-1.647)
const walkIn=point(12.708,1.75),weighing=point(9.891,1.265),corner=point(13.534,3.546)
export const teglgaard:District={
  sites:[
    {name:'Husene ved Teglgaardsstræde',x:-644,z:-146,omit:['Nørre:142','Nørre:143'],footprints:[west,east]},
    {name:'St. Pedersstræde No. 119',x:centre[0],z:centre[1],omit:['Nørre:119'],footprints}
  ],
  visits:[
    look('Teglgaardsstræde',crossroads,point(18.009,-10.217),5.242,
      'Look across St. Pedersstræde. The grocer August Anton Herrested had both corner houses built after the fire of 1795. Count four storeys and two chimneys on the left. The house opposite rises just three storeys.'),
    look('Det blaa Hjørne',blue,point(23.805,-9.207),6.894,
      'Follow the blue limewash round the clipped corner. Above the small shop a curved pediment shelters a medallion. The original carriage entrance had a straight lintel. The arch came later.'),
    look('St. Pedersstræde No. 119',street,point(13.919,.791),2.946,
      'Three carved sugar loaves mark the shop. The door cuts across the corner, between seven window bays on St. Pedersstræde and a single bay on Lille Larsbjørnsstræde. The directory for 1840 lists two grocers at No. 119, M. P. Brock and J. O. Svendsen.'),
    look('Paa Vægten',weighing,point(scales.x,scales.d),floor+1.317,
      'Watch the two pans settle. The grocer weighs coffee against a brass weight. Through Copenhagen’s port came goods from far beyond Denmark. The shop fittings, figure and transaction here are imagined.',floor),
    look('Udsigt fra Urteboden',corner,point(10.564,2.437),floor+1.328,
      'The white cones in blue wrappers are refined sugar. A grocer would break off a piece for a customer. Enslaved people in the Danish West Indies grew and cut sugar cane for Copenhagen’s refineries.',floor)
  ],
  passages:[
    [crossroads,point(18.191,-1.859),blue,street],
    [street,doorstep,inside,walkIn,weighing],
    [weighing,walkIn,point(13.483,2.434),corner]
  ],
  level,flight,blocked
}
