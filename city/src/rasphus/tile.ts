import {type Frame,type P} from '../geometry'
import {shifted,sides,wall} from '../mason'
import {rod} from '../moulding'
import {panel} from '../nikolaj/masonry'
import {mezzanine} from '../windows'
import {type Works,window,coal,red} from './building'

type Roof={x:number;length:number;depth:number;eave:number;rise:number;hip?:number;tile?:number}
const uv=(u:number,v:number):P=>[u/2.18,v/2.07]

// Frustum of a hipped roof, or a full ridge when inset reaches the centre.
// Set the hip distance to zero when a gable closes the end.
export function pitch(w:Works,g:Frame,{x,length,depth,eave,rise,hip=0,tile=red}:Roof,inset=depth*.5){
  const b=w.main.roof,p=g.pos
  const l=x,r=x+length,top=eave+rise
  const loft=Math.hypot(inset,rise)
  for(const s of sides){
    const n=s<0?-depth:0,q=n-s*inset
    const a=p(l,eave,n),z=p(r,eave,n)
    const j=p(l+hip,top,q),k=p(r-hip,top,q)
    b.tri(tile,a,j,z,uv(l,0),uv(l+hip,loft),uv(r,0))
    if(length>hip*2)b.tri(tile,z,j,k,uv(r,0),uv(l+hip,loft),uv(r-hip,loft))
    w.main.wood.box(0x614738,g,x+length*.5,eave-.071,n-.147*s,length,.153,.326)
    if(!hip)continue
    const u=s<0?l:r,v=u-s*hip
    const d=Math.hypot(hip,rise)
    const a1=p(u,eave,0),z1=p(u,eave,-depth)
    const j1=p(v,top,-inset),k1=p(v,top,inset-depth)
    b.tri(tile,a1,j1,z1,uv(0,0),uv(inset,d),uv(depth,0))
    if(inset*2<depth)b.tri(tile,z1,j1,k1,uv(depth,0),uv(inset,d),uv(depth-inset,d))
    w.main.wood.box(0x644733,g,u-.151*s,eave-.071,-depth*.5,.329,.15,depth)
    rod(w.main.stone,tile,a1,j1,.089,6)
    rod(w.main.stone,tile,z1,k1,.089,6)
  }
  if(length>hip*2&&inset*2===depth)
    rod(w.main.stone,tile,p(l+hip,top,-inset),p(r-hip,top,-inset),.113,8)
}

export function stack(w:Works,g:Frame,x:number,n:number,h:number,c=0xc8ac8a,width=.754){
  const b=w.main.stone
  b.box(c,g,x,h-.77,n,width,3.911,.662)
  b.box(0x5c4942,g,x,h+1.184,n,width-.187,.032,.499)
  for(const [h0,y,d] of [[.913,.136,.076],[1.121,.109,.116]])
    b.box(c,g,x,h+h0,n,width+d,y,.662+d)
}

export function dormer(w:Works,g:Frame,x:number,y:number,n:number,colour=0x786052,round=false){
  const f=shifted(g,x,n),p=f.pos
  const r=.611,h=y+1.184,t=h+(round?.709:.422)
  const b=w.main.wood,k=w.main.get('sheet')
  for(const s of sides){
    b.box(colour,f,s*(r-.081),y+.552,-.119,.174,1.416,.271)
    k.tri(0x685f52,p(s*r,y-.26,0),p(s*r,h,0),p(s*r,h,-1.774),[0,0],[0,1.2],[1.727,1.2])
  }
  wall(b,coal,f,-r,r,y-.25,y+.124)
  wall(b,colour,f,-r,r,h-.134,h)
  window(w,f,{x:0,y:y+.124,width:.862,h:.928,colour,room:mezzanine},Math.trunc(x*39)+123)
  const segments=round?14:2
  const point=(i:number):P=>round?[r*Math.cos(i*Math.PI/segments),h+.683*Math.sin(i*Math.PI/segments)]:
    [r*(1-i),i===1?t:h]
  const pts=Array.from({length:segments+1},(_,i)=>point(i))
  panel(b,colour,f,pts)
  for(let i=0;i<segments;i++){
    const [u,v]=pts[i],[a,d]=pts[i+1]
    k.quad(0x7d7367,p(u,v,.145),p(a,d,.145),p(a,d,-2.16),p(u,v,-2.16),2.16,Math.hypot(u-a,v-d))
    rod(w.joinery.wood,colour,p(u,v,.161),p(a,d,.161),.064)
  }
  b.box(0x988367,f,0,y+.031,.014,1.362,.126,.233)
}
