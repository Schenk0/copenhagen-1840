import type {District} from '../district'
import {entrance} from '../entrances'
import {look} from '../gates/site'
import {along,clamp,dist,type P,type V} from '../geometry'
import {axis as tower,clockDepth,watch} from '../nikolaj/site'
import {propertyLines} from '../properties'

const key='Købmager:46'
const parcel=propertyLines.find(([name])=>name===key)
if(!parcel||parcel[1].length!==6)throw Error('Missing courtyard return at Silkegade 46')
export const [a,b,c,jog,elbow,e]=parcel[1]
export const width=dist(a,b),bay=width/10,axis=along(a,b)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5.752)
export const floor=.34,ceiling=3.466
export const room={left:7.544,right:17.884,front:.374,back:5.76}
export const test={left:5.356,right:11.948,front:5.962,back:11.296}
export const entry={x:bay*4.5,w:1.425,rail:2.683,head:3.102}
export const steps={start:-.542,end:.048,count:2}
export const opening={l:8.767,r:11.175,head:2.924}
export const bench={l:12.894,r:13.996,a:1.163,b:4.768,top:.942}
export const worker={x:14.251,d:2.827}
export const stand={x:7.12,d:10.458,w:1.163,span:1.279,top:.879}

// Keep the common door and its old three-step footprint when the
// procedural street house gives way to the cut-through plan.
export const common=entrance(bay,10,bay*.5,527,3.749,.593)!
const stoop=.31+.258*(common.steps-1)

// The clock is just visible between a roof ridge and a flue in the yards.
// Derive the glass, the view and the mounting from one optical axis.
const eye=pos(stand.x,floor+1.62,9.6)
const target=tower.pos(0,watch-1.213,clockDepth+.18)
const length=Math.hypot(target[0]-eye[0],target[1]-eye[1],target[2]-eye[2])
export function tubeAt(m:number):V{
  const k=m/length
  return [eye[0]+(target[0]-eye[0])*k,eye[1]+(target[1]-eye[1])*k,eye[2]+(target[2]-eye[2])*k]
}
export const telescope={eye,target,camera:tubeAt(1.838),stop:point(8.421,8.973)}

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5,run=steps.end-steps.start
const outline=[
  a,point(l,0),point(l,front),point(left,front),point(left,back),
  point(opening.l,back),point(opening.l,test.front),point(test.left,test.front),
  point(test.left,test.back),point(test.right,test.back),point(test.right,test.front),
  point(opening.r,test.front),point(opening.r,back),point(right,back),point(right,front),
  point(r,front),point(r,0),b,c,jog,elbow,e
]
type Block=[l:number,r:number,a:number,b:number,h:number]
const solids:Block[]=[
  [l,l+.098,.243,1.005,2.351],[r-.098,r,.243,1.005,2.351],
  [left,9.987,front,1.034,1.532],[12.839,right,front,1.117,1.681],
  [left,8.694,2.117,4.244,2.106],
  [bench.l,bench.r,bench.a,bench.b,1.523],
  [bench.r,worker.x+.418,worker.d-.48,worker.d+.48,1.849],
  [right-.53,right,1.582,back,2.59],[12.057,16.928,back-.506,back,2.59],
  [test.left,test.left+.533,6.557,9.876,1.51],
  [test.right-.907,test.right,7.357,10.82,1.48],
  [stand.x-stand.w*.5,stand.x+stand.w*.5,stand.d-stand.span*.5,stand.d+stand.span*.5,1.881],
  [stand.x-.114,stand.x+.114,9.594,stand.d,1.82]
]
function rect(x:number,u:number,d:number,v:number){
  return [point(x,d),point(u,d),point(u,v),point(x,v)]
}
const footprints=[
  outline,rect(common.x-common.width,common.x+common.width,-stoop,0),
  ...solids.map(([x,u,d,v])=>rect(x,u,d,v))
]
function local([x,z]:P):P|undefined{
  if(Math.abs(x-centre[0])>11||Math.abs(z-centre[1])>11)return
  const u=x-a[0],v=z-a[1]
  const p=u*axis.dx+v*axis.dz,d=v*axis.dx-u*axis.dz
  if(p>test.left-.3&&p<right+.3&&d>steps.start-.658&&d<test.back+.291)return [p,d]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front){
    if(d>steps.start&&x>l&&x<r)return floor*clamp((d-steps.start)/run,0,1)
    return
  }
  if(d<=back)return x>left&&x<right?floor:undefined
  if(d<test.front)return x>opening.l&&x<opening.r?floor:undefined
  if(d<=test.back&&x>test.left&&x<test.right)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q[1]<-.086)return
  const [x,d]=q,pad=.151
  if(d<front+pad)return x<l+pad||x>r-pad||y>entry.rail-pad
  if(y>ceiling-pad||y<floor+.099)return true
  if(d<back-pad){
    if(x<left+pad||x>right-pad)return true
  }else if(d<test.front+pad){
    if(x<opening.l+pad||x>opening.r-pad||y>opening.head-pad)return true
  }else if(x<test.left+pad||x>test.right-pad||d>test.back-pad)return true
  for(const [a,b,u,v,h] of solids){
    if(x>a-pad&&x<b+pad&&d>u-pad&&d<v+pad&&y<floor+h+pad)return true
  }
  return false
}

const approach=[point(entry.x,-2.047),point(entry.x,1.579)]
const atBench=point(11.419,2.297)
export const optik:District={
  sites:[{name:'Silkegade No. 46',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Silkegade No. 46',point(width*.5,-3.551),point(12.316,0),2.047,
      'Look for the gilt spectacles. The 1840 directory lists instrument makers Chr. Smidt and P. Hansen here alongside master shoemaker L. Petersen.'),
    look('Smidt & Hansens Værksted',atBench,point(13.719,2.924),floor+1.273,
      'Watch the maker lift a lens to the light. Peder Hansen ground over a thousand telescope lenses. He spent about three months dividing a brass wheel into 2,160 equal parts to mark sextants and octants.',floor),
    look('Kikkerten i Silkegade',telescope.stop,point(stand.x,10.299),floor+1.605,
      'Look through the telescope at St. Nicolai’s clock, 154 metres away. Move the mouse to aim and scroll to zoom. The firm packed minerals for Sorø in 1838–40. The view and the open tray are imagined.',floor)
  ],
  passages:[
    [...approach,atBench],
    [...approach,atBench,point(9.985,4.826),point(9.985,6.788),telescope.stop]
  ],
  level,flight,blocked
}
