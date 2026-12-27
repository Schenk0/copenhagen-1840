import type {Batch,V} from '../geometry'
import type {Work} from '../mason'
import {rod} from '../moulding'
import {brass} from './street'

export const bright=0xffdb82,bronze=0xad702d,black=0x241e1b,silver=0xe6e1ca
export const tau=2*Math.PI
type Circle=(angle:number,r:number,n:number)=>V

// A flat, engraved limb, optionally with a solid edge to catch the light.
export function band(b:Batch,c:number,p:Circle,a:number,z:number,r:number,R:number,n:number,depth=0,steps=36){
  for(let i=0;i<steps;i++){
    const u=a+(z-a)*i/steps,v=a+(z-a)*(i+1)/steps
    b.quad(c,p(u,r,n),p(u,R,n),p(v,R,n),p(v,r,n))
    if(!depth)continue
    for(const k of [r,R])b.quad(c,p(u,k,n),p(v,k,n),p(v,k,n-depth),p(u,k,n-depth))
    b.quad(c,p(u,r,n-depth),p(u,R,n-depth),p(v,R,n-depth),p(v,r,n-depth))
  }
}

export function graduate(b:Batch,p:Circle,a:number,z:number,r:number,R:number,n:number,count:number){
  const step=(z-a)/count
  for(let i=0;i<count;i++){
    const u=a+i*step,w=step*(i%5?.104:.16)
    const v=i%5?R-(R-r)*.48:r
    b.quad(black,p(u-w,v,n),p(u-w,R,n),p(u+w,R,n),p(u+w,v,n))
  }
}

// A right-angled frame at the optical axis. Both ends of the glass and
// the small finder inherit the same inclination as the barrel.
export function sight(a:V,b:V){
  const x=b[0]-a[0],h=b[1]-a[1],z=b[2]-a[2]
  const d=Math.hypot(x,z),length=Math.hypot(h,d)
  const dx=d?x/d:1,dz=d?z/d:0,up=h/length,run=d/length
  return (m:number,u=0,v=0):V=>[
    a[0]+dx*(run*m-up*v)+dz*u,a[1]+up*m+run*v,a[2]+dz*(run*m-up*v)-dx*u
  ]
}
export type Sight=ReturnType<typeof sight>

// Each change of diameter is a turned shoulder on the same axis.
// Draw a full end face only where the metal closes over the tube.
export function barrel(b:Batch,at:Sight,profile:[m:number,r:number,c:number][],steps=12){
  for(let j=1;j<profile.length;j++){
    const [a,r]=profile[j-1],[z,R,c]=profile[j]
    const p=(m:number,w:number,i:number)=>at(m,w*Math.cos(i*tau/steps),w*Math.sin(i*tau/steps))
    for(let i=0;i<steps;i++){
      if(r)b.tri(c,p(a,r,i),p(a,r,i+1),p(z,R,i+1))
      if(R)b.tri(c,p(a,r,i),p(z,R,i+1),p(z,R,i))
    }
  }
}

export function lens(b:Batch,at:Sight,m:number,r:number,side=1){
  const v=(x:number,y:number,d:number)=>at(m+r*d*side,r*x,r*y)
  const atR=(i:number)=>v(Math.cos(i*tau/16),Math.sin(i*tau/16),0)
  for(let i=0;i<16;i++){
    const c=i<5?0x344d54:i<9?0x233d47:i<12?0x386f72:0x528883
    b.tri(c,v(0,0,.057),atR(i),atR(i+1))
  }
  b.quad(0xd5eee2,v(-.63,.37,.056),v(-.432,.634,.056),v(.071,.737,.056),v(-.134,.526,.056))
  b.tri(0x9dcac0,v(.58,-.491,.042),v(.711,-.285,.042),v(.353,-.59,.042))
}

export function spyglass({iron}:Work,a:V,b:V,r:number){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),at=sight(a,b)
  barrel(iron,at,[
    [0,0,black],[0,.618*r,black],[.055*length,.618*r,bronze],[.055*length,.451*r,bright],
    [length*.369,r*.451,brass],[length*.369,r,bronze],[length*.40,r,bright],
    [length*.4,r*.905,bronze],[length*.916,r*.905,brass],[length*.916,r,bright],
    [length,r,bronze],[length,r*.847,bright]
  ],10)
  lens(iron,at,length,r*.847)
}

export function tripod(work:Work,at:Sight,m:number,base:number,spread:number,scale:number){
  const {iron,wood}=work
  const [x,y,z]=at(m),k=scale
  const hub=y-.281*k,top=y-.191*k
  const centre:V=[x,hub,z]
  for(let i=0;i<3;i++){
    const a=2.684+tau*i/3
    const leg=(r:number,h:number):V=>[x+Math.cos(a)*r,h,z+Math.sin(a)*r]
    const atLeg=(t:number)=>leg(spread+(.058*k-spread)*t,base+(hub-.024*k-base)*t)
    const ankle=atLeg(.154),head=atLeg(1)
    rod(wood,0x793d25,atLeg(.141),head,.037*k,7)
    rod(iron,brass,atLeg(0),ankle,.041*k,7)
    rod(iron,bronze,ankle,[x,ankle[1],z],.007*k,5)
    rod(iron,brass,head,centre,.051*k,7)
  }
  for(const [a,b,r,R,c] of [[-.058,-.014,.104,.104,bronze],[-.014,.009,.105,.112,bright],
    [.009,.025,.113,.071,brass],[.025,.084,.064,.043,bronze],[.084,.11,.087,.096,brass]]){
    iron.post(c,[x,z],hub+a*k,hub+b*k,r*k,R*k,12)
  }
  for(const s of [-1,1]){
    const pivot=at(m,s*.128*k)
    for(const t of [-1,1]){
      const foot=at(m+t*.09*k,s*.104*k)
      foot[1]=top
      rod(iron,brass,foot,pivot,.019*k,6)
      const shoe=at(m,s*.104*k)
      shoe[1]=top
      rod(iron,bronze,foot,shoe,.023*k,6)
    }
    rod(iron,brass,at(m,s*.082*k),at(m,s*.153*k),.042*k,10)
    rod(iron,bright,at(m,s*.153*k),at(m,s*.164*k),.031*k,9)
    rod(iron,black,at(m,s*.164*k),at(m,s*.166*k),.013*k,7)
  }
}
