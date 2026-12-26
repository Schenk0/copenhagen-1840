import {clamp,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {crane,local} from './site'

export const floors=[0,4.282,8.491,12.598,16.524,20.017,23.743]
export const eave=floors[5],deck=floors[6]
export const half=6.874
export const turn=2.654,rail=2.422,opening=2.177
export const flights=floors.slice(1).map((top,i)=>{
  const low=floors[i],side=i%2?-1:1
  const count=Math.ceil((top-low)/.196)
  const rise=(top-low)/count
  return {low,top,side,count,rise,tread:turn*2/count}
})
type Run=typeof flights[number]
function slope(run:Run,x:number){
  return run.low+(run.top-run.low)*clamp((turn+x*run.side)/(2*turn),0,1)
}
export const footprint=[
  ...[-1,1].flatMap(d=>[-1,1].map(s=>rectangle(crane,d*half,d*(half-.91),s*half,s*opening))),
  rectangle(crane,-half,half,half,half-.91),rectangle(crane,-half,half,-half,-half+.91),
  rectangle(crane,-turn,turn,.104,rail),
]

const near=([x,z]:P)=>Math.abs(x-crane.x)<9&&Math.abs(z-crane.z)<9
export function flight(p:P,y:number){
  if(!near(p))return
  const [x,n]=local(crane,p)
  if(Math.abs(x)>turn+.62||Math.abs(n)>rail)return
  for(const run of flights){
    const {side,count,low,top}=run
    if(n*side>.031&&Math.abs(slope(run,x)-y)<.351){
      return {station:turn-side*x,dx:-side*crane.dx,dz:-side*crane.dz,top,run:2*turn,
        drop:top-low,count,first:.5}
    }
  }
}

// A landing wraps around both returns. Stay on the floor or flight
// closest to the feet, including on the way back down from the roof.
function walk([x,n]:P,y:number,pad:number){
  let score=Infinity
  let next={x,n,y}
  function consider(u:number,v:number,h:number){
    const d=(u-x)**2+(v-n)**2
    if(d<score&&Math.abs(y-h)<.49){
      score=d
      next={x:u,n:v,y:h}
    }
  }
  for(const r of flights){
    const u=clamp(x,-turn-pad,turn+pad)
    const v=r.side*clamp(r.side*n,.102+pad,rail-pad)
    consider(u,v,slope(r,u))
  }
  for(const h of floors){
    if(Math.abs(y-h)>.49)continue
    const radius=(h===deck?4.492:h>=eave?4.682:5.181)-pad
    const a=clamp(x,-radius,radius),b=clamp(n,-radius,radius)
    const edge=h===deck?.138+pad:h===0?-.104+pad:rail+pad
    const side=a<0?-1:1
    consider(side*Math.max(turn+pad,Math.abs(a)),b,h)
    consider(a,Math.max(h===0?rail+pad:edge,b),h)
    consider(a,Math.min(h===0?.104-pad:-rail-pad,b),h)
  }
  return next
}
export function level(p:P,y=0){
  if(!near(p))return
  const q=local(crane,p)
  if(Math.max(Math.abs(q[0]),Math.abs(q[1]))>half)return
  return walk(q,y,0).y
}
export function limit(p:P,y:number,pad:number){
  if(!near(p))return
  const q=local(crane,p)
  if(y===0&&(q[0]<-turn-1.11||q[0]>turn+1.11||q[1]<-.442||q[1]>rail+1.151))return
  const v=walk(q,y,pad+.035)
  return crane.point(v.x,v.n)
}
export function blocked(p:P,y:number){
  if(!near(p))return
  const [x,n]=local(crane,p)
  const a=Math.abs(x),b=Math.abs(n)
  if(a>half+.13||b>half+.13)return
  if(y>deck+.17)return false
  if(a>half-.91||b>half-.91)return y>3.26||b>opening
  if(y<3.32&&n<0)return false
  for(const h of floors)if(Math.abs(h-y)<.324){
    if(a>=turn||b>rail||h===deck&&n>0)return true
  }
  return flights.some(r=>n*r.side>0&&b<=rail&&a<=turn&&Math.abs(slope(r,x)-y)<.324)
}
