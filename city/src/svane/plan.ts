import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,frame,type P} from '../geometry'
import {propertyLines} from '../properties'

const key='Købmager:71'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing Svane-Apotheket house')
const [a,b,c,e]=parcel[1]
export const plot={a,b,c,e}
const line=along(e,a)
// The generic wing ends before the two passages. Centre the shop on
// the entire frontage, from the party wall of 72 to the return of 70.
export const axis=frame(line.point(-1.34,0),line.dx,line.dz)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const floor=.402,ceil=3.993
export const room={left:2.592,right:9.301,front:.442,back:8.274}
export const entry={x:6.214,w:1.652,head:3.453}
export const counter={l:3.64,r:8.858,n:-6.01,d:.827,y:floor+.978}
// Offsets are measured in the worker's coordinates, facing the street.
export const bowl={x:6.769,d:6.185,offset:-.059,reach:.486}
export const steps={start:.137,run:.786,count:3,half:1.144}
export const depth=9.708
export const street={l:-1.343,r:13.763}
export const streetWidth=street.r-street.l
export const centre=point(entry.x,depth*.5)

// x and w at the street, then at the exit under the back wall. Both
// vaults skew along the original alley lines, at slightly different angles.
// Leave a full pier against No. 70, including its projecting sills.
export const lane={x:12.553,w:2.015,end:11.623,span:1.863}
export const continuation:P[]=[[282.4083,-301.958],[270.96,-332.23]]
export const yard={x:.031,w:2.344,end:-.878,span:2.074}
export const gates=[lane,yard]
export const spring=2.718,rise=.873
export type Gate=typeof lane
export function archAt(g:Gate,d:number){
  const t=d/depth
  return {x:g.x+(g.end-g.x)*t,w:g.w+(g.span-g.w)*t}
}
export function local([x,z]:P):P{
  const a=x-axis.x,b=z-axis.z
  return [a*axis.dx+b*axis.dz,b*axis.dx-a*axis.dz]
}
export function archHeight(x:number,d:number){
  const gate=x<room.left?yard:lane
  const p=archAt(gate,d),t=2*(x-p.x)/p.w
  if(Math.abs(t)<=1)return spring+rise*Math.sqrt(1-t*t)
}

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const cash=-counter.n-counter.d*.5
function rect(l:number,r:number,a:number,b:number){
  return [point(l,a),point(r,a),point(r,b),point(l,b)]
}
const footprints=[
  [point(yard.x+yard.w*.5,0),point(l,0),point(l,front),point(left,front),
    point(left,back),point(right,back),point(right,front),point(r,front),point(r,0),
    point(lane.x-lane.w*.5,0),point(lane.end-lane.span*.5,depth),b,c,point(yard.end+yard.span*.5,depth)],
  [point(street.l,0),point(yard.x-yard.w*.5,0),point(yard.end-yard.span*.5,depth),point(-2.033,depth)],
  [point(lane.x+lane.w*.5,0),point(street.r,0),point(12.761,depth),point(lane.end+lane.span*.5,depth)],
  rect(l,l+.096,.372,1.256),rect(r-.096,r,.372,1.256),
  rect(left,3.03,front,2.224),rect(left,left+.41,2.224,back),
  rect(right-.41,right,2.224,back),rect(left,right,back-.501,back),
  // Include the lifting board across the staff opening.
  rect(left+.41,right-.41,cash,-counter.n+counter.d*.5)
]

function near([x,z]:P){
  return Math.abs(x-centre[0])<13&&Math.abs(z-centre[1])<13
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
  if(d>.59||d< -steps.run-.728||Math.abs(x-entry.x)>steps.half)return
  return {station:-d-steps.start,dx:axis.dz,dz:-axis.dx,top:floor,run:steps.run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  if(!near(p))return
  const [x,d]=local(p)
  if(d<-.102||d>depth)return
  if(x<=left||x>=right){
    const high=archHeight(x,d)
    if(high!==undefined&&y>=high-.132)return true
    return
  }
  if(d<=front+.114){
    if(Math.abs(x-entry.x)>entry.w*.5-.132||y>entry.head-.718)return true
    return
  }
  if(d>=back-.595||y>=ceil-.128||y<=floor+.061)return true
  if(x<3.19||x>right-.558&&d>2.067)return true
  // Let the lens look over the counter while the walker stays outside.
  if(d>cash-.137&&y>counter.y+.159)return false
}

const streetView=point(7.721,-7.615),orders=point(entry.x,4.27)
const entrance=[point(entry.x,-2.083),point(entry.x,1.741),orders]

export const svane:District={
  sites:[{name:'Svane-Apotheket',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Svane-Apotheket',streetView,point(entry.x,0),4.661,
      'Look for the gilded swan between the two arches. The one to the left leads into Peder Madsens Gang. The drain runs down the middle of the lane, leaving a narrow strip for feet on either side.'),
    look('Ved Recepturen',orders,point(bowl.x,bowl.d),floor+1.173,
      'The 1840 directory lists the apothecary’s widow H. Baagøe here at Østergade 71. The shop fittings, the worker with the pestle and the waiting customer are imagined.',floor)
  ],
  passages:[entrance,[point(lane.x,-1.88),...continuation],
    [point(yard.x,-1.874),point(yard.end,depth),point(-1.154,12.309)]],
  level,flight,blocked
}
