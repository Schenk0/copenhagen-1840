import { type Batch, type Frame, type P, type V } from './geometry'

// Extrude a moulding along a run of wall. The section gives height and
// projection. Raking faces between the fillets pick up the morning light.
export function course(batch:Batch,c:number,{pos}:Frame,l:number,r:number,y:number,profile:P[]){
  for(let i=1;i<profile.length;i++){
    const [a,b]=profile[i-1],[d,e]=profile[i]
    batch.quad(c,pos(l,y+a,b),pos(l,y+d,e),pos(r,y+d,e),pos(r,y+a,b))
  }
}

export function raised(b:Batch,c:number,{pos}:Frame,u:number,h:number,n:number,w:number,y:number,d:number,chamfer:number){
  const ring=(e:number,p:number)=>[
    pos(u-w*.5+e,h-y*.5+e,p),pos(u-w*.5+e,h+y*.5-e,p),
    pos(u+w*.5-e,h+y*.5-e,p),pos(u+w*.5-e,h-y*.5+e,p)
  ] as const
  const bottom=ring(0,n),sides=ring(0,n+d-chamfer),face=ring(chamfer,n+d)
  b.quad(c,...face)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    b.quad(c,bottom[i],bottom[j],sides[j],sides[i])
    b.quad(c,sides[i],sides[j],face[j],face[i])
  }
}

export function rod(b:Batch,c:number,a:V,d:V,r:number,sides=6){
  const x=d[0]-a[0],y=d[1]-a[1],z=d[2]-a[2]
  const horizontal=Math.hypot(x,z),length=Math.hypot(x,y,z)
  const dx=horizontal>0?x/horizontal:1,dz=horizontal>0?z/horizontal:0
  function at(i:number,p:V):V{
    const theta=i*2*Math.PI/sides
    const u=r*Math.cos(theta),v=r*Math.sin(theta)/length
    return [p[0]+u*dz-v*y*dx,p[1]+v*horizontal,p[2]-u*dx-v*y*dz]
  }
  for(let i=0;i<sides;i++)b.quad(c,at(i,a),at(i,d),at(i+1,d),at(i+1,a))
}
