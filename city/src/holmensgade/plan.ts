import type {District} from '../district'
import {look} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,plot]=numberedHouses[2087]
const [spice,west]=numberedHouses[2086]
const [corner,east]=numberedHouses[2085]
if(key!=='Øster:215'||spice!=='Øster:216'||corner!=='Øster:198')throw Error('Missing Laxegade plots')
export const [a,b,c,d]=plot
export const axis=along(a,b),width=dist(a,b),centre=axis.point(width*.5,-4)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const merchants={west:along(west[2],west[3]),east:along(east[0],east[1])}
export const floor=.381,ceiling=3.413
export const entry={x:1.425,w:1.397,head:2.964}
export const steps={start:-.551,end:.074}
export const room={left:.712,right:7.107,front:.362,back:6.617}
export const frame={x:4.795,d:2.703}
export const worker=point(frame.x,frame.d)

const {left,right,front,back}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
type Fitting=[u:number,v:number,p:number,q:number,h:number]
const fittings:Fitting[]=[
  [l-.049,l+.067,.078,1.595,2.142],
  [2.767,6.897,front,.841,.884],
  [left,1.247,2.992,5.388,1.979],
  [6.417,right,1.664,4.657,2.489],
  [2.932,6.891,5.684,back,1.413],
  [frame.x-.576,frame.x+.576,frame.d-1.178,frame.d+.347,1.649]
]
const footprints=[
  [a,point(l,0),point(l,front),point(left,front),point(left,back),d],
  [point(r,0),b,c,point(right,back),point(right,front),point(r,front)],
  [d,point(left,back),point(right,back),c],
  ...fittings.map(([u,v,p,q])=>[point(u,p),point(v,p),point(v,q),point(u,q)])
]
function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>10||Math.abs(b)>8)return
  const u=a*axis.dx+b*axis.dz,v=b*axis.dx-a*axis.dz
  if(u>left-.331&&u<right+.272&&v>steps.start-.602&&v<back+.276)return [u,v]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front&&x>l&&x<r)return floor*clamp((d-steps.start)/run,0,1)
  if(x>left&&x<right&&d>=front&&d<=back)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:2,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q||q[1]<-.086)return
  const [x,d]=q
  if(d<front+.127)return x<=l+.137||x>=r-.142||y>floor+1.983
  if(x<left+.129||x>right-.141||d>back-.142||y>ceiling-.146||y<floor+.11)return true
  for(const [a,b,z,v,top] of fittings){
    if(x>a-.142&&x<b+.142&&d>z-.142&&d<v+.142&&y<floor+top+.172)return true
  }
  return false
}

const street=point(-4.845,-7.524)
const hands=point(2.156,1.987),backdrop=point(2.849,4.237)
const outside=point(entry.x,-2.083),lobby=point(entry.x,1.414)
const boesen=point(14.947,-3.012)

export const holmensgade:District={
  sites:[{name:'Laxegade No. 215',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Laxegade No. 215',street,point(4.593,0),3.032,
      'Look for the cream stocking beside the door. The 1840 directory places M. H. Lund, a stocking manufacturer, here. Next door at No. 216, Hollensen offered goods from the East and West Indies.'),
    look('Ved Strømpestolen',hands,point(frame.x,frame.d-.371),floor+.814,
      'Follow the knitter’s feet. The outer treadles send a slider across the needles. The middle treadle closes their hooks. He draws the carriage towards him to slip the old loops over the new ones. We have imagined the workshop.',floor),
    look('Maskerne',backdrop,point(frame.x-.079,frame.d-.496),floor+.942,
      'Look between the man’s hands. The knitting comes off this kind of frame in a flat piece. A seam up the back will turn it into a stocking. Samples hang on the wooden forms by the window.',floor),
    look('Laxegade ved Holmensgade',boesen,merchants.east.point(5.22,0),3.093,
      'Count the seven sugarloaves hanging from the sign. We borrowed this grocer’s emblem from a model of another Copenhagen shop. The 1840 directory places Johannes Boesen here at No. 198 and Holmens Skole across the road at No. 199.')
  ],
  passages:[
    [street,outside,lobby,hands],
    [hands,point(2.786,3.257),backdrop],
    [outside,point(12.385,-2.417),boesen]
  ],
  level,flight,blocked
}
