import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,dist,type Frame,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,main]=numberedHouses[3498]
const [side,wing]=numberedHouses[3499]
if(key!=='Christianshavns Kvarter:186'||key!==side||main.length!==4||wing.length!==4)
  throw Error('Missing corner of Overgaden oven Vandet and Sophiegaden')

const [a,b,c,d]=main,[e,,g,corner]=wing
export const front=along(a,b),axis=along(e,d)
export const span=dist(a,b),width=dist(e,d)
// The rounded rear corner overlaps the neighbouring party wall by 3 cm.
const h=along(e,corner).point(dist(e,corner),.036)
export const point=(x:number,depth:number)=>axis.point(x,-depth)
export const pos=(x:number,y:number,depth:number)=>axis.pos(x,y,-depth)
// Both cadastral outlines change direction 24.47 m along the canal.
// Leave the narrow strip beyond the eleven bays for access to the yard.
export const length=24.47
const [x0,n0]=position(front,d),[x1,n1]=position(front,c)
const j=front.point(length,0),k=front.point(length,n0+(n1-n0)*(length-x0)/(x1-x0))
export const parcel={a,b,c,d,e,g,h,j,k}
export const bay=(i:number)=>length*.5+(i-5)*2.12
export const centre=front.point(length*.5,-4.922)
export const gate={x:(span+length)*.5,w:3.376}
export const desk=along(front.point(10.731,1.128),front.point(11.731,.884))
export const showman=desk.point(-.866,.271)
export const chair=along(front.point(14.019,.887),front.point(15.019,1.287))
export const shop=point(width*.5,4.87)
export const ceiling=3.274
export const room={left:.219,right:8.709,front:.358,back:9.676}
export const entry={x:width*.5,w:2.271,head:2.387,rise:.526}
export const bench={x:6.96,d:1.824,h:.807}
export const joiner=point(7.237,2.411)

function rect(f:Frame,l:number,r:number,a:number,b:number){
  return [f.point(l,a),f.point(r,a),f.point(r,b),f.point(l,b)]
}
const canal=[
  [a,j,k,d],
  ...[bay(3),bay(7)].map(x=>rect(front,x-.912,x+.912,0,1.692)),
  ...[bay(2),bay(5),bay(8)].map(x=>rect(front,x-.711,x+.711,0,.427)),
  rect(front,length,gate.x-gate.w/2,-1.909,.167),
  rect(front,gate.x+gate.w/2,span,-1.909,.167),
  rect(desk,-.64,.64,-.651,.561),rect(desk,-1.217,-.576,-.093,.69),
  rect(chair,-.332,.332,-.364,.326),
]
const {left,right,front:wall,back}=room,l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const [gx,gn]=position(axis,g),[hx,hn]=position(axis,h)
export const rear=(x:number)=>axis.point(x,hn+(gn-hn)*(x-hx)/(gx-hx))
type Block=[l:number,r:number,a:number,b:number,h:number]
const blocks:Block[]=[
  [l,l+.113,.164,1.362,entry.head],[r-.113,r,.164,1.362,entry.head],
  [l,l+.125,8.709,9.93,entry.head],[r-.125,r,8.709,9.93,entry.head],
  [5.733,8.251,1.437,2.211,bench.h+.106],[6.699,7.708,2.169,2.827,1.767],
  [right-.53,right,3.376,5.755,2.437],
  [right-.72,right,6.259,8.934,1.483],
  [left,.917,.867,3.527,2.312],
  [1.507,2.931,1.088,1.894,1.715],
  [left,1.093,4.237,6.177,1.981],
  [left,.976,7.421,back,2.439],
  [1.436,2.622,8.314,back,1.524],
  [5.982,7.729,9.03,back,1.789]
]
const workshop=[
  [e,point(l,0),point(l,wall),point(left,wall),point(left,back),point(l,back),rear(l),h],
  [d,point(r,0),point(r,wall),point(right,wall),point(right,back),point(r,back),rear(r),g],
  ...blocks.map(([a,b,u,v])=>rect(axis,a,b,-u,-v))
]

function blocked(p:P,y:number){
  if(Math.abs(p[0]-shop[0])>8.1||Math.abs(p[1]-shop[1])>8.1)return
  const [x,n]=position(axis,p),z=-n,m=.145
  if(x<0||x>width||z<-.106||z>10.142)return
  if(y>ceiling-m||y<.122||x<left+m||x>right-m)return true
  if(z<wall+m||z>back-m){
    if(x<l+m||x>r-m||y>entry.head-m)return true
  }
  return blocks.some(([a,b,u,v,h])=>x>a-m&&x<b+m&&z>u-m&&z<v+m&&y<h+m)
}

const view=front.point(29.799,11.979),show=front.point(11.797,4.82)
const lane=point(entry.x,-4.61),tools=point(4.787,3.555)
const [x,z]=centre
export const overgade:District={
  sites:[
    {name:'Steinfass’ Gaard',x,z,omit:[key],footprints:canal},
    {name:'Ihles Værksted',x:shop[0],z:shop[1],omit:[],footprints:workshop}
  ],
  visits:[
    look('Steinfass’ Gaard',view,front.point(14.561,0),6.562,
      'Two red doors, one house. Sterm’s 1841 plan marks 186 A and 186 B here. Follow the three middle windows up to the roof. A balcony with a wooden railing crowned those bays until 1804.'),
    look('W. F. Ihle · Snedkermester',show,desk.point(.681,.039),1.115,
      'Watch the star on the cabinet fold down to become a writing desk. The 1840 directory lists master joiner W. F. Ihle at No. 186. The cabinet and its demonstration are imagined. Round the corner into Sophiegaden to find the open workshop.'),
    look('Ved Høvlebænken',tools,point(6.896,2.033),1.124,
      'A shaving curls out of the plane with each forward stroke. Across the room, a bare chair frame matches the lyre back of the chair on the quay. Ihle owned this house. The workshop’s location and contents are uncertain.')
  ],
  passages:[
    [lane,point(entry.x,1.581),tools],
    [front.point(gate.x,4.887),front.point(gate.x,-11.866),front.point(14.012,-11.866),
      point(entry.x,12.238),point(entry.x,8.212),tools]
  ],
  blocked
}
