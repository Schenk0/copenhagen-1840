import {type Batch,type P,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {turnings} from '../trinity/carving'
import {type Chapel,cream,gilt,ivory,plaster} from '../latin/craft'
import {at,axis,base,choir,grid,inner,pierAt,row,spring,tau,vault,west} from './site'

function star(b:Batch,x:number,n:number,h:number,r:number){
  function tip(i:number){
    const t=tau*i/16,d=r*(i%2?.394:1)
    return at(x+d*Math.cos(t),h+.019,n+d*Math.sin(t))
  }
  for(let i=0;i<16;i++)b.tri(i%2?gilt:0xf8cd7a,at(x,h-.046,n),tip(i),tip(i+1))
}

function pillar(w:Chapel,x:number,n:number){
  const b=w.body.get('whitewash')
  turnings(b,plaster,axis,x,n,[
    [base,.741],[base+.771,.741],[base+.798,.675],[spring-.536,.675],
    [spring-.519,.722],[spring-.454,.751],[spring-.346,.751],
    [spring-.274,.807],[spring-.178,.851],[spring-.085,.851],[spring-.058,.916],
    [spring+.084,.916],[spring+.094,.644],[spring+.267,.597],[spring+.467,.493],[spring+.471,0],
  ],8,Math.PI/8)
  turnings(w.body.wood,0x76513a,axis,x,n,[
    [base,.809],[base+.17,.809],[base+.204,.761],[base+1.339,.761],
    [base+1.358,.813],[base+1.449,.821],[base+1.469,.673],
  ],8,Math.PI/8)
  turnings(w.trim.wood,0x916b47,axis,x,n,[[1.443,.748],[1.468,.783],[1.522,.783],[1.537,.755]],8,Math.PI/8)
}

// The three aisles share one crown height. A plaster web blends the
// smaller wall arc into a common diagonal curve, with thin applied ribs.
export function web(w:Chapel,points:P[],spring:number,peak:number,stars=false,thin=false){
  const lime=w.body.get('whitewash')
  const count=points.length
  const cx=points.reduce((s,p)=>s+p[0]/count,0),cn=points.reduce((s,p)=>s+p[1]/count,0)
  const span=peak-spring
  const depth=thin?.479:.633
  for(const [i,[x,n]] of points.entries()){
    const [u,v]=points[(i+1)%count]
    const len=Math.hypot(u-x,v-n)
    const point=(k:number,j:number):V=>{
      const a=.5-.5*Math.cos(Math.PI*k/12),q=1-2*a
      const t=Math.cos(Math.PI*j/20)
      const y=spring+(span-depth*t)*Math.sqrt(Math.max(0,1-t*t*q*q))
      return at(cx+t*(x+(u-x)*a-cx),y,cn+t*(n+(v-n)*a-cn))
    }
    const below=([x,h,z]:V,a:number):V=>[x,h-a,z]
    for(let j=0;j<10;j++){
      for(let k=0;k<12;k++){
        if(j===9)lime.tri(plaster,point(k,j),point(k,j+1),point(k+1,j))
        else lime.quad(plaster,point(k,j),point(k,j+1),point(k+1,j+1),point(k+1,j))
      }
      const a=point(0,j),b=point(0,j+1)
      rod(lime,cream,below(a,.034),below(b,.034),thin?.106:.067,6)
      rod(lime,ivory,below(a,.091),below(b,.091),thin?.071:.038,5)
    }
    if(stars){
      const t=.564
      const px=cx+t*((x+u)*.5-cx),pn=cn+t*((n+v)*.5-cn)
      star(w.trim.iron,px,pn,peak-depth*t-.042,.177)
    }
    const band=(k:number,y:number,d:number)=>{
      const [a,h,b]=point(k,0),dx=(v-n)*d/len,dn=(x-u)*d/len
      return [a+dx*axis.dx+dn*axis.dz,h+y,b+dx*axis.dz-dn*axis.dx] as V
    }
    // Shared arches are made on alternate edges of each cell.
    if(count===4&&i>=2)continue
    for(let j=0;j<12;j++){
      const d=thin?.209:.181
      const profile:P[]=[[-d,.111],[-d,-.086],[-d+.039,-.118],[-.103,-.154],[.103,-.154],
        [d-.039,-.118],[d,-.086],[d,.111]]
      for(let k=1;k<profile.length;k++){
        const [u,h]=profile[k-1],[v,l]=profile[k]
        lime.quad(k===4?cream:plaster,band(j,h,u),band(j,l,v),band(j+1,l,v),band(j+1,h,u))
      }
    }
  }
  turnings(lime,ivory,axis,cx,cn,[[peak-.183,0],[peak-.124,.139],[peak-.08,.224],[peak+.028,.211]],12)
  if(stars)star(w.trim.iron,cx,cn,peak-.221,.154)
}

function cell(w:Chapel,x:number,u:number,n:number,v:number,stars:boolean){
  web(w,[[x,n],[u,n],[u,v],[x,v]],spring,vault,stars)
}
export function ceiling(w:Chapel){
  for(const [i,x] of pierAt.entries()){
    const a=grid[i]
    if(i<5)for(const s of sides)if(i!==4||s<0)pillar(w,x,s*row)
    cell(w,a,x,-row,row,true)
    cell(w,a,x,-inner-.088,-row,false)
    if(i<5)cell(w,a,x,row,inner+.085,false)
  }
  const last=pierAt[5]
  cell(w,last,41.823,-choir-.135,choir+.136,true)
  cell(w,41.823,47.841,-choir-.135,choir+.136,true)
  web(w,[[47.841,-choir-.207],[50.987,-1.827],[50.987,1.827],[47.841,choir+.207]],spring,vault,true)
  for(const u of [west,29.609])for(const s of sides){
    const b=w.body.get('whitewash')
    turnings(b,cream,axis,u,s*row,[[spring-.424,.611],[spring-.212,.715],[spring,.852],[spring+.071,.831],[spring+.091,0]],8)
  }
}
