import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {sphere,tongue,turnings} from '../trinity/carving'
import {type Chapel,brass,cream,gilt} from '../latin/craft'
import {tau} from './site'

export const verde=0x51645e,nero=0x372b25,porphyry=0x755145,gold=0xdba452

export function vase(w:Chapel,f:Frame,x:number,h:number,n:number,k:number,c:number,flame=false){
  const b=w.trim.stone
  const rim:P[]=[[0,.152],[.059,.152],[.107,.127],[.143,.061],[.196,.06],
    [.231,.139],[.292,.176],[.367,.184],[.491,.134],[.543,.126],
    [.559,.169],[.612,.158],[.628,.112],[.664,.064],[.667,0]]
  turnings(b,c,f,x,n,rim.map(([u,r])=>[h+k*u,r*k]),9)
  for(const s of sides){
    const p:P[]=[[.151,.322],[.233,.401],[.255,.543],[.205,.563],[.139,.483]]
    tongue(w.fine.iron,brass,f,x,h,n,p.map(([a,y])=>[k*s*a,k*y]),k*.022)
  }
  if(flame)for(let i=-1;i<=1;i++){
    const a=f.pos(x+i*.051*k,h+.62*k,n)
    const b=f.pos(x+(i*.086-.021)*k,h+.783*k,n+.018*k)
    const p=f.pos(x+(.06+.063*i)*k,h+(.966-.106*Math.abs(i))*k,n-.039*k)
    rod(w.trim.iron,gilt,a,b,.044*k)
    w.trim.iron.tri(brass,a,b,p)
    w.trim.iron.tri(gilt,b,p,f.pos(x+i*.091*k,h+.791*k,n-.047*k))
    rod(w.fine.iron,brass,b,p,.017*k)
  }
}

export function rays(w:Chapel,f:Frame,x:number,y:number,n:number,size:number,count:number){
  const b=w.trim.iron
  for(let i=0;i<count;i++){
    const a=tau*i/count,len=.64+.19*(i%2)+.08*Math.sin(i*3.746)
    const p=(r:number,z:number=0,d=0)=>f.pos(x+size*r*Math.sin(a+z),y+size*r*Math.cos(a+z),n+d*size)
    for(const s of sides)b.tri(s>0?gilt:brass,p(.089),p(len),p(.317,s*1.41/count,.051))
  }
}

export function scroll(w:Chapel,f:Frame,x:number,y:number,n:number,dx:number,dy:number,c=gold){
  const p:P[]=[[0,0],[.41,.039],[.738,.147],[.942,.409],[1,.699],[.878,.942],[.668,.979],[.551,.829],[.643,.668],[.781,.705]]
  const r=Math.min(Math.abs(dx),Math.abs(dy))*.087
  tongue(w.trim.stone,c,f,x,y,n,p.map(([a,b])=>[a*dx,b*dy]),r)
  for(let i=0;i<6;i++){
    const [u,h]=p[i],[v,l]=p[i+1]
    const q=(a:number,b:number,z:number)=>f.pos(x+dx*a,y+dy*b,n+z*r)
    w.fine.iron.tri(i%2?brass:gilt,q(u,h,1),q(v,l,1),q(u*.733,h*.751,2))
  }
  sphere(w.trim.stone,cream,f,x+.77*dx,y+.723*dy,n+r,r*1.411,6)
}
