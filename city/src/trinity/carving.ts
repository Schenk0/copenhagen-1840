import {type Batch, type Frame, type P, type V} from '../geometry'
import {rod} from '../moulding'
import {tau} from './site'

export const sandstone=0xcab596, ledge=0xb5a285, lightStone=0xdfcca9, granite=0x9b8e81
export const gunmetal=0x403b34, lead=0x6a6860, verdigris=0x719380, gold=0xf5c15f

export function turnings(b:Batch,c:number,f:Frame,x:number,n:number,profile:P[],sides:number,offset=0){
  const at=(i:number,j:number):V=>{
    const a=offset+i*tau/sides
    return f.pos(x+Math.cos(a)*profile[j][1],profile[j][0],n+Math.sin(a)*profile[j][1])
  }
  for(let j=1;j<profile.length;j++){
    const [y0,r0]=profile[j-1],[y1,r1]=profile[j]
    const len=Math.hypot(y1-y0,r1-r0)
    const w=tau*Math.max(r0,r1)/sides
    for(let i=0;i<sides;i++){
      const a=at(i,j-1),d=at(i,j),e=at(i+1,j),g=at(i+1,j-1)
      if(r1)b.tri(c,a,d,e,[i*w,0],[i*w,len],[(i+1)*w,len])
      if(r0)b.tri(c,a,e,g,[i*w,0],[(i+1)*w,len],[(i+1)*w,0])
    }
  }
}

export function sphere(b:Batch,c:number,f:Frame,x:number,h:number,n:number,r:number,sides=8,y=r){
  const count=Math.ceil(sides*.5)
  turnings(b,c,f,x,n,Array.from({length:count+1},(_,i)=>
    [h-y*Math.cos(i*Math.PI/count),r*Math.sin(i*Math.PI/count)]),sides)
}

// The two halves of each pointed arch are circular. A depth profile
// around them gives a real reveal, chamfer, fillet and drip edge.
export function pointed(f:Frame,x:number,spring:number,half:number,rise:number){
  if(rise<half)return (a:number,w:number,n:number)=>
    f.pos(x+Math.sin(a*Math.PI*.5)*(half+w),spring+Math.cos(a*Math.PI*.5)*(rise+w),n)
  const r=(half*half+rise*rise)/(2*half), set=r-half
  const extent=Math.acos(set/r)
  return (a:number,w:number,n:number):V=>{
    const t=(r+w)/r,u=extent*(1-Math.abs(a))
    return f.pos(x+Math.sign(a)*(Math.cos(u)*r-set)*t,spring+Math.sin(u)*(r+w),n)
  }
}

type Sweep=(a:number,w:number,n:number)=>V
export function mould(b:Batch,c:number,at:Sweep,profile:P[],steps=16){
  for(let j=1;j<profile.length;j++){
    const [offset,z]=profile[j-1],[out,n]=profile[j]
    for(let i=0;i<steps;i++){
      const a=2*i/steps-1,d=2*(i+1)/steps-1
      b.quad(c,at(a,offset,z),at(a,out,n),at(d,out,n),at(d,offset,z))
    }
  }
}
export function archTop(b:Batch,c:number,at:Sweep,n:number,above:number,steps=16){
  for(let i=0;i<steps;i++){
    const a=at(2*i/steps-1,0,n),d=at(2*(i+1)/steps-1,0,n)
    b.quad(c,a,[a[0],above,a[2]],[d[0],above,d[2]],d)
  }
}
export function outline(b:Batch,c:number,f:Frame,x:number,h:number,n:number,rx:number,ry:number,width:number,steps=16){
  const p=(j:number)=>f.pos(x+rx*Math.cos(tau*j/steps),h+ry*Math.sin(tau*j/steps),n)
  for(let j=0;j<steps;j++)rod(b,c,p(j),p(j+1),width,5)
}

export function tongue(b:Batch,c:number,f:Frame,x:number,y:number,n:number,points:P[],size:number){
  for(let i=1;i<points.length;i++){
    const [a,h]=points[i-1],[u,v]=points[i]
    rod(b,c,f.pos(x+a,y+h,n),f.pos(x+u,y+v,n),size,5)
  }
}

export function fold(b:Batch,c:number,f:Frame,x:number,low:number,high:number,profile:P[]){
  for(let j=1;j<profile.length;j++){
    const [u,n]=profile[j-1],[v,m]=profile[j]
    b.quad(c,f.pos(x+u,low,n),f.pos(x+u,high,n),f.pos(x+v,high,m),f.pos(x+v,low,m))
  }
}
