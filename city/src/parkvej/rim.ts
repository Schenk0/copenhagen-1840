import type {Batch,V} from '../geometry'
import {rod} from '../moulding'

type Plot=(x:number,y:number,z:number)=>V
const {sin,cos,PI}=Math
const pitch=PI/3
export const radius=.582,inner=.503,shoe=.601,halfArc=pitch*.5-.006

// The ends of two adjoining felloes meet under each strake. Both
// timber and iron have closed end faces so a bare joint is visible.
function arc(b:Batch,c:number,p:Plot,lo:number,hi:number,t:number,d:number,w:number){
  const at=(a:number,r:number,q:number)=>p(-sin(a)*r,cos(a)*r,q)
  for(let i=0;i<8;i++){
    const a=t-d+i*d/4,s=a+d/4
    for(const z of [-w,w])b.quad(c,at(a,lo,z),at(a,hi,z),at(s,hi,z),at(s,lo,z))
    for(const r of [lo,hi])b.quad(c,at(a,r,-w),at(a,r,w),at(s,r,w),at(s,r,-w))
  }
  for(const a of [t-d,t+d])b.quad(c,at(a,lo,-w),at(a,lo,w),at(a,hi,w),at(a,hi,-w))
}

export function strake(b:Batch,p:Plot,a=0,c=0x454239){
  arc(b,c,p,radius-.001,shoe,a,halfArc,.048)
}

export function wheel(wood:Batch,metal:Batch,p:Plot,gilded=false){
  const oak=gilded?0xa64c2e:0x8c5a34
  const iron=gilded?0xdeaa51:0x514339
  for(let i=0;i<6;i++){
    const a=i*pitch
    arc(wood,i%2?oak:gilded?0x922f20:0x794022,p,inner,radius,a+pitch*.5,pitch*.5-.004,.047)
    if(gilded||i%3)strake(metal,p,a,iron)
    for(const s of [-1,1]){
      const t=a+pitch*.25*s
      const pt=(r:number,z:number)=>p(-sin(t)*r,cos(t)*r,z)
      // A slight dish from nave to rim braces the spokes against side load.
      rod(wood,oak,pt(.068,-.052),pt(.177,-.038),.034,7)
      rod(wood,gilded?iron:0xa2703d,pt(.156,-.04),pt(.458,-.007),.023,7)
      rod(wood,oak,pt(.432,-.009),pt(.51,0),.026,6)
      const pin=(z:number)=>p(-sin(a+s*.031)*.538,cos(a+s*.031)*.538,z)
      rod(metal,iron,pin(.045),pin(.052),.009,6)
    }
  }
  const rings=[
    [-.165,.028],[-.165,.078],[-.131,.093],[-.122,.096],[-.113,.092],
    [-.087,.114],[.032,.114],[.054,.097],[.101,.086],[.129,.068],[.129,.027]
  ]
  for(let i=1;i<rings.length;i++){
    const [z,r]=rings[i-1],[u,q]=rings[i]
    for(let j=0;j<14;j++){
      const a=PI*j/7,t=PI*(j+1)/7
      const band=i===1||i===3||i===5||i>=9
      const b=band?metal:wood
      b.quad(band?iron:oak,p(sin(a)*r,cos(a)*r,z),p(sin(t)*r,cos(t)*r,z),
        p(sin(t)*q,cos(t)*q,u),p(sin(a)*q,cos(a)*q,u))
    }
  }
}
