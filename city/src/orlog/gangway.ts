import {along,clamp,dist,type P} from '../geometry'
import {at,brad,local} from './site'

export const ship=at(brad,9.43,9.433)
export const length=56.9,height=5.173
export const berth=ship.point(length*.5,0)
const land=brad.point(76.831,-5.332)
const landing=ship.point(48.218,-4.132)
export const brow=along(land,landing)
export const run=dist(land,landing)
// The brow meets the hull at an angle. Its first corner reaches the
// ship 5.58 m short of the landing. Level both edges before that point.
export const riseEnd=run-5.7
export function browHeight(u:number){
  return height*clamp(u/riseEnd,0,1)
}
export const posts=[12.24,28.92,44.083]
export const covers=[[6.931,2.117],[20.363,2.581],[35.234,2.146],[51.877,1.493]]
export const railGap=[48.671,53.877]

// Estimated offsets for a 56.9 m waterline with a 14.7 m beam.
const offsets=[0,3.951,5.996,6.897,7.236,7.35,7.328,7.231,7.087,6.925,6.603,6.189,5.116]
export function sheer(u:number){
  const t=clamp(12*u/length,0,12)
  const i=Math.min(11,Math.floor(t))
  return offsets[i]+(offsets[i+1]-offsets[i])*(t-i)
}
const near=([x,z]:P)=>Math.abs(x-berth[0])<23&&Math.abs(z-berth[1])<42
function walk(p:P,y:number,pad:number){
  if(!near(p))return
  const [u,n]=local(brow,p)
  const [x,v]=local(ship,p)
  const q=clamp(u,0,run)
  const h=browHeight(q)
  if(y===0&&(u<0||u>2||Math.abs(n)>1.18))return
  let best=Infinity,point=p,z=y
  function test(d:number,f:typeof brow,a:number,b:number,t:number){
    if(d<best&&Math.abs(y-t)<.53){best=d;point=f.point(a,b);z=t}
  }
  const b=clamp(n,-1.132+pad,1.132-pad)
  test((b-n)**2+Math.max(0,u-run)**2,brow,u<0?u:q,b,h)
  if(y>height-.53){
    let a=clamp(x,2.262+pad,length-.716-pad)
    const w=sheer(a)-.397-pad
    let d=clamp(v,-w,w)
    if(a>10&&a<46)d=clamp(d,pad-4.654,4.654-pad)
    for(const [m,r] of covers){
      if(Math.abs(a-m)>r+pad||Math.abs(d)>1.511+pad)continue
      if(r+pad-Math.abs(a-m)<1.511+pad-Math.abs(d))a=m+(a<m?-1:1)*(r+pad)
      else d=(d<0?-1:1)*(1.511+pad)
    }
    for(const j of posts){
      const distance=Math.hypot(a-j,d)
      if(distance>.62+pad)continue
      a=j+(a-j)*(.62+pad)/(distance||1)
      d*=((.62+pad)/(distance||1))
    }
    test((a-x)**2+(d-v)**2,ship,a,d,height)
  }
  if(best<Infinity)return {point,z}
}
export function shipLevel(p:P,y=0){return walk(p,y,0)?.z}
export function shipLimit(p:P,y:number,pad:number){return walk(p,y,pad)?.point}
export function shipCamera(p:P,y:number){
  if(!near(p))return
  const [x,n]=local(ship,p)
  if(x>0&&x<length&&Math.abs(n)<sheer(x)+.096)return y<height+.136
  const [a,v]=local(brow,p)
  if(a<0||a>run||Math.abs(v)>1.131)return
  return Math.abs(y-browHeight(a))<.226
}
