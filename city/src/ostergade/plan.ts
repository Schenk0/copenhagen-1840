import {gateways} from '../backyards/layout'
import type {Plan} from '../courts'
import type {District} from '../district'
import {look,position} from '../gates/site'
import {along,clamp,dist,type P} from '../geometry'
import {numberedHouses} from '../properties'

const [key,lot]=numberedHouses[927]
const old=gateways.get(927)
if(key!=='Købmager:63'||!old)throw Error('Missing Adresse-Contoiret')
const [a,b,c,d]=lot
export const street=along(b,c),width=dist(b,c),lane=along(b,a),side=along(a,b)
export const yard={near:6.34,far:23.94,west:6.359}
const {near,far,west}=yard
const [s,x]=position(lane,c),[t,v]=position(lane,d)
const party=(u:number)=>lane.point(u,x+(v-x)*(u-s)/(t-s))
export const housePlan:Plan=[b,c,party(near),lane.point(near,0)]
export const storePlan:Plan=[a,lane.point(far,0),party(far),d]
export const axis=along(lane.point(far,west),lane.point(near,west)),span=far-near
export const point=(u:number,depth:number)=>axis.point(u,-depth)
export const pos=(u:number,h:number,depth:number)=>axis.pos(u,h,-depth)
export const officePlan:Plan=[point(0,0),point(span,0),party(near),party(far)]
export const centre=point(span*.5,1.321)
export const gate={x:width/5,w:3.37,h:3.743,rise:1.021,depth:7.154}
export const carriage={x:old.x,w:2*old.half,h:3.344,rise:.497,depth:11.857}
export const floor=.372,ceiling=3.568
export const room={left:.427,right:12.06,back:5.167,front:.361}
export const entry={x:11,w:1.478,head:2.965}
export const steps={start:-.533,end:.079}
export const desk={x:4.809,d:3.647,w:6.773,depth:.831,h:.949}
export const clerk=point(desk.x,desk.d+.781)
export const guest=point(desk.x+.159,desk.d-.806)
const u=6.756,n=-3.528
export const reader={face:axis,x:u,n,y:floor+desk.h-1.482,centre:axis.point(u,n)}

const {left,right,front,back}=room,l=entry.x-entry.w*.5,r=entry.x+entry.w*.5
const run=steps.end-steps.start
const {x:mid,d:depth,w}=desk
type Fitting=[u:number,t:number,d:number,z:number,h:number]
const fittings:Fitting[]=[
  [r-.091,r,.147,1.553,2.127],
  [mid-w*.5-.031,mid+w*.5+.031,depth-desk.depth*.5,back,2.313],
  [mid-.214,mid+.527,depth-1.182,depth-.346,1.937],
  [left,1.182,1.397,back,2.678],
  [1.035,3.686,front,.854,1.063],
  [8.894,right,4.417,back,1.686],
]
function block(p:Plan,x:number,w:number){
  const [a,b,c,d]=p,f=along(a,b)
  const [i,z]=position(f,d),[k,v]=position(f,c)
  const rear=(u:number)=>f.point(u,z+(v-z)*(u-i)/(k-i))
  const l=x-w*.5,r=x+w*.5
  return [[a,f.point(l,0),rear(l),d],[b,c,rear(r),f.point(r,0)]]
}
const footprints=[
  ...block(housePlan,gate.x,gate.w),...block(storePlan,carriage.x,carriage.w),
  [officePlan[0],point(l,0),point(l,front),point(left,front),point(left,back),officePlan[3]],
  [point(r,0),officePlan[1],officePlan[2],point(right,back),point(right,front),point(r,front)],
  [officePlan[3],point(left,back),point(right,back),officePlan[2]],
  [point(0,-west),point(span,-west),point(span,-west+.379),point(0,-west+.379)],
  ...fittings.map(([u,t,d,z])=>[point(u,d),point(t,d),point(t,z),point(u,z)])
]
function local([x,z]:P):P|undefined{
  const a=x-axis.x,b=z-axis.z
  if(Math.abs(a)>16||Math.abs(b)>16)return
  const u=a*axis.dx+b*axis.dz,v=b*axis.dx-a*axis.dz
  if(u>left-.31&&u<right+.256&&v>steps.start-.602&&v<back+.224)return [u,v]
}
function level(p:P){
  const q=local(p)
  if(!q)return
  const [u,d]=q
  if(d<front&&u>l&&u<r)return floor*clamp((d-steps.start)/run,0,1)
  if(u>left&&u<right&&d>=front&&d<=back)return floor
}
function flight(p:P){
  const q=local(p)
  if(!q||q[0]<l||q[0]>r||q[1]>steps.end+.622)return
  return {station:steps.end-q[1],dx:axis.dz,dz:-axis.dx,top:floor,run,drop:floor,count:2,first:0}
}
function blocked(p:P,y:number){
  const [x,z]=p
  if(x<192||x>222||z< -302||z> -239)return
  if(y>2.53){
    for(const [f,g] of [[street,gate],[side,carriage]]as const){
      const [u,n]=position(f,p),q=(u-g.x)*2/g.w
      if(n<.191&&n> -g.depth-.529&&Math.abs(q)<1&&
        y>g.h-.142-g.rise*(1-Math.sqrt(1-q*q)))return true
    }
  }
  const q=local(p)
  if(!q||q[1]<-.086)return
  const [u,v]=q
  if(v<front+.127)return u<=l+.137||u>=r-.142||y>floor+1.983
  if(u<left+.129||u>right-.141||v>back-.142||y>ceiling-.146||y<floor+.11)return true
  for(const [a,b,z,t,top] of fittings){
    if(u>a-.142&&u<b+.142&&v>z-.142&&v<t+.142&&y<floor+top+.172)return true
  }
  return false
}

const corner=street.point(-1.473,8.209),door=point(14.619,-4.752)
const inside=point(8.119,1.735),paper=point(6.359,2.398)
const way=point(entry.x,-2.163),landing=point(entry.x,1.912)
export const ostergade:District={
  sites:[{name:'Østergade No. 63',x:centre[0],z:centre[1],omit:[key],footprints}],
  visits:[
    look('Østergade No. 63',corner,street.point(6.368,0),3.181,
      'Follow the gilded quill through the gate to the office of Adresseavisen. Watch your step. In 1841 a visitor complained about the plank across the gutter here.'),
    look('Adresse-Contoiret',door,point(10.347,0),2.057,
      'Take the second door on the left. Those directions survive in an account published the following year. In summer the office opened at eight.'),
    look('Ved Skranken',inside,point(5.869,desk.d),floor+1.173,
      'Look for the price of two lines on the green board. In 1841 the office charged eight skilling for a short lost-property notice. We have imagined the clerk and his visitor.',floor),
    look('Onsdagens Avis',paper,point(5.024,3.731),floor+1.233,
      'Open Wednesday’s paper on the counter. Under Efterlysning on page two, look for a blue sewing bag, a silk parasol and two shoes of different sizes.',floor)
  ],
  passages:[
    [corner,street.point(gate.x,2.442),street.point(gate.x,-gate.depth-.756),door],
    [door,way,landing,inside],[inside,paper]
  ],
  level,flight,blocked
}
