import {along,dist,type P,type V,type Frame} from '../geometry'
import {sash,sides} from '../mason'
import {rod} from '../moulding'
import {pediment} from '../order'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {cream,iron,lime} from '../holmen/stonework'
import {slope,type Front} from './fronts'
import type {House} from './houses'

const mix=(a:P,b:P,q:number):P=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]
const sky=([x,z]:P,y:number):V=>[x,y,z]
const brown=0x594637

// The old street has many very low dormers with a shallow metal bonnet.
function hood({body,trim}:YardWork,f:Frame,x:number,h:number,n:number,id:number,wide:boolean){
  const half=wide?.742:.631
  const head=h+1.654,low=h+.464
  const p=f.pos
  const cap=(u:number,z:number)=>p(x+u*(half+.099),head+.147*(1-u*u),n-z)
  const tint=id%3===0?0xc1bba4:0x676455
  const metal=body.get('sheet')
  for(let j=0;j<8;j++){
    const u=j*.25-1,v=u+.25
    metal.quad(0x736d5b,cap(u,-.162),cap(u,2.597),cap(v,2.597),cap(v,-.162),.372,1.301)
    rod(trim.iron,iron,cap(u,-.163),cap(v,-.163),.029,5)
    body.wood.tri(tint,p(x,head-.063,n),cap(u,0),cap(v,0))
  }
  for(const s of sides){
    const u=x+s*half
    body.wood.quad(tint,p(u,low-.187,n),p(u,head,n),p(u,head,n-2.484),p(u,low-.187,n-2.484))
    body.wood.box(tint,f,u,(head+low)/2,n,.137,head-low+.102,.137)
  }
  for(const y of [head,low])body.wood.box(tint,f,x,y,n,half*2+.181,.124,.133)
  body.wood.box(brown,f,x,low-.12,n,half*2+.114,.182,.097)
  glass(body.panes,lime,id,p(x-half,low,n),p(x-half,head,n),p(x+half,head,n),p(x+half,low,n),-1,true)
}

function tallGable(work:YardWork,f:Frame,w:number,d:House,id:number){
  const {body}=work
  const x=w*.5,half=w/d.bays*1.065,head=d.eave+2.344
  const top=head+half*.631,p=f.pos
  const front=along(f.point(0,.132),f.point(w,.132))
  for(const s of sides){
    const u=x+s*half
    body.stone.quad(d.paint,p(u,d.eave,.123),p(u,head,.123),p(u,head,-3.375),p(u,d.eave,-3.375))
    body.roof.quad(d.roof,p(x,top,.26),p(x,top,-5.359),p(u,head,-5.359),p(u,head,.26),
      (half+.149)/2.09,2.91)
    body.stone.box(lime,f,u,head-1.159,.176,.162,2.443,.243)
    const a=x+s*half*.421
    body.stone.box(d.paint,f,a,d.eave+1.115,-.069,1.158*half,2.506,.065)
    sash(body,work.trim,front,{x:a,y:d.eave+.394,width:1.034,h:1.576,id:id+s,frame:cream})
  }
  pediment(body,f,x,head,.234,half+.071,half*.631,lime)
  rod(body.wood,d.roof,p(x,top,.257),p(x,top,-4.779),.093,7)
}

export function roof(work:YardWork,h:Front,d:House){
  const {body}=work
  const {p,f,w}=slope(h)
  const {eave,rise,attic}=d
  const [a,b,c,z]=p
  const top=eave+rise
  const A=mix(a,z,.5),B=mix(b,c,.5)
  const ridge=along(A,B),run=dist(A,B)
  if(attic==='hip')pitched(body,p,eave,rise,d.roof,.233)
  else{
    // Every roof spans the skew quadrilateral of its own parcel. The
    // exposed triangles belong to the party wall of the taller house.
    for(const [l,r,lo,hi] of [[a,b,A,B],[c,z,B,A]] as const){
      const fw=along(l,r),L=dist(l,r)
      const sides=attic==='mansard'?[[0,0],[.312,.613],[1,1]]:[[0,0],[1,1]]
      const at=(s:number,t:number,y:number)=>{
        const start=s?fw.point(L,.293):fw.point(0,.293)
        return sky(mix(start,s?hi:lo,t),eave+rise*y)
      }
      for(let j=1;j<sides.length;j++){
        const [t,y]=sides[j-1],[u,v]=sides[j]
        const length=Math.hypot((u-t)*dist(l,lo),(v-y)*rise)
        body.roof.quad(d.roof,at(0,t,y),at(0,u,v),at(1,u,v),at(1,t,y),L/2.09,length/1.984)
        if(j>1)rod(body.iron,0x64594e,at(0,t,y),at(1,t,y),.077,7)
        for(const s of [0,1]){
          const lcap=at(s,t,y),rcap=at(s,u,v)
          body.stone.tri(0xb9a893,sky(s?hi:lo,eave),lcap,rcap)
          rod(body.wood,brown,lcap,rcap,.062)
        }
      }
      body.wood.box(brown,fw,L/2,eave-.041,.132,L,.115,.321)
      rod(body.iron,0x695d50,fw.pos(0,eave,.321),fw.pos(L,eave,.321),.078,7)
    }
    rod(body.wood,d.roof,sky(A,top),sky(B,top),.098,8)
    if(attic==='gable')tallGable(work,f,w,d,h.lot*27)
    if(attic==='pediment'||attic==='mansard')pediment(body,f,w*.5,eave,.296,w*.268,1.13,cream)
  }
  for(const [i,t] of (d.stacks??[.694]).entries()){
    const x=run*t,y=top-1.974
    const width=i===0&&h.lot%3===0?.978:.765
    const high=top+1.148+(h.lot*39%7)*.074
    const dark=i%2===1||h.lot%4===0
    body.get(dark?'red':'straw').box(dark?0x8c634c:0xc6b189,ridge,x,(high+y)/2,0,width,high-y,.783)
    body.stone.box(0x897262,ridge,x,high-.236,0,width+.087,.116,.881)
    body.stone.box(0x635345,ridge,x,high-.032,0,width+.143,.152,.929)
    body.iron.box(0x2a211e,ridge,x,high+.047,0,width*.784,.018,.726)
  }
  for(const [i,u] of (d.dormers??[]).entries()){
    hood(work,f,w*(1-u),eave,attic==='mansard'?-.067:-.574,h.lot*17+i,d.bays>3&&attic!=='mansard')
  }
}
