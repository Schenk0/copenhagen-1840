import type {District} from '../district'
import {entrance} from '../entrances'
import {look,position} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {propertyLines} from '../properties'

const lot='Frimands:68'
const parcel=propertyLines.find(([key])=>key===lot)
if(!parcel||parcel[1].length!==6)throw Error('Missing courtyard corner at Store Kjøbmagergade 68')
export const [a,b,c,notch,e,f]=parcel[1],axis=along(a,b)
export const width=dist(a,b),bay=width/5
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width/2,4.382)
export const floor=.344,ceiling=3.539
export const room={left:.356,right:9.685,front:.379,back:5.792}
export const entry={x:width/2,w:1.824,top:3.189,bar:2.791}
export const step={start:-.529,end:.067,count:2}
export const common=entrance(bay,5,4.5*bay,372,3.976,.976)!
export const shopWindows=[.5,1.5,3.5].map(i=>({x:i*bay,w:1.829,y:.942,h:2.247}))
export const visitor=point(3.604,-.737)
export const counter={left:3.658,right:9.487,front:3.724,back:4.326,h:.863}
export const theatre={x:6.183,w:1.67,d:3.806,back:4.261}
export const wheel={x:5.037,d:4.035,r:.128,y:1.143}
export const operator={x:4.751,d:4.583,turn:.274}

const {left,right,front,back}=room,l=entry.x-entry.w/2,r=entry.x+entry.w/2
const outline=[a,point(l,0),point(l,front),point(left,front),point(left,back),
  point(right,back),point(right,front),point(r,front),point(r,0),b,c,notch,e,f]
type Block=[l:number,r:number,a:number,b:number,h:number]
const solids:Block[]=[
  [l,l+.126,.206,1.136,entry.bar],[r-.126,r,.206,1.136,entry.bar],
  [left,l-.109,front,1.02,1.617],[r+.109,right,front,1.02,1.617],
  [left,.873,1.11,back,2.63],[right-.571,right,1.374,back,2.613],
  [.87,counter.left,5.082,back,2.663],
  [counter.left,counter.right,counter.front,counter.back,counter.h+.051],
  [counter.left,counter.left+.315,counter.back,back,1.036],
  [counter.left+.315,counter.right,back-.481,back,2.734],
  [theatre.x-theatre.w/2,theatre.x+theatre.w/2,theatre.d,theatre.back,2.153],
  [operator.x-.409,operator.x+.409,counter.back,operator.d+.382,1.822]
]
function rect(x:number,u:number,d:number,v:number){
  return [point(x,d),point(u,d),point(u,v),point(x,v)]
}
const footprints=[
  outline,rect(common.x-common.width,common.x+common.width,-.31-.258*(common.steps-1),0),
  ...solids.map(([x,u,d,v])=>rect(x,u,d,v))
]
function local(p:P){
  if(Math.abs(p[0]-centre[0])>9||Math.abs(p[1]-centre[1])>9)return
  const [x,n]=position(axis,p)
  if(x>left-.274&&x<right+.216&&n> -back-.233&&n<1.17)return [x,-n] as const
}
const run=step.end-step.start
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front){
    if(d>step.start&&x>l&&x<r)return floor*clamp((d-step.start)/run,0,1)
  }else if(d<back&&x>left&&x<right)return floor
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q[1]<-.086)return
  const [x,d]=q,pad=.138
  if(d<front+pad)return x<l+pad||x>r-pad||y>entry.bar-pad
  if(x<left+pad||x>right-pad||d>back-pad||y<floor+.093||y>ceiling-pad)return true
  return solids.some(([a,b,u,v,h])=>x>a-pad&&x<b+pad&&d>u-pad&&d<v+pad&&y<floor+h+pad)
}

const street=point(5.994,-5.948),show=point(5.91,1.829),chart=point(2.659,2.88)
const approach=[street,point(entry.x,-2.405),point(entry.x,-.783),point(entry.x,1.45),show]
export const frimand:District={
  sites:[{name:'Store Kjøbmagergade No. 68',x:centre[0],z:centre[1],omit:[lot],footprints}],
  visits:[
    look('C. A. Blankensteiner',street,point(6.285,0),3.126,
      'Look for the little ship above the door at No. 68. C. A. Blankensteiner sold prints, fancy goods and charts here. As a young man Hans Christian Andersen came to buy doll faces and pictures.'),
    look('Dukketeatret',show,point(5.901,3.94),floor+1.42,
      'A cardboard ship passes between five ranks of waves. A French toy theatre of 1836 used runners like these. This little voyage on the Sound and the demonstration are imagined.',floor),
    look('Søkaarter',chart,point(2.778,5.339),floor+1.717,
      'Follow the coast on the chart. In September 1839 the booksellers’ association admitted Blankensteiner to trade in maps, sea charts and nautical literature.',floor)
  ],
  passages:[approach,[...approach,point(3.109,2.453),chart]],
  level,blocked,
  flight(p){
    const q=local(p)
    if(!q||q[0]<l||q[0]>r||q[1]>step.end+.619)return
    return {station:step.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:step.count,first:0}
  }
}
