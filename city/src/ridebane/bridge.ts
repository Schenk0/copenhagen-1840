import type {Group} from 'three'
import {type Batch,random,type Frame,type P,type V} from '../geometry'
import {arch,archFace,bead,sides,Work} from '../mason'
import {raised} from '../moulding'
import {barrier} from '../world'
import type {YardWork} from '../wing'
import {dress} from '../models'
import {bed,bridge,deck,fan,lane,line,pt,rim} from './site'

const {mid,half,edge,kerb}=bridge
const {cos,sin,PI}=Math
const marble=0xe0d5c1,shade=0x9c9081,light=0xd6c6ab
const weather=0xa5947d,ochre=0xcab798
const span=8.344
const low=-1.071
const lip=-.189

function foundation({body,trim}:YardWork,f:Frame){
  const at=dress(f)
  for(const s of [-1,0,1]){
    const x=s*span
    const l=x-(s===0?3.975:3.353),r=2*x-l
    const height=s===0?1.648:1.393
    const arc=archFace(f,x,low,r-x,height)
    // Face each spandrel up to the curving string course. The vault
    // itself is built across all three traffic lanes.
    const top=(w:number)=>f.pos(w,bed(mid+w)+lip,0)
    for(let i=0;i<32;i++){
      const a=i/32*PI,b=(i+1)/32*PI
      const u=x+(r-x)*cos(a),v=x+(r-x)*cos(b)
      body.stone.quad(i%5===1?weather:0xb4a58c,arc(a,0,0),arc(b,0,0),top(v),top(u))
      body.stone.quad(0x736453,arc(a,0,0),arc(b,0,0),arc(b,0,-edge),arc(a,0,-edge))
    }
    arch(trim.stone,ochre,arc,-.015,.181,-.041,.124,19)
    bead(trim.stone,light,arc,.113,.079,.049,32)
    bead(trim.stone,shade,arc,.173,.041,.039,32)
    at('shellKey',x,low+height+.064,.128,0,[.699,.389,.635],0,0,0xccc6bc)
    for(const dir of sides){
      const u=dir<0?l:r
      let v=(s+dir*.5)*span
      if(Math.abs(v)>11)v=dir*13.576
      body.stone.quad(weather,f.pos(u,low,0),f.pos(v,low,0),top(v),top(u))
      body.stone.quad(0x837b65,f.pos(u,low,0),f.pos(u,low,-edge),
        f.pos(u,-1.7,-edge),f.pos(u,-1.7,0))
    }
    if(!s)continue
    const a=4.478*s
    body.stone.box(0x817462,f,a,-1.398,-edge*.5,1.119,.579,edge+.186)
    body.stone.box(weather,f,a,-1.112,-edge*.5,1.103,.154,edge+.286)
    body.stone.box(ochre,f,a,-1.037,-edge*.5,1.217,.069,edge+.337)
    at(s<0?'cameoKing':'cameoQueen',a,-.072,.043,0,[1.011,1.007,.878],0,0,0xe3dbc9)
  }
  for(const s of sides){
    body.stone.box(shade,f,12.681*s,-.589,-edge*.5,1.968,1.741,edge+.095)
    for(let i=0;i<5;i++){
      const u=12.724*s,y=-1.234+i*.326
      trim.stone.box(i%2?weather:ochre,f,u,y,.043,1.948,.319,.032)
    }
  }
}

function roadway({body,trim}:YardWork){
  const r=random(1739)
  const setts=body.get('graniteSetts')
  const road=(t:number,x:number,h=0)=>lane.pos(t,bed(t)+h,x)
  const slab=(t:number,x:number,y=0)=>lane.pos(t,bed(t)+rim(t)+y,x)
  const uv=(t:number,x:number):P=>[t*.556,x*.605]
  const n=48
  for(let i=0;i<n;i++){
    const a=mid-half+2*half*i/n,b=mid-half+2*half*(i+1)/n
    const face=0xe2ddd8
    setts.tri(face,road(a,-kerb),road(a,kerb),road(b,kerb),uv(a,-kerb),uv(a,kerb),uv(b,kerb))
    setts.tri(face,road(a,-kerb),road(b,kerb),road(b,-kerb),uv(a,-kerb),uv(b,kerb),uv(b,-kerb))
    for(const s of sides){
      const k=s*kerb
      const outside=(t:number)=>s*(edge+fan(t))
      const A=outside(a),B=outside(b)
      body.stone.quad(shade,slab(a,k,-.014),slab(a,A,-.014),slab(b,B,-.014),slab(b,k,-.014))
      body.stone.quad(light,slab(a,k),road(a,k,-.013),road(b,k,-.013),slab(b,k))
      body.stone.quad(ochre,slab(a,A),road(a,A,lip-.021),road(b,B,lip-.021),slab(b,B))
      for(let j=0;j<4;j++){
        const w=(t:number,k:number)=>s*(kerb+k*(edge+fan(t)-kerb)/4)
        const corner=(t:number,side:number)=>slab(t,w(t,j+side)+s*(side?-.004:.004),.003)
        trim.stone.quad([0xb4aba1,0xbfb6a6,0xc0b29e,0xb5ab9b][Math.floor(r()*4)],
          corner(a+.003,0),corner(a+.003,1),corner(b-.003,1),corner(b-.003,0))
      }
      // The centre portion runs along the canal. Continue the apron
      // down to the bank where the outer parapet flares onto dry land.
      if(Math.abs((a+b)*.5-mid)>13.26){
        body.stone.quad(weather,road(a,A,lip),road(a,A,-1.853),road(b,B,-1.853),road(b,B,lip))
      }
    }
  }
}

// Eigtved's linked loops are pierced all the way through. Carry the
// moulding around each opening, including the side seen from a boat.
function ribbon(b:Batch,at:(u:number,h:number,n:number)=>V,u:number,w:number){
  const count=10
  const p=(j:number,n:number,k:number)=>{
    const a=j*PI/count,dx=cos(a),dy=sin(a)
    const t=k===0?1:k===1?1.26:1.38
    const h=k===0?.139:k===1?.172:.227
    return at(u+w*.202*t*dx,.548+Math.sign(dy)*(.143+Math.abs(dy)*h),n)
  }
  for(const s of sides){
    for(let j=0;j<2*count;j++){
      const a=j===count||j===0?j+.001:j
      const c=j+1===count||j+1===2*count?j+.999:j+1
      const outer=(i:number)=>{
        const x=cos(i*PI/count)
        return at(u+x*w*.5,.548+(j<count?1:-1)*.399,s*.122)
      }
      b.quad(ochre,p(a,0,0),p(c,0,0),p(c,s*.122,0),p(a,s*.122,0))
      b.quad(marble,p(a,s*.122,0),p(c,s*.122,0),p(c,s*.15,1),p(a,s*.15,1))
      b.quad(light,p(a,s*.15,1),p(c,s*.15,1),outer(c),outer(a))
    }
    for(const d of sides){
      const i=d>0?.001:count-.001
      const j=d>0?2*count-.001:count+.001
      b.quad(ochre,p(i,0,0),p(j,0,0),p(j,s*.122,0),p(i,s*.122,0))
      b.quad(marble,p(i,s*.122,0),p(j,s*.122,0),p(j,s*.15,1),p(i,s*.15,1))
      const outer=(h:number)=>at(u+d*w*.5,h,s*.122)
      b.quad(light,p(i,s*.15,1),p(j,s*.15,1),outer(.149),outer(.947))
    }
    const x=u+w*.5
    for(let i=0;i<12;i++){
      const a=i*PI/6
      const v=(t:number)=>at(x+.058*cos(t),.54+.074*sin(t),s*.148)
      b.tri(marble,v(a),v(a+PI/6),at(x,.54,s*.188))
    }
  }
}

function parapet({body,trim}:YardWork,s:number){
  const x=(t:number)=>edge-.175+fan(t)
  const at=(t:number,h:number,n:number)=>lane.pos(t,bed(t)+rim(t)+h,s*(x(t)+n))
  const profile=(l:number,r:number,c:number,shape:P[])=>{
    for(let i=1;i<shape.length;i++){
      const [y,a]=shape[i-1],[h,b]=shape[i]
      body.stone.quad(c,at(l,y,a),at(l,h,b),at(r,h,b),at(r,y,a))
    }
  }
  for(let i=0;i<76;i++){
    const a=mid-half+i*half/38,b=mid-half+(i+1)*half/38
    profile(a,b,light,[[-.38,.164],[-.275,.269],[-.236,.284],[-.201,.238],[-.155,.293],[-.093,.293],
      [-.049,.198],[.089,.192],[.096,.163],[.167,.157],[.167,-.157],[.105,-.161],[.097,-.204],[0,-.214]])
    profile(a,b,marble,[[.922,-.126],[.922,.126],[.947,.157],[.991,.228],[1.08,.239],
      [1.102,.211],[1.102,-.211],[1.08,-.239],[.991,-.228],[.947,-.157],[.923,-.126]])
    barrier([lane.point(a,s*x(a)),lane.point(b,s*x(b))],'rail')
  }
  const blocks=[-half,-4.478,4.478,half]
  for(let i=0;i<blocks.length;i++){
    const v=blocks[i]
    const end=Math.abs(v)>8
    const t=mid+(end?v*.971:v)
    const l=mid+Math.max(-half,v-1.026),r=mid+Math.min(half,v+1.026)
    const block=line(s*x(l),l,s*x(r),r)
    const w=Math.hypot(r-l,x(r)-x(l))
    const y=deck(x(t),t)
    body.stone.box(ochre,block,w/2,y+.557,0,w,.961,.371)
    for(const d of sides){
      const f=d>0?block:line(s*x(r),r,s*x(l),l)
      raised(trim.stone,weather,f,w/2,y+.535,.177,w-.239,.743,.035,.021)
      raised(trim.stone,light,f,w/2,y+.535,.209,w-.325,.66,.041,.026)
    }
    if(i===0)continue
    const start=mid+blocks[i-1]+1.013,stop=l+.011
    const count=Math.round((stop-start)/.487)
    const step=(stop-start)/count
    for(let j=0;j<count;j++){
      const atU=start+(j+.5)*step
      ribbon(trim.stone,at,atU,step)
      if(j%2===0)body.stone.quad(ochre,at(atU-step*.5-.041,.146,0),at(atU-step*.5-.041,.939,0),at(atU-step*.5+.041,.939,0),at(atU-step*.5+.041,.146,0))
    }
  }
}

export function marbleBridge(parent:Group){
  const work={body:new Work('honed'),trim:new Work('honed')}
  roadway(work)
  for(const s of sides){
    const f=line(s*edge,mid,s*edge,mid+s)
    foundation(work,f)
    parapet(work,s)
  }
  work.body.finish(parent,'Marmorbroen',pt(0,mid),396)
  work.trim.finish(parent,'Marble walks and pierced parapets',pt(0,mid),175)
}
