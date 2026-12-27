import type {Batch,V} from '../geometry'
import {rod} from '../moulding'
import {sides} from '../mason'

const oak=0xae703b,tar=0x422a21,red=0xa63826,linen=0xffe6b6

// A toy with a little sheer at the bow and a painted rubbing strake.
// All heights are measured from the surface of the water.
export function cutter(b:Batch){
  const frames=[
    [-.208,.044,.017],[-.153,.069,.009],[-.084,.078,.003],
    [.031,.082,0],[.119,.064,.005],[.176,.038,.013],[.226,.002,.025]
  ]
  for(const s of sides){
    const rib=([x,r,h]:number[])=>[
      [x*.884,-.029+h,0],[x*.951,.008+h,s*r*.828],[x,.039+h,s*r],
      [x,.051+h,s*r],[x,.06+h,s*(r+.005)],[x,.06+h,0]
    ] as V[]
    for(let i=1;i<frames.length;i++){
      const a=rib(frames[i-1]),v=rib(frames[i])
      for(const [j,c] of [red,0x21425b,0xf5d393,tar,oak].entries())b.quad(c,a[j],a[j+1],v[j+1],v[j])
      if(i===1)for(let k=1;k<5;k++)b.tri(tar,a[0],a[k],a[k+1])
    }
    rod(b,tar,[.014,.343,0],[-.029,.064,s*.078],.0018,4)
  }
  rod(b,tar,[.013,.051,0],[.013,.427,0],.007,7)
  rod(b,oak,[.017,.104,0],[-.204,.113,.039],.005,6)
  rod(b,oak,[.018,.316,0],[-.119,.372,.026],.005,6)
  rod(b,tar,[.013,.364,0],[.226,.082,0],.0019,4)
  b.tri(0xf6d8a2,[.028,.326,.001],[.212,.103,.001],[.046,.117,.037])
  const sail=(u:number,v:number):V=>[
    .007-u*(.197-.079*v),.109+.203*v+u*(.011+.04*v),
    (.038-.013*v)*u+.032*Math.sin(Math.PI*u)*(.381+.619*Math.sin(v*Math.PI))
  ]
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
    const u=i/5,v=j*.25
    b.quad(i%2?linen:0xf6deac,sail(u,v),sail(u+.2,v),sail(u+.2,v+.25),sail(u,v+.25))
  }
  b.tri(red,[.013,.42,0],[.013,.386,0],[-.095,.409,.021])
}
