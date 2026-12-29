import type {Frame} from '../geometry'
import {sides} from '../mason'
import {fanlight,glass} from '../windows'
import type {YardWork} from '../wing'
import {depth} from './site'

const grey=0x53504c,lead=0x343435,linen=0xe6e1d0

// The two upper lights are round in the Hammershøi view. The broad low
// windows have shallow bonnet roofs. Return each one into the tile pitch.
export function attic({body}:YardWork,f:Frame,x:number,eave:number,id:number,round:boolean){
  const p=f.pos,at=(y:number)=>.331-(depth*.5+.331)*(y-eave)/6.098
  const sill=eave+(round?3.23:1.021),head=sill+1.54
  const n=at(sill-.352),rear=at(head+.47)
  const half=round?.932:.998
  const b=body.wood
  for(const s of sides){
    const u=x+s*half
    b.quad(grey,p(u,sill-.471,n),p(u,head+.046,n),p(u,head+.046,rear),p(u,sill-.471,rear))
    b.box(grey,f,u,(sill+head)*.5,n,.112,1.596,.103)
  }
  b.box(lead,f,x,sill-.253,n,half*2,.498,.121)
  b.box(grey,f,x,sill,n+.021,half*2+.144,.144,.186)
  const cap=(u:number,z:number)=>p(x+u*(half+.098),head+.312*(1-u*u),z)
  for(let i=0;i<12;i++){
    const u=i/6-1,v=u+1/6
    b.quad(lead,cap(u,n+.168),cap(v,n+.168),cap(v,rear),cap(u,rear))
    b.tri(grey,p(x,head-.054,n),cap(u,n),cap(v,n))
    const edge=(t:number)=>p(x+t*(half+.098),head-.077+.312*(1-t*t),n+.168)
    b.quad(0x796c59,cap(u,n+.168),cap(v,n+.168),edge(v),edge(u))
  }
  const r=round?.668:.793,y=sill+.764
  glass(body.panes,linen,id,p(x-r,sill,n-.031),p(x-r,head,n-.031),
    p(x+r,head,n-.031),p(x+r,sill,n-.031),round?fanlight:-1)
  if(round){
    const rim=(i:number,r:number,d:number)=>{
      const a=i*Math.PI/12
      return p(x+Math.cos(a)*r,y+Math.sin(a)*r,n+d)
    }
    const edge=(i:number)=>{
      const a=i*Math.PI/12,t=Math.cos(a),v=Math.sin(a)
      const scale=1/Math.max(Math.abs(t),Math.abs(v))
      return p(x+half*t*scale,y+.789*v*scale,n)
    }
    for(let i=0;i<24;i++){
      b.quad(grey,rim(i,.661,0),edge(i),edge(i+1),rim(i+1,.661,0))
      b.quad(linen,rim(i,.581,.061),rim(i,.677,.038),rim(i+1,.677,.038),rim(i+1,.581,.061))
      b.quad(0xbaa98c,rim(i,.581,.061),rim(i,.581,-.043),rim(i+1,.581,-.043),rim(i+1,.581,.061))
    }
    for(const s of sides){
      b.box(linen,f,x+s*.205,y,n,.047,1.133,.06)
      b.box(linen,f,x,y+s*.205,n,1.133,.047,.06)
    }
  }else{
    for(const s of sides)b.box(grey,f,x+s*.893,y,n,.239,1.533,.134)
    b.box(linen,f,x,y,n,.061,1.546,.095)
  }
  b.box(grey,f,x,head-.042,n,half*2+.129,.143,.161)
}
