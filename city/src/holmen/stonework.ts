import {random, type Batch, type Frame} from '../geometry'
import {archFace, bead, shifted, sides, wall} from '../mason'
import {raised, rod} from '../moulding'
import {type Hole, pierced, recess} from '../palace/masonry'
import type {YardWork} from '../wing'
import {fanlight, glass} from '../windows'

export const pearl=0xc6c5bb, lime=0xd4cfc0, cream=0xeee2ca, sandstone=0xc8b79e, shadow=0x908679
export const ash=0x716c64, oak=0x503527, iron=0x383731, bronze=0x5c5142, copper=0x578379
export const gilding=0xf5c368, ink=0x283231
export type Light=Hole&{rise?:number}

export function pierce(b:Batch,f:Frame,l:number,r:number,low:number,high:number,holes:Hole[],c=pearl){
  pierced(b,shifted(f,l,0),r-l,c,high,holes.map(v=>({...v,x:v.x-l})),low)
}

// Cut the spandrels from the wall above a real opening. Keeping the inside
// of the reveals in shade is particularly important along the canal.
export function reveal({body}:YardWork,f:Frame,v:Light,depth:number,colour=pearl){
  const {x,y,w,h,rise=0}=v
  const head=y+h,spring=head-rise
  recess(body.stone,f,{x,y,w,h:h-rise},shadow,depth,rise>0)
  if(!rise)return
  const at=archFace(f,x,spring,w/2,rise)
  for(let i=0;i<16;i++){
    const a=i*Math.PI/16,b=(i+1)*Math.PI/16
    const l=at(a,0,0),r=at(b,0,0)
    body.stone.quad(shadow,l,r,at(b,0,-depth),at(a,0,-depth))
    const u=f.pos(x+Math.cos(a)*w/2,head,0),v=f.pos(x+Math.cos(b)*w/2,head,0)
    const face=body.get('render')
    if(i!==8)face.tri(colour,l,u,r,[0,21],[0,22],[1,21])
    if(i!==7)face.tri(colour,u,v,r,[0,22],[1,22],[1,21])
  }
}

export function light(work:YardWork,f:Frame,v:Light,id:number,kind:'church'|'gallery'|'painted'|'sash'='church'){
  const {body,trim}=work
  const {x,y,w,h,rise=0}=v
  const temple=kind==='church', blind=kind==='painted'
  const head=y+h,spring=head-rise
  const depth=temple?.332:blind?.109:.226
  const z=.008-depth
  const c=temple?0x665f50:blind?0x958974:0x867b64
  const l=x-w*.5,r=x+w*.5
  reveal(work,f,v,depth)
  if(blind)wall(body.stone,0x69716e,f,l,r,y,head,z)
  else glass(body.panes,c,id,f.pos(l,y,z),f.pos(l,head,z),f.pos(r,head,z),f.pos(r,y,z),fanlight)
  const bars=body.wood
  const rows=temple?Math.max(1,Math.round((h-rise)/1.047)):Math.max(1,Math.round(h/.875))
  const columns=w<.92?1:2
  for(let i=0;i<=columns;i++){
    bars.box(c,f,l+w*i/columns,(y+spring)*.5,z+.022,.057,spring-y,.064)
  }
  for(let j=0;j<=rows;j++){
    const t=y+(spring-y)*j/rows
    bars.box(c,f,x,t,z+.027,w,.053,.063)
    if(temple)trim.iron.box(iron,f,x,t+.041,z+.082,w,.024,.036)
  }
  if(rise){
    const arch=archFace(f,x,spring,w*.5,rise)
    bead(body.wood,c,arch,-.032,z,.055,14)
    for(let i=1;i<columns*2;i++)rod(trim.wood,c,f.pos(x,spring,z+.018),arch(i*Math.PI/(columns*2),0,z+.018),.019,5)
  }
  if(!blind){
    const mullions=temple?3:2
    for(let j=0;j<columns;j++)for(let i=1;i<mullions;i++){
      const u=l+w*(j+i/mullions)/columns
      trim.wood.box(c,f,u,(spring+y)*.5,z+.013,.018,spring-y,.021)
    }
    const n=rows*(temple?4:3)
    for(let j=1;j<n;j++)if(j%(n/rows))trim.wood.box(c,f,x,y+j*(spring-y)/n,z+.014,w,.016,.027)
  }
  body.stone.box(temple?sandstone:lime,f,x,y-.066,-depth*.31,w+.16,.135,depth*1.41+.212)
  trim.stone.box(shadow,f,x,y-.141,.063,w+.1,.027,.093)
}

export function quoins(b:Batch,f:Frame,l:number,r:number,low:number,height:number,rows:number,n:number){
  const stone=[0xa99580,0x88847e,0xb7aa9c,0x9f907c,0x8e8477,0x9c9081]
  const rng=random(Math.round(217+f.x*13+f.z*79))
  const h=height/rows
  for(let j=0;j<rows;j++){
    let left=l
    while(left<r-.02){
      const size=(j%2&&left===l?.48:1)*(.822+.491*rng())
      const right=left+size>r-.421?r:left+size
      raised(b,stone[Math.floor(rng()*stone.length)],f,(left+right)*.5,low+(j+.5)*h,n,right-left-.008,h-.013,.112+.018*rng(),.025)
      left=right
    }
  }
}

export function doorLeaf(work:YardWork,f:Frame,v:Light,depth:number,tone=oak){
  const {body,trim}=work
  const {x,y,w,h,rise=0}=v
  const hinge=.083-depth,l=x-w*.5,r=x+w*.5
  const top=y+h-rise,mid=(top+y)*.5
  reveal(work,f,v,depth)
  wall(body.wood,ink,f,l,r,y,y+h,.009-depth)
  for(const s of sides){
    const u=x+w*.25*s
    body.wood.box(tone,f,u,mid,.034-depth,w*.5-.017,top-y,.061)
    for(let j=0;j<3;j++){
      const a=y+(top-y)*[0,.25,.71,1][j],b=y+(top-y)*[0,.25,.71,1][j+1]
      raised(trim.wood,0x3f261c,f,u,(a+b)*.5,.052-depth,w*.5-.17,b-a-.128,.038,.025)
      raised(trim.wood,tone,f,u,(a+b)*.5,.071-depth,w*.5-.244,b-a-.204,.061,.037)
    }
    for(const d of [.302,top-y-.315]){
      const x0=u+w*.217*s
      trim.iron.box(iron,f,x0,y+d,hinge,.076,.228,.057)
      trim.iron.box(iron,f,x0-w*.041*s,y+d,hinge,w*.116,.05,.077)
    }
  }
  body.wood.box(0x664332,f,x,mid,hinge,.074,top-y,.071)
  const latch=x+w*.078
  raised(trim.iron,iron,f,latch,y+1.031,hinge,.094,.253,.061,.025)
  rod(trim.iron,bronze,f.pos(latch,y+1.041,hinge),f.pos(latch,y+1.041,hinge+.12),.054,8)
  if(rise){
    body.wood.box(tone,f,x,top,.076-depth,w,.139,.118)
    const at=archFace(f,x,top,w*.5,rise)
    for(let i=1;i<8;i++)rod(trim.iron,0x9e8d69,f.pos(x,top,hinge),at(i*Math.PI/8,0,hinge),.02,5)
    bead(body.wood,tone,at,-.04,hinge,.041)
  }
}
