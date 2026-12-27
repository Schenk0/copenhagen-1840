import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {propertyLines} from '../properties'

const key='Sankt Annæ Vester:17'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing house at Gothersgade 17')
export const [a,b,c,e]=parcel[1]
export const width=dist(a,b),axis=along(a,b)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5.641)
export const floor=.387,ceil=3.714
export const room={left:1.067,right:11.346,front:.429,back:6.802}
export const entry={x:width*.5,w:1.81,head:3.306,rail:2.894}
export const steps={start:.127,run:.831,count:3,half:1.113}
export const bays=[entry.x-2.946,entry.x+2.946],span=2.388,sill=1.046,shelf=1.112
export const counter={l:3.613,r:4.404,front:1.016,back:4.733,top:.946}
export const maker={x:3.373,d:2.524}
export const block={reach:.49,eye:counter.top+.368}
export const chair={x:9.176,d:4.83}
const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5

function rect(l:number,r:number,a:number,b:number){
  return [point(l,a),point(r,a),point(r,b),point(l,b)]
}
const footprints=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),
    point(right,back),point(right,front),point(r,front),point(r,0),b,c,e],
  rect(l,l+.096,.34,1.31),rect(r-.096,r,.34,1.31),
  rect(left,counter.r,front,counter.back),
  rect(right-.493,right,1.02,back),
  rect(left,right,back-.563,back),
  rect(chair.x-.406,chair.x+.406,chair.d-.43,chair.d+.494),
  ...bays.map(x=>rect(x-span*.5-.088,x+span*.5+.088,front,counter.front))
]
function local([x,z]:P):P{
  const u=x-axis.x,v=z-axis.z
  return [u*axis.dx+v*axis.dz,v*axis.dx-u*axis.dz]
}
function near([x,z]:P){
  return Math.abs(x-centre[0])<11&&Math.abs(z-centre[1])<11
}
function level(p:P){
  if(!near(p))return
  const [x,d]=local(p)
  if(d>=0&&d<=back&&x>left&&x<right)return floor
  if(d<0&&-d<steps.start+steps.run&&Math.abs(x-entry.x)<steps.half){
    return floor*clamp(1+(d+steps.start)/steps.run,0,1)
  }
}
function flight(p:P){
  if(!near(p))return
  const [x,d]=local(p)
  if(Math.abs(x-entry.x)>steps.half||d>.591||d< -steps.run-.728)return
  return {station:-d-steps.start,dx:axis.dz,dz:-axis.dx,top:floor,run:steps.run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  if(!near(p))return
  const [x,d]=local(p)
  if(d<-.159||d>back||x<=left||x>=right)return
  if(d<front+.11){
    if(Math.abs(x-entry.x)>entry.w*.5-.152||y>entry.rail-.145)return true
    return
  }
  if(y>ceil-.123||y<floor+.078||d>back-.684||x>right-.59||x<left+.552)return true
  // The lens may rise over the chair and till, but not cut through the maker.
  if(d>counter.front+.201&&y>floor+1.369){
    if(x>=chair.x-.62&&x<=chair.x+.62&&Math.abs(d-chair.d)<.629)return false
    if(x<counter.r+.094&&d<counter.back+.105&&
      (Math.hypot(x-maker.x,d-maker.d)>.478||y>floor+1.979))return false
  }
}

const workbench=point(5.862,2.079)
export const paryk:District={
  sites:[{name:'Bangs Parykmagerie',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Bangs Parykmagerie',[256.2,-508.45],point(entry.x,0),2.903,
      'A pair of gilt scissors hangs out over Gothersgade. Look either side of the door for the dressed heads. The 1840 directory lists Bang here at No. 17 as a master wigmaker and hairdresser.'),
    look('Ved Parykblokken',workbench,point(3.66,2.537),floor+1.348,
      'Watch the comb move down the loose locks. The wooden block holds the piece steady while the maker works. The room, its fittings and the people here are an interpretation.',floor)
  ],
  passages:[[point(entry.x,-2.104),point(entry.x,1.684),workbench]],
  level,flight,blocked
}
