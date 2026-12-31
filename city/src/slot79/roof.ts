import type {Frame} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {lead} from '../palace/masonry'
import type {YardWork} from '../wing'

// Small hipped lights visible in the canal prospect, well back from the
// parapet. Fold the lead over the cheeks and down onto the main roof.
export function garrets({body,trim}:YardWork,f:Frame,w:number,d:number,low:number,ridge:number){
  const pitch=(ridge-low)*2/d
  for(const side of sides)for(const at of [21.495,33.716]){
    const x=w/2+side*(w/2-at),z=-5.486,y=low-z*pitch
    const base=y-.088,top=y+1.013,back=z-1.024/pitch
    const p=(u:number,h:number,n:number)=>f.pos(x+u,h,n)
    body.wood.box(0x302d28,f,x,(top+base)*.5,z,1.447,top-base,.176)
    for(const s of sides){
      const u=s*.728
      body.stone.tri(0xac9f87,p(u,base,z),p(u,top,z),p(u,top,back))
      body.wood.box(0xdac6a0,f,x+s*.681,y+.498,z+.087,.12,1.143,.099)
      trim.wood.box(0xbab094,f,x+s*.313,y+.512,z+.105,.038,1.013,.051)
      rod(body.iron,lead,p(u,base+.048,z),p(u,top+.077,back),.063,5)
    }
    body.wood.box(0xdbccae,f,x,y+.49,z+.126,.062,1.058,.061)
    body.wood.box(0xa2947d,f,x,y+.532,z+.132,1.328,.055,.046)
    for(const h of [y+.065,top-.037])body.wood.box(0xb7ad94,f,x,h,z+.095,1.626,.091,.206)
    const l=p(-.93,top,z+.296),r=p(.93,top,z+.296)
    const apex=p(0,top+.353,z-.364),rear=p(0,top+.353,back-.863)
    body.iron.tri(lead,l,apex,r)
    for(const s of sides){
      const edge=p(.93*s,top,back)
      body.iron.quad(0x74746b,s<0?l:r,apex,rear,edge)
      rod(body.iron,lead,s<0?l:r,apex,.052,5)
    }
    body.stone.box(0xcbb998,f,x,top-.047,z+.109,1.716,.117,.274)
  }
}
