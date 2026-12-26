import type {Frame,P,V} from '../geometry'
import {brass,cream,gilt,ivory,type Chapel} from '../latin/craft'
import {lettering} from '../latin/inscriptions'
import {head} from '../latin/portrait'
import {Figure,Studio} from '../latin/studio'
import {sides} from '../mason'
import {raised,rod} from '../moulding'
import {scroll,vase} from '../spirit/ornament'
import {ring} from '../timbers'
import {outline,sphere,tongue,turnings} from '../trinity/carving'
import {cabinets,cuts,hall,hallPosts,turn} from './site'

const walnut=0x66371f,vermillion=0x763927,ebony=0x342622,malachite=0x456257,paper=0xeed8ac
const tau=2*Math.PI
const {cos,sin}=Math

function base({body,trim}:Chapel,f:Frame,tall:boolean){
  const w=tall?1.13:3.162,d=tall?.917:1.074,h=tall?1.296:.928
  const p=tall?body.stone:body.wood
  const c=tall?0x917563:walnut
  p.box(c,f,0,h*.5+.013,0,w,h,d)
  for(const [t,g] of [[.137,.234],[h-.148,.058],[h-.024,.122]]){
    p.box(tall?0xb5997b:ebony,f,0,t,0,w+g*.513,g,d+g*.51)
  }
  for(const s of sides){
    const count=tall?1:4
    const g=turn(f,0,d*.5*s,s,0)
    for(let i=0;i<count;i++){
      const u=((i+.5)/count-.5)*w
      raised(tall?trim.stone:trim.wood,c,g,u,(h+.086)*.5,.001,w/count-.095,h-.515,.045,.02)
      if(!tall)sphere(trim.iron,brass,g,u,.622,.058,.032,5)
    }
    trim.iron.box(brass,g,0,h-.091,.027,w+.063,.027,.039)
  }
  return h+.042
}

// Ceramic figures and bands are fired into the profile of the vase.
function amphora(w:Chapel,f:Frame,x:number,h:number,n:number,k:number,blue:boolean){
  const light=blue?0xcad4d7:0xaf5629,dark=blue?0x416376:0x382926
  const line:P[]=[[0,.141],[.047,.149],[.077,.107],[.158,.089],[.29,.194],
    [.435,.271],[.624,.311],[.741,.243],[.82,.129],[1.046,.134],[1.09,.178],
    [1.124,.175],[1.121,.119],[.853,.103],[.824,.061]]
  turnings(w.body.stone,light,f,x,n,line.map(([y,r])=>[h+k*y,r*k]),14)
  for(const [a,b] of [[0,2],[5,6],[7,8],[9,11]]){
    turnings(w.trim.stone,dark,f,x,n,line.slice(a,b+1).map(([v,r])=>[h+v*k,k*(r+.006)]),14)
  }
  for(const s of sides){
    const handle:P[]=[[.208,.68],[.342,.741],[.366,.924],[.291,1.026],[.144,.962]]
    tongue(w.trim.stone,dark,f,x,h,n,handle.map(([u,y])=>[k*s*u,k*y]),k*.032)
  }
  for(let i=0;i<20;i++){
    const a=i*tau/20
    const v=(u:number,y:number,r:number)=>f.pos(x+k*r*cos(a+u),h+y*k,n+k*r*sin(a+u))
    w.fine.stone.tri(light,v(0,.578,.317),v(.12,.489,.295),v(.24,.576,.317))
  }
}

function portrait(w:Chapel,carving:Studio,f:Frame,y:number,i:number){
  const s=i%2?1:-1
  const k=1.799
  const a=new Figure(carving,f,y+.743,k,0,-.076,.267*s)
  head(a,[.008,.026,.008],{turn:-.621*s,inclination:.038*(i%3),hair:i%2?'curls':'part',beard:i%3===0?.077:0})
  a.rings(cream,[[0,-.31,0,.082,.043],[.008,-.25,0,.201,.117],[.014,-.189,0,.232,.119],
    [.032,-.154,0,.15,.089],[0,-.13,0,.071,.077],[.004,-.027,0,.064,.073]],14,
    ([x,y,z],t,i)=>[x,y+.018*sin(7*t)*(i<4?1:0),z])
  turnings(w.body.stone,ivory,f,0,0,[[y,.243],[y+.1,.271],[y+.148,.152],[y+.242,.133]],12)
  for(let j=0;j<3;j++){
    const x=(j*.078-.041)*s
    a.curve(cream,[[.131*s,-.152,.046,.026],[x,-.223,.116,.018],[-.077*s,-.271,.079,.011]])
  }
}

function orrery(w:Chapel,f:Frame,h:number,k:number){
  const y=h+1.084*k,t=w.trim.iron
  const at=f.point(0,0)
  turnings(w.body.wood,ebony,f,0,0,[[h,.39*k],[h+.055*k,.406*k],[h+.186*k,.314*k],
    [h+.228*k,.362*k],[h+.349*k,.079*k],[h+.383*k,.113*k]],16)
  t.post(brass,at,h+.311*k,h+1.942*k,.031*k,.022*k,7)
  const g=turn(f,0,0,.85,.52678)
  ring(t,brass,g,0,y,0,.758*k,.034*k,.171,31)
  ring(t,gilt,f,0,y,0,.661*k,.025*k,1.234,27)
  ring(t,gilt,f,0,y,0,.667*k,.029*k,1.301,27)
  for(let i=0;i<4;i++){
    const d=(.51+.067*i)*k,j=turn(f,0,0,cos(i*.819),sin(i*.819))
    ring(t,i%2?gilt:brass,j,0,y,0,d,.012*k,.072*i,22)
  }
  sphere(w.body.iron,gilt,f,0,y,0,.159*k,13)
  for(let j=0;j<7;j++){
    const a=j*tau/7,r=(.271+.053*j)*k,x=r*sin(a),n=r*cos(a)
    const v=y+.22*k*cos(a)
    rod(t,brass,f.pos(0,y,0),f.pos(x,v,n),.011*k)
    sphere(t,j%2?malachite:0xb76c3d,f,x,v,n,(j%4===0?.076:.049)*k,8)
  }
  sphere(t,gilt,f,0,h+1.967*k,0,.069*k)
}

function drawers(w:Chapel,f:Frame,h:number,kind:number){
  const c=kind%2?vermillion:malachite,b=w.body.wood
  const h0=h+.119
  b.box(c,f,0,h+.062,0,2.964,.112,.914)
  for(const s of sides){
    b.box(walnut,f,0,h0,s*.457,3.019,.138,.059)
    b.box(walnut,f,1.477*s,h0,0,.069,.138,.911)
  }
  for(let i=0;i<9;i++){
    const u=(i-4)*.308
    for(const s of sides){
      const n=s*.193
      const k=(i%3+1)*.106
      if(kind===1||kind===4)vase(w,f,u,h0,n,.379+k,i%2?0xc6d4d7:0xc2a064)
      else{
        const at=f.point(u,n),metal=i%3===0?0xc8b69e:brass
        w.trim.iron.post(metal,at,h0,h0+.023,.104,.104,10)
        w.trim.iron.post(i%2?malachite:0xb44930,at,h0+.023,h0+.044,.056,.073,11)
        sphere(w.fine.iron,metal,f,u,h0+.043,n,.052,6,.022)
      }
    }
  }
  for(const s of sides){
    const y=h0+.37
    for(const x of [-1.46,0,1.46])b.box(walnut,f,x,h0+.189,.458*s,.028,.371,.038)
    b.box(walnut,f,0,y,.461*s,3.005,.047,.045)
    b.box(walnut,f,s*1.468,y,0,.038,.045,.939)
  }
  w.trim.get('crownGlass').quad(0xcfd6cf,f.pos(-1.472,h0+.376,-.461),f.pos(-1.472,h0+.376,.461),
    f.pos(1.472,h0+.376,.461),f.pos(1.472,h0+.376,-.461),1,3)
}

function dial(w:Chapel,f:Frame){
  const {body,trim}=w
  const b=body.wood
  b.box(walnut,f,0,1.877,.084,.832,3.522,.421)
  b.box(ebony,f,0,3.194,.197,1.364,1.563,.571)
  b.box(walnut,f,0,3.988,.211,1.567,.114,.713)
  b.box(ebony,f,0,.423,.127,1.245,.782,.479)
  raised(trim.wood,0x603824,f,0,1.687,.311,.668,1.368,.036,.023)
  for(const y of [.813,2.448,3.998])trim.iron.box(brass,f,0,y,.491,1.417,.07,.07)
  sphere(trim.iron,gilt,f,0,1.374,.387,.131)
  trim.iron.post(brass,f.point(0,.352),1.334,2.576,.021)
  const p=(a:number,r:number,d=.531)=>f.pos(r*cos(a),3.238+r*sin(a),d)
  for(let i=0;i<36;i++)body.stone.tri(cream,p(0,0),p(i*tau/36,.539),p((i+1)*tau/36,.539))
  outline(trim.iron,gilt,f,0,3.238,.557,.547,.547,.046,21)
  for(let i=0;i<12;i++){
    const a=i*tau/12
    rod(trim.iron,ebony,p(a,.414,.551),p(a,.512,.551),.014)
  }
  rod(trim.iron,ebony,p(0,0,.578),p(3.278,.332,.578),.023)
  rod(trim.iron,ebony,p(0,0,.594),p(Math.PI,.411,.594),.014)
  for(const s of sides)scroll(w,f,0,4,.232,s*.626,.428)
}

function trophy(w:Chapel,f:Frame){
  const {trim}=w,p=f.pos
  const panel=(a:number,r:number)=>p(r*cos(a),2.886+r*sin(a),.133+.296*(1-r*r))
  for(let i=0;i<26;i++){
    const a=i*tau/26,b=(i+1)*tau/26
    for(const r of [.231,.442,.641,.81]){
      const prev=r>.8?.641:r>.6?.442:r>.4?.231:0
      trim.iron.quad(i%2?0x7d7164:0x9e8d75,panel(a,prev),panel(b,prev),panel(b,r),panel(a,r))
    }
    sphere(w.fine.iron,gilt,f,.73*cos(a),2.886+.73*sin(a),.272,.031,5)
  }
  sphere(trim.iron,brass,f,0,2.886,.42,.217,9,.196)
  for(const s of sides){
    const at=(u:number,d:number,z:number):V=>p(s*(u*.662-d*.748),2.887+u*.749+d*.663,z)
    rod(trim.wood,ebony,at(1.12,0,.067),at(1.754,0,.067),.043)
    rod(trim.iron,gilt,at(1.14,-.28,.071),at(1.14,.28,.071),.036)
    trim.iron.tri(0xb1a78f,at(1.121,.097,.063),at(1.121,-.097,.063),at(-1.973,0,.063))
  }
}

export function collections(w:Chapel){
  const sculpture=new Studio()
  for(const [i,x] of hallPosts.entries())for(const s of sides){
    const f=turn(hall,x,s*4.68,-s,0)
    const y=base(w,f,true)
    if(i===2||i===3)orrery(w,f,y,.693)
    else if((i%2===0)===(s===1))portrait(w,sculpture,f,y,i)
    else amphora(w,f,0,y,0,1.186,i<4)
    for(const side of sides)w.trim.iron.box(brass,f,side*.457,y-.278,.511,.041,.045,.026)
  }
  for(const [i,x] of cabinets.entries())for(const s of sides){
    const f=turn(hall,x,s*2.71,-s,0)
    const y=base(w,f,false)
    const id=(i*2+(s>0?1:0))%6
    if(id===1||id===2||id===4)drawers(w,f,y,id)
    if(id===3){
      orrery(w,f,y,.746)
      for(const d of sides)vase(w,f,d*.883,y,.127,1.213,d>0?cream:0x57534c)
    }
    if(id===0||id===5){
      for(let j=-2;j<=2;j++){
        const k=1.131-.242*Math.abs(j)
        amphora(w,f,.615*j,y,.112*cos(j),k,id>0)
      }
    }
    const label=['V','VII','X','XIV','XX','XXI'][id]
    w.trim.wood.box(paper,f,0,y-.261,.596,.417,.168,.061)
    lettering(w.fine.iron,ebony,f,0,y-.293,.639,label,.089,.294)
  }
  for(const x of cuts)for(const s of sides)for(const z of sides){
    const f=turn(hall,x+z*.169,s*2.917,0,-z)
    if(z*s===1)dial(w,f)
    else trophy(w,f)
  }
  sculpture.finish(w.trim,'Portrætter i marmor')
}
