import {household,plot} from '../backyards/domestic'
import {leafy,occupy,rose} from '../backyards/domesticPlants'
import {Batch,dist,type Frame,random} from '../geometry'
import {grasses} from '../holmen/garden'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {grass} from '../materials'
import {dress} from '../models'
import {rod} from '../moulding'
import {bench} from '../nikolaj/station'
import {stand} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {path,spot} from './site'

export const iron=0x433d37,pine=0x735539,leaf=0x45604c,tan=0xb07941,oak=0x60432d
export const axis=spot(0,0),put=dress(axis),set=stand(axis)
export const angle=(a=0)=>Math.atan2(axis.dz,axis.dx)+a
export const chat=(x:number,v:number,left:number,right:number,a=0)=>{
  const f=spot(x,v,a),p=f.point(-.542,.016),q=f.point(.541,-.073)
  onDuty(p,q,left,'talk')
  onDuty(q,p,right,'watch')
}

const {PI,cos,sin}=Math
const shades=[0xc55844,0xe58755,0xd66a77,0xf6e2cb,0xe3b456]
export function garden(w:YardWork,seed:number){
  const b=w.trim,r=random(seed*173),lawn=new Batch()
  const verge=grasses(w,axis,r)
  function bed(x:number,v:number,u:number,n:number){
    const p=path([x,v],[x,n],[u,n],[u,v])
    lawn.surface(0xb3bc95,p,()=>.0143,([x,z])=>[.234*x,.234*z])
    for(let i=0;i<4;i++){
      const a=p[i],q=p[(i+1)%4]
      beam(b.stone,0x897560,[a[0],.024,a[1]],[q[0],.024,q[1]],.063,.076)
    }
    for(let i=0;i<(u-x)*.873;i++){
      const d=x+r()*(u-x)
      verge.tussock(d,-v-.166,r()*.802+.64)
      verge.tussock(d,-n+.214,r()*.702+.59)
    }
  }
  function bloom(x:number,v:number,u:number,n:number,h=.831){
    const d=Math.hypot(u-x,n-v),count=Math.round(d*2.166)
    const tint=shades[Math.floor(r()*shades.length)]
    for(let i=0;i<count;i++){
      const t=(i+.5)/count
      const m=x+(u-x)*t,j=v+(n-v)*t
      const s=h*(.878+r()*.292)
      leafy(b,axis,m,-j,.016,s*1.413,s)
      for(let k=0;k<6;k++){
        const a=PI*2*r()
        const r2=.423*s*r()
        rose(b,axis,m+r2*cos(a),-j+r2*sin(a),s*(.576+.248*r()),.057+.057*r(),r()<.131?0xeee9c2:tint)
      }
    }
  }
  function herb(x:number,v:number,u:number,n:number,kind:number){plot(b,spot(x,v),u-x,n-v,kind,Math.floor(r()*3189))}
  function home(x:number,v:number,kind:number,a=0){household(b,spot(x,v,a),kind,Math.floor(r()*53674))}
  function finish(){lawn.mesh(w.trim.group,grass,false);verge.finish()}
  return {bed,bloom,herb,home,finish}
}

export function plank(w:YardWork,x:number,v:number,u:number,n:number,tall=1.437){
  const dx=u-x,dz=n-v
  const f=spot(x,v,Math.atan2(dz,dx))
  const width=dist([x,v],[u,n]),b=w.trim.wood
  const count=Math.ceil(width/.253)
  const guard=Math.ceil(width/2.84)
  const rng=random(Math.abs(Math.round(x*37+v*113)))
  for(let i=0;i<count;i++){
    const h=tall+.059*rng(),t=width*(i+.5)/count
    const l=t-width*.5/count+.004,k=t+width*.5/count-.004
    const c=rng()<.36?0x614329:pine
    b.quad(c,f.pos(l,.025,.01),f.pos(k,.025,.01),f.pos(k,h,.01),f.pos(l,h,.01),.192,h)
  }
  for(let i=0;i<=guard;i++)b.box(oak,f,width*i/guard,tall/2,-.057,.147,tall+.144,.138)
  for(const height of [.286,tall-.247])b.box(oak,f,width/2,height,-.059,width,.102,.069)
  b.box(pine,f,width/2,tall+.067,-.019,width+.123,.049,.147)
  occupy(f,width/2,0,width,.181,.323)
}

export function seat(w:YardWork,x:number,v:number,a=0,width=2.484,tone=leaf){
  const f=spot(x,v,a),b=w.trim.wood
  bench(w.trim,f,0,0,.009,width,tone)
  for(const d of sides){
    const u=d*(width*.5-.093)
    b.box(oak,f,u,.723,-.193,.054,.542,.072)
    b.box(tone,f,u,.588,.151,.067,.144,.069)
    b.box(tone,f,u,.683,0,.097,.047,.441)
  }
  for(const y of [.629,.792,.945])b.box(tone,f,0,y,-.217,width,.106,.064)
  occupy(f,0,0,width,.489)
}

export function airing(w:YardWork,f:Frame,length:number,count:number,high=3.176){
  const p=f.pos
  const sag=(x:number)=>high-.376*sin(PI*x/length)
  for(const u of [0,length]){
    w.trim.wood.post(pine,f.point(u,0),-.023,high+.236,.109,.084,7)
    w.trim.iron.post(iron,f.point(u,0),high-.136,high-.024,.103,.101,7)
    occupy(f,u,0,.189,.189)
  }
  for(let j=0;j<20;j++){
    const at=(i:number)=>p(i,sag(i),0)
    rod(w.trim.wood,oak,at(j*length/20),at((j+1)*length/20),.018,5)
  }
  for(let i=0;i<count;i++){
    const x=(i+.5)*length/count
    const slope=Math.atan2(sag(x+.5)-sag(x-.5),1)
    dress(f)(i%3===0?'towel':'sheet',x,sag(x),0,0,[.892,1.316+.21*cos(i*7.833),1],0,slope,
      [0xeddaba,0xeddfcf,0xfffaed,0xe1e8e4,0xb7bdc3][i%5])
    for(const d of sides){
      const t=x+(i%3===0?.261:.441)*d
      w.trim.wood.box(tan,f,t,sag(t),.037,.048,.118,.053)
    }
  }
}

export function arbour(w:YardWork,x:number,v:number,a:number,length:number){
  const f=spot(x,v,a),b=w.trim.wood,p=f.pos,green=w.trim
  const q=(u:number,t:number)=>p(u,1.826+1.297*sin(t*PI),1.298*cos(t*PI))
  const count=Math.ceil(length/2.247)
  for(let i=0;i<=count;i++){
    const t=i*length/count
    for(const s of sides){
      b.box(leaf,f,t,.941,s*1.296,.137,1.898,.134)
      occupy(f,t,s*1.296,.174,.198)
      for(let j=0;j<4;j++)leafy(green,f,t,s*1.296,.449*j,.644,.866)
    }
    for(let j=0;j<12;j++)rod(b,leaf,q(t,j/12),q(t,(j+1)/12),.071,5)
  }
  for(let j=0;j<=8;j++)rod(b,pine,q(0,j/8),q(length,j/8),.044,5)
  const r=random(Math.round(31*x+7*v))
  for(let i=0;i<length*21;i++){
    const u=r()*length,t=r()*PI,n=1.341*cos(t),y=1.582+1.261*sin(t)
    leafy(green,f,u,n,y,.762,.58+r()*.374)
    rose(green,f,u,n*.928,y+.066,.078,r()<.311?0xeedeb4:0xad4939)
  }
}

export function tea(x:number,v:number,a:number){
  const f=spot(x,v,a),dressTable=dress(f)
  stand(f)('table',0,0)
  for(const d of sides){
    const u=d*.352
    dressTable('coffeeCup',u,.805,-.038,.52+d*1.723)
    stand(f)('empireChair',.041*d,d*.858,d===1?PI+.093:-.138)
  }
  dressTable('decanter',0,.806,-.226,.344)
  dressTable('biscuits',-.013,.806,.147,.311,.613)
}
