import {along,dist,type Frame,type P,type V} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {type Chapel,cream,grey,iron,pier,plaster} from './craft'
import {arcade,end,garden,north,outer,right,south,spring,stride,threshold,vaultTop,wall,westEdge,xAt} from './kapelSite'
import {axis,pt,side} from './petriSite'
import {tau} from './site'

function cap(w:Chapel,f:Frame,x:number,n:number){
  const b=w.body.get('whitewash')
  const d=.317
  turnings(b,plaster,f,x,n,[
    [threshold,d+.068],[threshold+.273,d+.068],[threshold+.381,d],
    [spring-.231,d],[spring-.163,d+.044],[spring-.083,d+.055],[spring-.027,d+.111],[spring+.043,d+.113],[spring+.12,d],
  ],8,Math.PI/8)
}

// Four plaster webs, with an independent edge curve at each side.
// Interpolate the actual corners instead of squaring up the west wing.
function vault(w:Chapel,ring:P[],ornament:boolean){
  const lime=w.body.get('whitewash')
  const cx=ring.reduce((s,p)=>s+.25*p[0],0),cz=ring.reduce((s,p)=>s+.25*p[1],0)
  for(const [i,[x,z]] of ring.entries()){
    const [u,v]=ring[(i+1)%4]
    const point=(k:number,j:number):V=>{
      const a=.5-.5*Math.cos(Math.PI*k/10),b=1-Math.cos(Math.PI*j/16)
      const t=1-b,q=t*(a*2-1)
      const height=spring+(vaultTop-spring-.258*t)*Math.sqrt(1-q*q)
      return [cx*b+(x+a*(u-x))*t,height,cz*b+(z+a*(v-z))*t]
    }
    const below=([x,h,z]:V,a:number):V=>[x,h-a,z]
    for(let j=0;j<8;j++){
      for(let k=0;k<10;k++){
        if(j===7)lime.tri(plaster,point(k,j),point(k,j+1),point(k+1,j))
        else lime.quad(plaster,point(k,j),point(k,j+1),point(k+1,j+1),point(k+1,j))
      }
      const a=point(0,j),b=point(0,j+1)
      rod(lime,cream,below(a,.034),below(b,.034),.089,7)
      rod(lime,plaster,below(a,.096),below(b,.096),.045,6)
    }
  }
  if(!ornament)return
  const f=along([cx,cz],[cx+1,cz])
  sphere(w.body.stone,cream,f,0,vaultTop-.106,0,.182,9,.108)
  for(let i=0;i<8;i++){
    const a=i*tau/8
    sphere(w.trim.stone,cream,f,.196*Math.cos(a),vaultTop-.139,.196*Math.sin(a),.089,6,.059)
  }
}

function bay(w:Chapel,a:P,b:P,bar:boolean,divider=false){
  const f=along(a,b),len=dist(a,b),u=len*.5
  const lime=w.body.get('whitewash')
  const r=divider?1.744:u-.237,h=divider?2.846:spring
  const edge=archFace(f,u,h,r,divider?1.411:2.144)
  const thickness=divider?.315:.126
  for(const s of sides){
    lime.box(plaster,f,u+s*(u+r)*.5,h*.5,0,u-r,h,.299+thickness)
    lime.box(cream,f,u+s*(r+.096),h-.092,.011,.352,.137,.396+thickness)
  }
  for(const z of [-thickness,thickness]){
    for(let j=0;j<18;j++){
      const left=edge(j*Math.PI/18,0,z),right=edge((j+1)*Math.PI/18,0,z)
      lime.quad(plaster,left,[left[0],6.019,left[2]],[right[0],6.019,right[2]],right)
    }
    bead(lime,cream,edge,0,z-.032,.086,17)
  }
  for(let j=0;j<18;j++){
    const a=j*Math.PI/18,b=(j+1)*Math.PI/18
    lime.quad(cream,edge(a,0,-thickness),edge(a,0,thickness),edge(b,0,thickness),edge(b,0,-thickness))
  }
  if(!bar)return
  w.body.iron.box(iron,f,u,h+.187,0,len-.119,.039,.049)
  for(const s of sides)w.trim.iron.box(iron,f,u+s*(r-.057),h+.187,0,.108,.146,.094)
}

function lattice(w:Chapel,f:Frame,x:number,r:number,id:number){
  const {body,trim,fine}=w
  const h=2.613,n=.015
  const arch=archFace(f,x,h,r,.578)
  const lime=body.get('whitewash')
  for(const z of [-.143,.143]){
    for(let j=0;j<14;j++){
      const a=arch(j*Math.PI/14,0,z),b=arch((j+1)*Math.PI/14,0,z)
      lime.quad(plaster,a,[a[0],3.738,a[2]],[b[0],3.738,b[2]],b)
    }
    bead(lime,cream,arch,.005,z-.027,.127,14)
  }
  for(let j=0;j<14;j++){
    const a=j*Math.PI/14,b=(j+1)*Math.PI/14
    lime.quad(cream,arch(a,0,-.143),arch(a,0,.143),arch(b,0,.143),arch(b,0,-.143))
  }
  for(const s of sides){
    lime.box(cream,f,x+s*(r+.052),h*.5,.144,.146,h,.13)
    lime.box(cream,f,x+s*(r+.096),h-.056,.156,.293,.143,.177)
  }
  const tone=id%3===0?0x493e32:iron
  for(let j=-5;j<=5;j++){
    const u=j*r/5
    body.iron.box(tone,f,x+u,(threshold+h)*.5,n,j===0?.061:.031,h-threshold,.046)
    if(j%2)continue
    for(const y of [.487,2.284]){
      sphere(trim.iron,id%4===0?0x9a703e:tone,f,x+u,y,n,.047,6)
      trim.iron.post(tone,f.point(x+u,n),y+.033,y+.164,.029,.003,6)
    }
    rod(trim.iron,tone,f.pos(x,h-.004,n),f.pos(x+u,h+.579*Math.sqrt(1-(u/r)**2),n),.016,5)
  }
  for(const y of [.349,1.261,2.086,h])body.iron.box(tone,f,x,y,n,2*r,.057,.063)
  for(let i=0;i<5;i++){
    const u=x+r*(i*.4-.8)
    for(const s of sides){
      const curl=(t:number)=>f.pos(u+s*(.163*r+.037*r*Math.sin(t*5.47)-.036*r*t),1.299+.759*t,n+.023)
      for(let j=0;j<4;j++)rod(fine.iron,tone,curl(j/4),curl((j+1)/4),.011,4)
    }
  }
  body.iron.box(tone,f,x-.104,1.211,n+.041,.203,.264,.039)
}

function screen(w:Chapel,i:number){
  const {body,trim}=w
  const f=side(xAt(i+.5),arcade,-1,0),d=stride*.5,r=.881
  const lime=body.get('whitewash')
  for(const s of sides){
    const x=s*stride*.25
    lattice(w,f,x,r,i*2+(s>0?1:0))
    lime.box(plaster,f,s*(d+d*.5+r)*.5,1.853,0,d*.5-r,3.737,.292)
    lime.box(plaster,f,s*(d+.401)*.5,4.939,0,d-.396,2.419,.292)
  }
  lime.box(plaster,f,0,1.859,0,d-2*r,3.734,.292)
  const ring=(j:number,z:number)=>f.pos(.406*Math.sin(j*tau/20),4.397+.501*Math.cos(j*tau/20),z)
  for(const z of [-.146,.146]){
    for(let j=0;j<20;j++){
      const a=ring(j,z),b=ring(j+1,z)
      const h=j>4&&j<15?3.723:6.115
      lime.quad(plaster,a,[a[0],h,a[2]],[b[0],h,b[2]],b)
      if(z>0)lime.quad(cream,a,b,ring(j+1,-z),ring(j,-z))
    }
  }
  for(let j=0;j<12;j++)trim.iron.post(iron,axis.point(xAt(i+.5),arcade+.263+j*.368),threshold,3.024,.017,.017,5)
  body.iron.box(iron,axis,xAt(i+.5),3.008,(north+arcade)*.5,.043,.059,north-arcade)
}

export function groins(w:Chapel){
  const front=south+wall*.632,back=north-wall*.633
  const grid=(i:number,n:number)=>pt(i===0?westEdge(n)+wall*.58:i===10?right-wall*.546:xAt(i),n)
  for(let i=0;i<=10;i++){
    if(i>0&&i<10){
      cap(w,axis,xAt(i),arcade)
      bay(w,grid(i,front),grid(i,arcade),true,i===5)
      const endWall=i===4||i===5||i===1
      if(endWall){
        pier(w.body.get('whitewash'),plaster,axis,xAt(i)-.139,xAt(i)+.139,threshold,6.158,(arcade+back)*.5,back-arcade+.113)
      }else bay(w,grid(i,arcade),grid(i,back),false)
    }
    if(i===10)break
    for(const [n,b] of [[front,arcade],[arcade,back]]){
      vault(w,[grid(i,n),grid(i+1,n),grid(i+1,b),grid(i,b)],n===front||i===0||i===4)
    }
    bay(w,grid(i,arcade),grid(i+1,arcade),false)
    if(i!==0&&i!==4)screen(w,i)
  }
  for(const west of [false,true]){
    const x=west?xAt(1):xAt(4),u=garden(west,north)
    pier(w.body.get('whitewash'),plaster,axis,Math.min(x,u)-.541,Math.max(x,u)+.541,threshold,6.213,back-.117,.272)
    const vertex=(i:number,outerSide:boolean)=>{
      const n=north-.261+(end-north-.044)*i/4
      const x=outerSide?outer(west,n):garden(west,n)
      return pt(x+(wall*.64*(west===outerSide?1:-1)),n)
    }
    for(let i=0;i<4;i++){
      const a=vertex(i,true),b=vertex(i,false)
      vault(w,[a,b,vertex(i+1,false),vertex(i+1,true)],true)
      bay(w,a,b,true)
    }
  }
  w.body.stone.box(grey,axis,(xAt(10)+xAt(0))*.5,6.18,arcade,right-xAt(0),.108,10.168)
}
