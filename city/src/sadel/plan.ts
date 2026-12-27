import {frontage,gateways} from '../backyards/layout'
import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [address,outline,seed]=numberedHouses[383]
const opening=gateways.get(seed)
if(address!=='Snarens:145'||outline.length!==4||!opening)throw Error('Missing Hyskenstræde passage')
export const key=address
const [a,b,c,e]=outline
export const plot={a,b,c,e}
export const axis=along(a,b),rear=along(c,e)
export const width=dist(a,b),span=dist(c,e)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const pos=(x:number,y:number,d:number)=>axis.pos(x,y,-d)
export const centre=point(width*.5,5.967)

// Keep the two original, slightly splayed foundations either side of the port.
const [pier,[start,,,end]]=frontage(seed,outline)
export const gate={x:opening.x,back:span-opening.rear,half:opening.half,spring:2.916,rise:.519}
const mouth=point(gate.x,0),exit=rear.point(gate.back,0)
export const depth=dist(mouth,exit)
export const floor=.519,ceiling=3.593
export const room={left:2.605,right:10.144,front:.395,back:11.54,partition:6.055,return:7.092,gap:5.123}
export const screenRail=floor+2.515
export const entry={x:width*.5,w:1.352,head:3.162,rail:floor+2.203}
export const steps={start:-.56,end:.262,count:3}
export const bench={x:8.327,d:.878,w:3.146,span:.756,h:.849}
export const cutting={x:4.503,d:10.693,w:2.965,span:1.018,h:.88}
export const worker=point(8.236,2.451)
// In the seated figure's frame, positive depth runs out between his knees.
export const stool=along(worker,point(7.708,3.3))
export const display={x:3.163,d:.915,angle:.113,h:1.174}
export const stands=[{x:4.188,d:4.135,angle:.176,h:.841},{x:5.421,d:4.317,angle:-.152,h:.995}]

const {left,right,front,back,partition,return:side,gap}=room
const l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
type Block=[l:number,r:number,a:number,b:number,h:number]
function table({x,d,w,span,h}:typeof bench,extra:number):Block{
  return [x-w*.5,x+w*.5,d-span*.5,d+span*.5,h+extra]
}
// Heights are above the boards. The lens can look over a saddle or a
// cutting table but must stay on the near side of the glazed screen.
const blocks:Block[]=[
  [l-.056,l+.101,.244,1.583,2.203],
  [left,gap,partition-.066,partition+.066,ceiling-floor],
  [left,3.037,1.862,5.374,2.346],
  [right-.392,right,1.558,5.061,2.391],
  [7.417,10.101,5.353,partition,2.512],
  [7.535,8.678,1.838,2.916,1.407],
  table(bench,.275),table(cutting,.237),
  [left,3.231,6.693,9.463,2.151],
  ...[display,...stands].map(({x,d,h}):Block=>[x-.476,x+.476,d-.376,d+.376,h+.243])
]
function rect(x:number,u:number,d:number,v:number){
  return [point(x,d),point(u,d),point(u,v),point(x,v)]
}
const footprints=[
  pier,
  [start,point(l,0),point(l,front),point(left,front),point(left,back),end],
  [point(r,0),b,c,end,point(left,back),point(side,back),point(side,partition),
    point(right,partition),point(right,front),point(r,front)],
  rect(l-.049,l+.029,steps.start+.012,front),rect(r-.029,r+.049,steps.start+.012,front),
  ...blocks.map(([x,u,d,v])=>rect(x,u,d,v))
]
function local(p:P){
  if(Math.abs(p[0]-centre[0])>11||Math.abs(p[1]-centre[1])>11)return
  const [x,n]=position(axis,p)
  if(x<0||x>width+.05||n>1.41||n< -depth-.1)return
  return [x,-n] as const
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<front){
    if(x>l&&x<r&&d>=steps.start)return floor*clamp((d-steps.start)/run,0,1)
  }else if(d<=back&&x>left&&x<(d<partition?right:side))return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.8)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:steps.count,first:0}
}
function blocked(p:P,y:number){
  const q=local(p)
  if(!q)return
  const [x,d]=q
  if(d<-.138){
    if(x>2.546&&x<3.968&&d>-.506&&y>1.039&&y<2.694)return true
    if(x>5.941&&x<6.892&&d> -1.279&&y>2.057&&y<3.608)return true
    return
  }
  if(x<left){
    if(Math.abs(x-gate.x)<gate.half+.14&&y>gate.spring-.162)return true
    return
  }
  // The shortened shoulder camera rises as it approaches a cross rail.
  if(d<front+.139)return x<l+.184||x>r-.149||y>entry.rail-.383
  if(y>ceiling-.362||y<floor+.126||x<left+.162||x>right-.156||d>back-.144)return true
  if(d>partition-.173&&x>side-.161)return true
  if(Math.abs(d-partition)<.269&&y>screenRail-.508)return true
  for(const [a,b,u,v,h] of blocks){
    if(x>a-.17&&x<b+.17&&d>u-.17&&d<v+.17)return y<floor+h+.17
  }
}

const street=point(entry.x,-2.841),inside=point(6.036,1.782)
export const sadel:District={
  sites:[{name:'Hyskenstræde 145',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Hyskenstræde 145',street,point(entry.x,0),2.203,
      'A beaded purse was lost at Frederiksberg and a boy’s cap by Nørrefælled. This morning’s paper offers a reward for their return to the ground floor here. Look for the gilded horse and read the notice beside the steps.'),
    // Aim a little towards the bench to keep both hands clear of the player's shoulder.
    look('Sadlemager Dinesen',inside,point(8.097,1.847),floor+.945,
      'The 1840 directory lists master saddler P. C. Dinesen at this address. Watch the two ends of the thread draw tight across the leather. The workshop and its occupant are imagined. The notice never says who lost the purse or the cap.',floor)
  ],
  passages:[
    [street,point(entry.x,1.459),inside],
    [point(gate.x,-2),mouth,exit,point(gate.x,14.5)],
    [inside,point(6.55,3.067),point(6.55,5.432),point(6.085,6.88),point(5.596,9.275)]
  ],
  level,flight,blocked
}
