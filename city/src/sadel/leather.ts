import type {Batch,Frame,V} from '../geometry'
import {rod} from '../moulding'

export const chestnut=0x9a4926,russet=0xb46538,cordovan=0x6a2c1e,black=0x362620
export const brass=0xedb34c,steel=0xa99f8b,oak=0x7d5032,beech=0xc28b52,walnut=0x573824

// Cut a strap to a centreline on the wall or the side of a saddle.
// A narrow bevel catches light even on a dark rein seen at a grazing angle.
export function strap(b:Batch,c:number,f:Frame,path:V[],width:number,side=1){
  const half=width*.5
  const rows=path.map(([x,y,n],i)=>{
    const a=path[Math.max(0,i-1)],d=path[Math.min(path.length-1,i+1)]
    const u=d[0]-a[0],v=d[1]-a[1],r=half/Math.hypot(u,v)
    const p=(s:number,t:number)=>f.pos(x-v*r*s,y+u*r*s,n+side*t)
    return [p(-1,0),p(-.84,.004),p(.84,.004),p(1,0)]
  })
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],d=rows[i]
    for(let j=0;j<3;j++)b.quad(c,a[j],a[j+1],d[j+1],d[j])
  }
}

export function buckle(b:Batch,f:Frame,x:number,y:number,n:number,w:number,h:number,side=1){
  const p=(u:number,v:number,t=0)=>f.pos(x+u*w*.5,y+v*h*.5,n+side*t)
  for(const s of [-1,1]){
    rod(b,brass,p(s,-1),p(s,1),.0045,5)
    rod(b,brass,p(-1,s),p(1,s),.0045,5)
  }
  rod(b,brass,p(0,-1),p(.13,1.08,.005),.003,4)
}
