import {clamp,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {yard} from '../krudtloeb/site'
import {at,local} from '../orlog/site'

// Distances run along the old rigging store quay, then inland. Build the
// shallow wet hollows and ridges on one sample grid per patch. Both boots
// and grass follow exactly the same diagonal as the rendered triangles.
export const grade=.037
export const tide=.116
const {abs,cos,sin,ceil,PI}=Math
function cut(u:number,d:number,long:number,wide:number,h:number,angle:number,wet=false){
  const f=yard(u,d,angle)
  const nx=ceil(long/.83),nz=ceil(wide/.73)
  const soil=new Float32Array((nx+1)*(nz+1))
  const from=(i:number,j:number):P=>[long*(i/nx-.5),wide*(j/nz-.5)]
  const point=(i:number,j:number)=>f.point(...from(i,j))
  const high=(i:number,j:number)=>soil[j*(nx+1)+i]
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const [x,n]=from(i,j)
    const bend=.183*sin(x*.198+u)+.082*sin(x*.612+n*.271)
    const s=x*2/long,t=n*2/wide
    const a=s+.086*sin(n*.691+d)*(1-abs(s))
    const b=t+bend*(1-abs(t))
    const end=clamp(6*(1-Math.max(abs(s),abs(t))),0,1)
    const radius=Math.sqrt(a*a+b*b)
    const rise=.832+.127*sin(x*.339+u)+.145*cos(x*.094+n*.267)+.073*cos(x*1.168+n*.207)
    const edge=wet?(1-abs(radius-.637)*3.02):1-radius
    const ridge=clamp(edge*1.44,0,1)
    const crown=ridge*ridge*(3-2*ridge)
    const scrape=.079*cos(n*2.091-x*.711)+.036*sin(x*3.17+n*.342)
    const base=wet&&radius<.67?.056:-.035
    soil[j*(nx+1)+i]=base+end*crown*(h*rise+scrape)
  }
  return {f,nx,nz,long,wide,point,high,wet}
}
export const trench=cut(-218,346,73,28,1.13,.14,true)
export const earth=[
  trench,
  // Fresh spoil behind the last piles on Arsenaløen.
  cut(-209,389,57,20,1.93,.085),cut(-261,371,39,14,1.237,.366),
  cut(-302,269,29,17,.947,.036,true),cut(-319,324,52,15,1.519,1.426),
  cut(-199,292,62,18,1.66,-.114),cut(-154,314,26,12,.783,.29),
  cut(-183,317,33,12,.938,.424),cut(-104,361,48,16,.791,-1.405,true),
  cut(-133,391,23,11,.751,-.487),cut(-54,185,63,14,.858,-1.51),
  cut(-178,146,34,11,.788,-.29),
  // Older turf and a few wet seams inside Frederiksholm.
  cut(278,203,51,25,.932,-1.287,true),cut(210,144,61,23,.719,.141,true),
  cut(82,111,36,13,.852,-1.286),cut(145,83,28,13,.706,.569),
  cut(190,72,41,12,.749,-.251),cut(276,72,41,15,.572,-.262),
  cut(312,108,38,12,.516,.13),cut(395,185,56,19,.677,.289),cut(138,233,40,17,.916,-.269,true),
  cut(84,157,31,13,.727,-.455)
]
export type Earth=typeof trench

export const walk=at(trench.f,-2.14,0,PI/2)
export const half=1.592,end=21.76,deck=1.842
export const plank=(u:number)=>deck*clamp((end-abs(u))/9.67,0,1)
export const rails=[-1,1].map(s=>rectangle(walk,-end,end,s*half-.096,s*half+.096))

function height(bank:Earth,p:P){
  const {f,nx,nz,long,wide,high}=bank
  const [u,n]=local(f,p)
  const a=nx*(u/long+.5),b=nz*(n/wide+.5)
  if(a<0||b<0||a>=nx||b>=nz)return grade
  const i=Math.floor(a),j=Math.floor(b)
  const x=a-i,z=b-j
  return x+z<1?high(i,j)*(1-x-z)+high(i+1,j)*x+high(i,j+1)*z:
    high(i+1,j+1)*(x+z-1)+high(i,j+1)*(1-x)+high(i+1,j)*(1-z)
}

// Small grid buckets keep the walking and camera queries local.
const cells=new Map<number,Earth[]>()
function cell([x,z]:P){return Math.floor(x/32)*64+Math.floor(z/32)}
for(const bank of earth){
  const r=Math.hypot(bank.long,bank.wide)*.5
  const {x,z}=bank.f
  for(let i=Math.floor((x-r)/32);i<=Math.floor((x+r)/32);i++)
    for(let j=Math.floor((z-r)/32);j<=Math.floor((z+r)/32);j++){
      const key=i*64+j
      const group=cells.get(key)??[]
      group.push(bank)
      cells.set(key,group)
    }
}

export function ground(p:P){
  let y=grade
  for(const bank of cells.get(cell(p))??[])y=Math.max(y,height(bank,p))
  return y
}
export function plankLevel(p:P){
  if(abs(p[0]-walk.x)>end+half||abs(p[1]-walk.z)>end+half)return
  const [u,n]=local(walk,p)
  if(abs(n)<half&&abs(u)<end)return Math.max(grade,plank(u))
}
export function bankLevel(p:P){
  const [x,z]=p
  if(x<1320||x>1820||z< -785||z>225)return
  const y=Math.max(ground(p),plankLevel(p)??0)
  if(y>grade)return y
}
