import type {Frame,P,V} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,rod} from '../moulding'
import {glass,fanlight} from '../windows'
import {sphere,tongue} from '../trinity/carving'
import {type Workshop,cream,shadow,deep,light,sandstone} from './craft'
import {tau} from './site'

export const silver=0xd5c8af,pearl=0xefe6d2,baseStone=0xad8474,rose=0xc89986
export const darkOak=0x31443a,slate=0x4e5053,archDepth=.302
export const green=0x36473e

export function star(w:Workshop,f:Frame,x:number,h:number,n:number,r:number,count=8,c=0xa78357){
  const at=(a:number,l:number,d=0)=>f.pos(x+l*Math.sin(a),h+l*Math.cos(a),n+d)
  for(let i=0;i<count;i++){
    const a=i*tau/count,t=at(a,r),p=at(0,0,r*.119)
    for(const s of sides)w.trim.iron.tri(s>0?c:0x9c7658,p,t,at(a+s*Math.PI/count,.321*r))
  }
}

export function lotus(w:Workshop,f:Frame,x:number,h:number,n:number,r:number){
  for(const s of sides){
    const u=x+r*s*.536
    const points:P[]=Array.from({length:15},(_,j)=>{
      const a=j*.638,radius=.172*r*(1-j/19)
      return [radius*Math.sin(a)*s,radius*Math.cos(a)]
    })
    tongue(w.trim.stone,pearl,f,u,h+.009,n,points,.039*r)
    w.trim.stone.box(sandstone,f,u,h-.026,n-.064*r,.262*r,.254*r,.134*r)
    for(let i=0;i<3;i++){
      const bottom=f.pos(x+i*.101*r*s,h-.358*r,n-.106*r)
      const mid=f.pos(x+.149*i*r*s,h-.096*r,n)
      const edge=f.pos(x+(.074+.153*i)*s*r,h+.062*r,n)
      w.trim.stone.tri(pearl,bottom,mid,edge)
      rod(w.fine.stone,light,bottom,edge,.024*r,4)
    }
  }
}

export function honour(w:Workshop,f:Frame,l:number,r:number,h:number,ornate=true,n=0){
  const courseAt=(offset:number,d:number)=>[offset,n+d] as P
  course(w.body.stone,silver,f,l,r,h,[
    courseAt(-1.184,-.291),courseAt(-1.172,.219),courseAt(-1.002,.214),courseAt(-.913,.326),
    courseAt(-.814,.322),courseAt(-.791,.254),courseAt(-.494,.278),courseAt(-.433,.346),
    courseAt(-.388,.415),courseAt(-.256,.43),courseAt(-.178,.578),courseAt(-.039,.594),courseAt(0,-.214),
  ])
  if(!ornate)return
  w.trim.stone.box(rose,f,(l+r)/2,h-.638,n+.316,r-l,.322,.127)
  const steps=Math.round((r-l)/.364)
  for(let i=0;i<steps;i++){
    const x=l+(i+.5)*(r-l)/steps,y=h-.648
    w.trim.stone.box(0xd0a288,f,x,y,n+.391,.181,.315,.046)
    for(const s of sides)w.fine.stone.tri(cream,f.pos(x,y-.149,n+.414),f.pos(x+s*.129,y+.086,n+.414),f.pos(x,y+.13,n+.455))
  }
}

export function pilaster(w:Workshop,f:Frame,x:number,low:number,high:number,width:number,decorated=true,n=0){
  const {body,trim}=w
  const p=body.get('whitewash')
  const h=high-low
  p.box(0xe1d0ae,f,x,(low+high)*.5,n+.064,width,h,.334)
  body.stone.box(baseStone,f,x,low-.183,n+.114,width+.238,.429,.594)
  course(trim.stone,cream,f,x-width*.5-.093,x+width*.5+.093,low,[
    [-.148,n-.221],[-.117,n+.338],[.031,n+.388],[.098,n+.377],[.116,n+.331],[.207,n+.291],[.244,n+.102],
  ])
  const y=high-.386
  trim.stone.box(cream,f,x,y,n+.249,width+.152,.328,.307)
  trim.stone.box(pearl,f,x,high-.103,n+.211,width+.414,.181,.482)
  if(decorated)lotus(w,f,x,y,n+.444,width*.781)
}

// Malling divided the tall schoolroom casements into nine small-paned
// sashes with a very shallow curved head and a spear at the principal stiles.
export function studyWindow(w:Workshop,f:Frame,x:number,y:number,n:number,width:number,height:number,id:number,lights=3,rows=3){
  const {body,trim,fine}=w
  const top=y+height,half=width/2
  const z=n-archDepth
  const at=f.pos
  const step=width/lights
  for(let j=0;j<lights;j++){
    const a=x-half+j*step,b=a+step
    glass(body.panes,green,id+j,at(a,y,z),at(a,top,z),at(b,top,z),at(b,y,z),fanlight)
    for(let k=1;k<3;k++)fine.wood.box(0x415344,f,a+step*k/3,y+height/2,z+.021,.028,height,.044)
  }
  for(const s of sides){
    const a=x+s*half
    body.stone.box(cream,f,a+.057*s,y+height/2,z+.107,.153,height+.046,.437)
    trim.stone.box(shadow,f,a+.147*s,y+height/2,n+.016,.067,height+.117,.203)
    trim.stone.box(cream,f,x+s*(half-.179),y-.204,n-.014,.319,.201,.329)
    for(let j=0;j<2;j++)sphere(fine.stone,cream,f,x+s*(half-.166),y-.248-j*.149,n+.081-j*.137,.098-j*.027,7)
  }
  body.stone.box(pearl,f,x,y-.081,n-.053,width+.465,.153,.551)
  trim.stone.box(deep,f,x,y-.18,n-.043,width+.141,.065,.492)
  body.stone.box(cream,f,x,top+.035,z+.151,width+.301,.166,.404)
  for(let i=0;i<=lights;i++){
    const u=x-half+step*i
    trim.wood.box(darkOak,f,u,y+.5*height,z+.038,.104,height,.104)
    for(const s of sides){
      const a=u+s*.033
      const p=at(a,top-.153,z+.118)
      fine.wood.tri(darkOak,p,at(a+s*.156,top-.288,z+.117),at(a,top-.451,z+.136))
      rod(fine.wood,darkOak,p,at(a+s*.16,top-.016,z+.093),.039,6)
    }
  }
  for(let i=0;i<=rows*3;i++){
    const h=y+height*i/(rows*3)
    const b=i%3?.031:.088
    if(i%3)fine.wood.box(0x425346,f,x,h,z+.026,width,b,b)
    else trim.wood.box(darkOak,f,x,h,z+.036,width,b,b)
  }
}

export function lancets(w:Workshop,f:Frame,x:number,h:number,n:number,r:number,deeply=false){
  const {body,trim}=w
  const z=n-.274
  const ring=archFace(f,x,h,r,r)
  const count=24
  const at=(a:number,d:number,t:number)=>ring(a,d,t)
  for(let i=0;i<count;i++){
    const a=Math.PI*i/count,b=Math.PI*(i+1)/count
    const p=f.pos(x,h,z)
    const q=(angle:number):P=>[.5+.497*Math.cos(angle),.001+.996*Math.sin(angle)]
    const id=163+(Math.trunc(120+x)%32)
    const uv=([u,v]:P):P=>[id+u,fanlight+1+v]
    body.panes.tri(green,p,at(a,0,z),at(b,0,z),uv([.5,.001]),uv(q(a)),uv(q(b)))
    body.stone.quad(shadow,at(a,0,z),at(a,0,n),at(b,0,n),at(b,0,z))
  }
  for(let j=0;j<(deeply?4:1);j++){
    const d=j*.243,l=n+j*.276
    bead(body.stone,cream,ring,d+.098,l,.123,22)
    for(let k=0;k<count;k++){
      const a=k*Math.PI/count,b=(k+1)*Math.PI/count
      body.stone.quad(cream,at(a,d+.162,l-.008),at(a,d+.263,l+.228),at(b,d+.263,l+.228),at(b,d+.162,l-.008))
    }
  }
  for(let j=0;j<3;j++){
    const u=(j-1)*r*.613
    const high=Math.sqrt(r*r-u*u)*.962
    for(const s of sides){
      const p=(a:number):V=>f.pos(x+u+s*.313*r*(1-a*a),h+high*a,z+.079)
      for(let i=0;i<6;i++)rod(trim.wood,darkOak,p(i/6),p((i+1)/6),.046,6)
    }
  }
  trim.wood.box(green,f,x,h,z+.073,2*r,.092,.146)
  bead(trim.wood,green,ring,-.029,z+.05,.059)
}
