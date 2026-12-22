import {along,dist,type Frame,type P} from './geometry'
import type {Plan} from './courts'
import {type Work,archFace,bead,sides,shifted} from './mason'
import {glass} from './windows'
import {rod} from './moulding'
import {hip} from './hip'

const lead=0x766f64

// A curved lead hood returns into the lower slope. Its cheeks close the
// gap between the frame and the sloping glazed tiles.
function hood(b:Work,f:Frame,u:number,h:number,id:number,frame:number){
  const w=.686,depth=1.625
  const bottom=h+.614,top=h+2.036
  const at=f.pos
  glass(b.panes,frame,id,at(u-w,bottom,.047),at(u-w,top,.047),at(u+w,top,.047),at(u+w,bottom,.047),-1,true)
  b.wood.box(frame,f,u,(bottom+top)*.5,.073,.049,top-bottom,.065)
  b.wood.box(lead,f,u,bottom-.049,.014,w*2+.286,.16,.416)
  for(const s of sides){
    const x=u+s*(w+.036)
    b.wood.box(frame,f,x,(top+bottom)/2,.049,.097,top-bottom,.142)
    b.wood.box(lead,f,x+.053*s,(top+bottom)/2,.046,.069,top-bottom,.182)
    b.get('sheet').quad(lead,at(x,bottom,0),at(x,top,0),at(x,top,-depth),at(x,bottom,-depth),depth,1.74)
  }
  const curve=archFace(f,u,top,w+.207,.169)
  bead(b.wood,lead,curve,.01,.078,.099,15)
  for(let i=0;i<15;i++){
    const a=i/15*Math.PI,c=(i+1)/15*Math.PI
    const l=curve(a,.027,.084),r=curve(c,.027,.084)
    b.wood.quad(lead,l,r,[r[0],top-.023,r[2]],[l[0],top-.023,l[2]])
    b.iron.quad(lead,curve(a,.081,.133),curve(c,.081,.133),curve(c,.081,-depth),curve(a,.081,-depth))
  }
}

function oxEye(b:Work,f:Frame,u:number,h:number,depth:number){
  const mid=h+.689
  const at=archFace(f,u,mid,.357,.351)
  const center=f.pos(u,mid,.023)
  bead(b.stone,lead,at,.157,.082,.067,18)
  for(let i=0;i<18;i++){
    const a=i/18*Math.PI,c=(i+1)/18*Math.PI
    b.iron.quad(lead,at(a,.092,.057),at(c,.092,.057),at(c,.161,.127),at(a,.161,.127))
    b.get('sheet').quad(lead,at(a,.161,.058),at(c,.161,.058),at(c,.161,-depth),at(a,.161,-depth))
  }
  for(let i=0;i<24;i++){
    const a=Math.PI*i/12,c=Math.PI*(i+1)/12
    b.iron.tri(0x202c32,center,at(a,0,.023),at(c,0,.023))
    b.wood.quad(0xb7af97,at(a,0,.063),at(c,0,.063),at(c,.092,.063),at(a,.092,.063))
    b.wood.quad(lead,at(a,0,.063),at(c,0,.063),at(c,.0,-.071),at(a,.0,-.071))
    b.get('sheet').quad(lead,at(a,.089,.057),at(c,.089,.057),at(c,.089,-depth),at(a,.089,-depth))
  }
  for(const s of sides)b.stone.box(lead,f,u+s*.507,mid-.086,.034,.174,.23,.198)
  rod(b.iron,0x443b34,at(0,0,.04),at(Math.PI,0,.04),.019)
  rod(b.iron,0x443b34,at(Math.PI/2,0,.04),at(Math.PI*1.5,0,.04),.019)
}

export function mansard(body:Work,trim:Work,p:Plan,h:number,rise:number,tile:number,
   bays:number[][],stacks:number[],windows=true){
  const [a,b,c]=p
  const f=along(a,b),w=dist(a,b),d=dist(b,c)
  const inset=w>10?1.417:1.291
  const edge:P[]=[f.point(inset,-inset),f.point(w-inset,-inset),
    f.point(w-inset,-d+inset),f.point(inset,-d+inset)]
  const slope=h+2.754
  hip(body,p,edge,[0,1,2,3],h,slope-h,tile)
  const setBack=w*.434
  const peak=[f.point(w/2,-setBack),f.point(w/2,-d+setBack)]
  const chimney=hip(body,edge,peak,[0,0,1,1],slope,rise-2.754,tile)
  for(const q of stacks)chimney(0,q,1.074,.985,0xc0ad91)
  p.forEach((start,j)=>{
    const end=p[(j+1)%4]
    const s=along(start,end),width=dist(start,end)
    const n=bays[j]
    n.forEach((u,i)=>hood(trim,s,u,h,131+j*16+i,0xa19882))
    body.stone.box(lead,s,width*.5,slope,-inset+.197,width-2*inset+.457,.117,.317)
    if(windows)for(const dir of sides)oxEye(trim,shifted(s,0,-inset-.391),width*.5+dir*1.661,slope,2.926)
  })
}
