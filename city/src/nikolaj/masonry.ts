import earcut from 'earcut'
import {Batch, type Frame, type P} from '../geometry'
import {Work} from '../mason'
import {course,raised} from '../moulding'

export const fired=0xab7361, carved=0xb99d80, sill=0x93806c, lime=0xd5c8ae, wrought=0x413b32
export const sides=[-1,1]

export class Tower {
  body=new Work()
  dress=new Work()
  close=new Work()
  room=new Work()
  fittings=new Work()
  windows=new Batch()
}

export type Opening={x:number;y:number;r:number;spring:number;rise?:number;round?:boolean}

// Two circular arcs meet at the crown of the pointed arches. The
// Renaissance windows use the same construction with coincident centres.
export function arch(h:Opening,t:number,extra=0):P{
  const {x,r,rise=r,spring}=h
  const offset=(rise*rise-r*r)/(2*r)
  const radius=r+offset+extra
  const angle=(1-Math.abs(t))*Math.acos(offset/radius)
  return [x+(t<0?-1:1)*(radius*Math.cos(angle)-offset),spring+Math.sin(angle)*radius]
}
export function line(h:Opening,extra=0):P[]{
  const {x,y,r,spring}=h
  if(h.round){
    return Array.from({length:36},(_,i)=>[x+Math.cos(i*Math.PI/18)*(r+extra),spring+Math.sin(i*Math.PI/18)*(r+extra)])
  }
  const count=r>.865?12:7
  const curve=Array.from({length:count*2+1},(_,i)=>arch(h,i/count-1,extra))
  return [[x-r-extra,y],...curve,[x+r+extra,y]]
}

function face(b:Batch,c:number,g:Frame,points:P[],indices:number[],depth:number,reverse=false){
  const vertices=points.map(([x,y])=>g.pos(x,y,depth))
  for(let i=0;i<indices.length;i+=3){
    const l=indices[i],m=indices[i+(reverse?2:1)],r=indices[i+(reverse?1:2)]
    b.tri(c,vertices[l],vertices[m],vertices[r],points[l],points[m],points[r])
  }
}

export function panel(b:Batch,c:number,g:Frame,p:P[],n=0){
  face(b,c,g,p,earcut(p.flat()),n)
}

export function reveal(b:Batch,c:number,g:Frame,p:P[],n:number,q:P[],k:number,closed=false){
  for(let i=0;i<p.length-(closed?0:1);i++){
    const j=(i+1)%p.length
    b.quad(c,g.pos(...p[i],n),g.pos(...p[j],n),g.pos(...q[j],k),g.pos(...q[i],k))
  }
}

export function screen(w:Tower,g:Frame,l:number,r:number,y:number,top:number,depth:number,holes:Opening[],tint=fired,inside=lime,material:'red'|'wood'='red'){
  const a=w.body.get(material)
  const p:P[]=[[l,y],[l,top],[r,top],[r,y]]
  const starts:number[]=[]
  for(const h of holes){
    const edge=line(h)
    starts.push(p.length)
    p.push(...edge)
    reveal(a,tint,g,edge,0,edge,-depth,true)
  }
  const indices=earcut(p.flat(),starts)
  face(a,tint,g,p,indices,0,true)
  if(inside)face(w.body.get('whitewash'),inside,g,p,indices,-depth)
}

export function surround(b:Batch,c:number,g:Frame,h:Opening,n:number,profile:P[]){
  let [offset,d]=profile[0]
  let p=line(h,offset)
  for(const [a,z] of profile.slice(1)){
    const q=line(h,a)
    reveal(b,c,g,p,n+d,q,n+z,h.round)
    p=q
    d=z
  }
}

// Individual headers turn around arches. The brick courses resume at
// the springing line, including on the two halves of a pointed head.
export function head(b:Batch,c:number,g:Frame,h:Opening,inner:number,width:number,n:number,d:number,blocks=17){
  const span=2/blocks
  for(let i=0;i<blocks;i++){
    const t=-1+span*i
    const a=arch(h,t+.0016,inner),e=arch(h,t+span-.0016,inner)
    const p=arch(h,t+.0016,inner+width),q=arch(h,t+span-.0016,inner+width)
    const z=n+d+(i===Math.floor(blocks/2)?.022:.005*Math.cos(i*25.8))
    b.quad(c,g.pos(...a,z),g.pos(...p,z),g.pos(...q,z),g.pos(...e,z))
    reveal(b,c,g,[a,p,q,e],z,[a,p,q,e],n,true)
  }
}

export function pediment(b:Work,g:Frame,x:number,y:number,r:number,c=carved,n=0){
  const rise=.445*r
  const u=r+.084
  const f=b.stone
  course(f,c,g,x-u,x+u,y,[[-.156,n],[-.131,n+.108],[-.076,n+.132],[-.056,n+.22],[.031,n+.23],[.066,n+.132],[.066,n]])
  const z=n+.114
  panel(b.get('red'),0x8e5748,g,[[x-r,y],[x,y+rise],[x+r,y]],z)
  for(const s of sides){
    const a=g.pos(x,y+rise,z),e=g.pos(x+s*r,y,z)
    const f0=g.pos(x,y+rise+.093,z),f1=g.pos(x+s*r,y+.093,z)
    const q=g.pos(x,y+rise,z+.106),p=g.pos(x+s*r,y,z+.106)
    const t=g.pos(x,y+rise+.156,z+.16),v=g.pos(x+s*r,y+.156,z+.16)
    f.quad(c,a,e,p,q)
    f.quad(c,q,p,v,t)
    f.quad(c,t,v,f1,f0)
    f.quad(c,f0,f1,g.pos(x+s*r,y+.093,n),g.pos(x,y+rise+.093,n))
    f.quad(c,e,f1,v,p)
    raised(f,sill,g,x+s*(r-.124),y-.285,n-.018,.17,.265,.133,.024)
  }
}
