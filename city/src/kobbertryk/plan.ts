import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {propertyLines} from '../properties'

const key='Købmager:130'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==4)throw Error('Missing house on Myntergade')
const [a,b,c,e]=parcel[1]
export const plot={a,b,c,e}
export const axis=along(a,b),rear=along(c,e)
export const width=dist(a,b),span=dist(c,e)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5.88)

export const floor=1.092,ceil=4.254
export const room={left:.386,right:7.516,front:.421,back:11.327}
export const entry={x:1.034,w:1.328,head:3.786}
export const steps={start:-.867,end:.699,count:6}
export const press={x:5.054,d:4.503}
export const bench={x:5.212,d:8.983,w:2.735,span:1.029,y:floor+.914}
export const workerD=bench.d+.843
export const worker=point(bench.x,workerD)

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
const cabinet=6.982
type Block=[l:number,r:number,a:number,b:number,top:number]
// Clear a path around both ends of the moving press bed. The drawers
// stop low enough to let the camera see over them towards the casements.
const furnishings:Block[]=[
  [2.171,7.452,front,1.138,.825],
  [left,1.138,3.126,6.83,1.035],
  [left,1.003,7.789,10.869,2.38],
  [cabinet,right,2.178,7.657,2.43],
  [press.x-1.156,press.x+1.156,press.d-.601,press.d+.601,1.563],
  [press.x-.669,press.x+.669,press.d-1.504,press.d-.576,1.796],
  [bench.x-bench.w*.5,bench.x+bench.w*.5,bench.d-bench.span*.5,bench.d+bench.span*.5,1.024],
  [bench.x-.411,bench.x+.411,bench.d+.51,bench.d+1.251,1.772],
  [6.688,right,9.779,back,1.204]
]
function rect(l:number,r:number,a:number,b:number){
  return [point(l,a),point(r,a),point(r,b),point(l,b)]
}
const footprints=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),e],
  [b,c,point(right,back),point(right,front),point(r,front),point(r,0)],
  [e,c,point(right,back),point(left,back)],
  rect(l,l+.085,steps.start+.065,2.016),rect(r-.092,r,steps.start+.065,steps.end+.013),
  ...furnishings.map(([l,r,a,b])=>rect(l,r,a,b))
]
function local([x,z]:P):P|undefined{
  const u=x-axis.x,v=z-axis.z
  if(Math.abs(u)>15||Math.abs(v)>10)return
  const p=u*axis.dx+v*axis.dz,d=v*axis.dx-u*axis.dz
  if(p<0||p>width||d<steps.start-.77||d>back+.271)return
  return [p,d]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<steps.end&&Math.abs(x-entry.x)<entry.w*.5){
    return floor*clamp((d-steps.start)/run,0,1)
  }
  if(d>0&&d<=back&&x>left&&x<right)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||Math.abs(q[0]-entry.x)>entry.w*.5||q[1]>steps.end+.816)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<-.106)return
  if(d<steps.end+.139&&Math.abs(x-entry.x)<entry.w*.5-.13)return y>floor+2.015
  if(d<front+.128||d>back-.142||x<left+.156||x>right-.139||y>ceil-.153||y<floor+.123)return true
  if(x<left+.258&&d<2.113)return true
  for(const [l,r,a,b,top] of furnishings){
    if(x>l-.157&&x<r+.157&&d>a-.157&&d<b+.157)return y<=floor+top+.152
  }
}

const entrance=[point(entry.x,-2.163),point(entry.x,1.347),point(1.397,2.29)]
const atPress=point(2.786,2.981),atTable=point(3.393,7.309)
export const kobbertryk:District={
  sites:[{name:'Myntergade No. 130',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Madame Baagøes Kobbertrykkerie',point(1.618,-6.634),point(3.309,0),2.403,
      'The city directory names Madame Fr. Baagøe as the keeper of a copperplate printing house at Myntergade 130. The old house still stands. Step in beside the window of coloured prints.'),
    look('Kobberpressen',atPress,point(press.x,press.d-.978),floor+1.091,
      'A copperplate holds its ink in the engraved lines. The roller bears down on a thick blanket, pressing the damp paper deep into the plate. The wheel, workshop and printers here are a reconstruction.',floor),
    look('Flora Danica',atTable,point(bench.x,bench.d),floor+1.101,
      'The colour came after the printing. These botanical plates come from Flora Danica, a work to which the engraver Peder Hansen Baagøe contributed. The sheets in this room are a tribute to his trade. We do not know which jobs the shop took that day.',floor)
  ],
  passages:[
    [...entrance,atPress],
    [...entrance,atPress,point(2.509,5.62),atTable]
  ],
  level,flight,blocked
}
