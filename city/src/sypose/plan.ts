import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {propertyLines} from '../properties'

export const key='Købmager:313'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing corner of Peder Madsens Gang')
const [a,b,c,e]=parcel[1]
export const plot={a,b,c,e}
export const axis=along(a,b),lane=along(b,c)
export const width=dist(a,b),length=dist(b,c)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(5.18,5.19)
export const floor=.347,ceiling=3.106
export const entry={x:8.858,w:1.324,head:2.983}
export const steps={start:-.553,end:.049,count:2}
export const room={left:3.532,front:.346,back:6.293,side:.336}
export const needlework={x:9.172,d:3.554}
export const table={x:8.885,d:2.539,w:1.219,h:.775,span:.658}

const {left,front,back,side}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
// Pistolstræde meets the front at a slightly acute angle.
const slant=lane.dx*axis.dx+lane.dz*axis.dz
const alongLane=Math.sqrt(1-slant*slant)
export const right=(d:number)=>width+(slant*d-side)/alongLane
export const wallEnd=(d:number)=>(d-slant*side)/alongLane

// Heights let the camera pass over the furniture, but not the seated figure.
type Solid=[l:number,r:number,a:number,b:number,h:number]
const solids:Solid[]=[
  [r-.099,r+.032,steps.end,1.681,2.246],
  [left,4.114,1.517,3.376,1.772],
  [4.227,5.74,front,1.198,.867],
  [3.864,4.879,5.247,back,2.491],
  [6.409,8.663,5.412,back,1.078],
  [9.476,9.979,4.478,5.888,.783],
  [table.x-table.w*.5,table.x+table.w*.5,table.d-table.span*.5,table.d+table.span*.5,table.h+.159],
  [8.469,9.609,3.039,4.047,1.396]
]
const footprints=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),e],
  [point(r,0),b,c,point(right(back),back),point(right(front),front),point(r,front)],
  [e,point(left,back),point(right(back),back),c],
  ...solids.map(([x,u,z,v])=>[point(x,z),point(u,z),point(u,v),point(x,v)])
]

function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>10||Math.abs(b)>14)return
  const p=a*axis.dx+b*axis.dz,d=b*axis.dx-a*axis.dz
  if(p>left-.28&&p<right(d)+side+.086&&d>steps.start-.648&&d<back+.28)return [p,d]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front&&x>l&&x<r)return floor*clamp((d-steps.start)/run,0,1)
  if(x>left&&x<right(d)&&d>=front&&d<=back)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q[1]<-.093)return
  const [x,d]=q
  if(d<front+.129)return x<=l+.137||x>=r-.142||y>floor+1.986
  if(x<left+.129||x>right(d)-.16||d>back-.142||y>ceiling-.146||y<floor+.11)return true
  for(const [a,b,z,v,top] of solids){
    if(x>a-.142&&x<b+.142&&d>z-.142&&d<v+.142&&y<floor+top+.172)return true
  }
}

const door=point(entry.x,1.412),atTable=point(6.638,2.435)
export const sypose:District={
  sites:[{name:'Peder Madsens Gang No. 313',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Peder Madsens Gang No. 313',point(7.826,-2.836),point(8.512,0),1.676,
      'A notice in this morning’s paper offers a reward for a blue sewing bag lost at Charlottenlund. The finder is asked to bring it to the ground floor at the corner of Peder Madsens Gang and Pistolstræde.'),
    look('Ved Sybordet',atTable,point(8.995,3.487),floor+1.049,
      'Light reaches this corner from two sides. The sewing table, the woman at work and the room around her are imagined. The notice gives an address but leaves us wondering who lost the bag and whether anyone ever brought it back.',floor)
  ],
  passages:[[point(entry.x,-1.767),door,point(7.424,1.65),atTable]],
  level,flight,blocked
}
