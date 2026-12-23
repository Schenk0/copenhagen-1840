import {type Batch,type Frame,type P} from '../geometry'
import {rod} from '../moulding'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {gold,sand} from './fabric'
import {tau} from './site'

export function feather(b:Batch,c:number,g:Frame,x:number,y:number,n:number,dx:number,dy:number,w:number,rise:number){
  const length=Math.hypot(dx,dy)
  const a=g.pos(x,y,n),d=g.pos(x+dx,y+dy,n+rise*.53)
  const at=(s:number,k:number)=>g.pos(x+dx*k-dy*w*s/length,y+dy*k+dx*w*s/length,n+rise*(.62-.31*Math.abs(s)))
  const vein=g.pos(x+dx*.611,y+dy*.611,n+rise)
  for(const s of [-1,1]){
    const p=at(s*.784,.272),q=at(s,.634)
    b.tri(c,a,p,vein)
    b.tri(c,p,q,vein)
    b.tri(c,q,d,vein)
  }
}

export function capital(b:Batch,c:number,g:Frame,x:number,h:number,n:number,r:number){
  const at=(d:number,y:number):P=>[h+r*y,r*d]
  turnings(b,c,g,x,n,[
    at(.867,-2.16),at(1.007,-2.127),at(1.042,-2.054),at(.91,-1.941),
    at(.931,-1.492),at(1.11,-.753),at(1.345,-.42),at(1.317,-.28),at(1.508,-.22),
    at(1.511,-.174),at(1.373,-.142)
  ],16)
  b.box(c,g,x,h-.117*r,n,r*2.841,r*.244,r*2.841)
  for(let i=0;i<8;i++){
    const a=i*tau/8
    for(const k of [0,1]){
      const angle=a+.368*k
      const u=Math.cos(angle),v=Math.sin(angle)
      const root=g.pos(x+r*u*.911,h-(1.902-.557*k)*r,n+r*v*.911)
      const tip=g.pos(x+r*u*(1.189+.212*k),h-(1.454-.663*k)*r,n+r*v*(1.189+.212*k))
      const bud=g.pos(x+r*u*(1.263+.178*k),h-(1.216-.694*k)*r,n+r*v*(1.263+.178*k))
      for(const s of [-1,1]){
        const edge=g.pos(x+r*(u*.985+s*v*.333),h-(1.388-.61*k)*r,n+r*(v*.985-s*u*.333))
        b.tri(c,root,edge,tip)
        b.tri(c,bud,edge,tip)
      }
      rod(b,c,root,tip,.066*r,4)
      rod(b,c,tip,bud,.161*r,5)
    }
  }
  for(const s of [-1,1])for(const t of [-1,1]){
    sphere(b,c,g,x+1.186*s*r,h-.343*r,n+t*1.173*r,r*.311,7)
  }
}

// The entrance records Christian V. Frederik V's monogram stands on the
// octagon almost forty-eight metres above it.
export function cypher(b:Batch,g:Frame,x:number,y:number,n:number,k:number,frederik=false){
  const stroke=(p:P[],r=.027,s=1,c=gold)=>
    tongue(b,c,g,x,y,n,p.map(([a,h])=>[a*k*s,h*k]),r*k)
  const jewel=(u:number,v:number,r:number)=>sphere(b,gold,g,x+u*k,y+v*k,n+.018,k*r,8)
  if(frederik){
    stroke([[-.168,.064],[-.144,.228],[-.097,.253],[.225,.25],[.162,.215],[.148,-.283],[.211,-.301]])
    stroke([[.19,.013],[-.018,-.003],[-.053,.066],[-.036,-.08]])
    stroke([[.146,-.269],[.07,-.296]])
  }else{
    const c:P[]=[]
    for(let i=0;i<=20;i++){
      const a=i*.225-2.25
      c.push([.237*Math.cos(a)-.004,.279*Math.sin(a)-.023])
    }
    stroke(c,.036)
    for(const s of [-1,1])jewel(-.152,s*.212-.021,.042)
  }
  stroke([[-.207,.083],[-.127,.059],[-.018,.085],[.002,-.031],[-.136,-.052],[-.174,-.119],[-.139,-.186],[-.048,-.184],[-.021,-.131]],.017)
  for(const s of [-1,1]){
    stroke([[.192,.357],[.279,.503],[.274,.583],[.22,.617],[.112,.584],[.057,.469]],.022,s)
    stroke([[.087,.367],[.149,.507],[.121,.564],[.049,.517],[0,.462]],.017,s)
    for(const u of [.064,.142,.222])jewel(u*s,.353,.026)
  }
  for(const v of [.309,.398])stroke([[-.23,v],[0,v-.012],[.23,v]],.023)
  stroke([[0,.383],[0,.787]],.021)
  stroke([[-.047,.727],[.047,.727]],.016)
  jewel(0,.622,.058)
}

export function garland(b:Batch,g:Frame,y:number,n:number,c=sand){
  for(const s of [-1,1]){
    const q=(i:number):P=>[s*(.312+i*.106),y-.259*Math.sin(i*Math.PI/12)+.035*i]
    const path=Array.from({length:13},(_,i)=>q(i))
    tongue(b,c,g,0,0,n,path,.041)
    for(let i=0;i<12;i++){
      const [x,t]=q(i)
      for(const a of [-1,1]){
        feather(b,c,g,x,t,n,.133*s,.119*a-.062*Math.cos(i*.262),.055,.084)
      }
      if(i%3===0)sphere(b,c,g,x,t,n+.061,.067,7)
    }
  }
}

export function escutcheon(b:Batch,gild:Batch,g:Frame,y:number,n:number){
  const at=(i:number,s:number)=>{
    const a=tau*i/28
    return g.pos(.47*s*Math.cos(a)*(.92+.182*Math.sin(a)),y+.538*s*Math.sin(a),n+.094*(1-s*s))
  }
  for(let i=0;i<28;i++){
    const p=at(i,1),v=at(i+1,1)
    b.tri(sand,g.pos(0,y,n+.106),p,v)
    rod(b,sand,p,v,.053,6)
    b.quad(sand,p,v,at(i+1,1.161),at(i,1.161))
  }
  for(const s of [-1,1]){
    for(let i=0;i<11;i++){
      const a=i*.218-1.42
      const x=Math.cos(a)*.582*s,t=y+.67*Math.sin(a)
      feather(b,sand,g,x,t,n-.014,(.167+.087*Math.cos(a))*s,.122,.089,.129)
    }
    for(const z of [.163,.42])outline(b,sand,g,.494*s,y+z,n+.041,.132,.122,.038,13)
  }
  cypher(gild,g,0,y,n+.138,1.103)
}
