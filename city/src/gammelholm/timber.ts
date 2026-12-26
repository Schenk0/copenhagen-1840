import {type Frame,random} from '../geometry'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {type Pile,pile,signs} from './layout'
import {bridge,deck,drop,length,middle,gap,count,radius,run} from './staging'

export const oak=0x8c633e,pine=0xb88b57,tar=0x4c382d,rope=0xb79563,iron=0x3e3730
const sawn=[0xa47850,0x96623e,0xb98c56,0x78553a,0xac7546]
const pitch=[0x67503a,0x59412d,0x7d5842,0x654730]
export function contact(f:Frame,x:number,v:number,l:number,d:number){
  groundContact(f.point(x,v),Math.atan2(f.dz,f.dx),l,d,.681)
}

// Seasoning stickers separate the layers. Give the rough trunks end grain
// and unequal diameters, and stagger the cut ends of the dressed timbers.
export function store(w:YardWork,{f,x,n,l,d,h,logs}:Pile){
  const rand=random(Math.floor(1771+Math.abs(x*853+n*471)))
  const wood=w.body.wood
  const layers=Math.max(2,Math.round(h/(logs?.511:.301))),dh=h/layers
  const rows=Math.max(2,Math.floor(d/(logs?dh+.056:.491))),dn=d/rows
  const pairs=[-.399,-.14,.14,.399]
  contact(f,x,n,l*.964,d)
  for(const a of pairs)wood.box(tar,f,x+a*l,.091,n,.246,.21,d+.218)
  for(let i=0;i<layers;i++){
    const y=.203+dh*(i+.5)
    if(i>0)for(const a of pairs)wood.box(0x58432f,f,x+a*l,y-dh/2,n,.107,.079,d+.088)
    for(let j=0;j<rows;j++){
      const v=n+(j-.5*(rows-1))*dn
      const u=x+(rand()-.5)*.371
      const span=l-rand()*.411
      const c=(logs?pitch:sawn)[Math.floor(rand()*(logs?pitch.length:sawn.length))]
      if(!logs){
        wood.box(c,f,u,y,v,span,dh-.068,dn-.018)
        if((i+j)%3===1)for(const s of signs)
          w.trim.wood.box(0xc69b69,f,u+s*span/2,y,v,.012,dh-.081,dn-.024)
      }else{
        const r=(.429+.049*rand())*Math.min(dh,dn)
        const p=f.pos
        rod(wood,c,p(u-span/2,y,v),p(u+span/2,y,v),r,8)
        for(const s of signs){
          const z=u+s*span/2
          const at=(k:number)=>p(z+s*.001,y+Math.cos(k*Math.PI/4)*r,v+Math.sin(k*Math.PI/4)*r)
          for(let k=0;k<8;k++)wood.tri(pine,p(z,y,v),at(k),at(k+1))
        }
      }
    }
  }
}

export function staging(w:YardWork){
  const {body,trim}=w
  const f=bridge,p=f.pos,b=body.wood
  const segments=[run,middle-gap,middle+gap,length-run]
  for(const i of [0,2]){
    const a=segments[i],d=segments[i+1],step=(d-a)/2
    for(const j of [0,1])store(w,pile(f,a+(j+.5)*step,0,step-.34,4.07,drop-.847))
    for(let j=0;j<=4;j++){
      const x=a+(d-a)*j/4
      b.box(tar,f,x,drop-.327,0,.341,.424,2*radius+.367)
      for(const s of signs){
        b.box(0x695139,f,x,(drop-.326)/2,s*radius,.295,drop-.169,.321)
        contact(f,x,s*radius,.552,.657)
      }
    }
  }
  for(const s of signs){
    const from=s<0?0:length
    const u=(x:number)=>from-x*s
    for(let j=0;j<count;j++){
      b.box(sawn[j%sawn.length],f,u(run*(j+.5)/count),drop*(j+1)/count-.093,0,
        run/count+.009,.186,2*radius)
    }
    for(const n of [-radius,0,radius]){
      beam(b,tar,p(u(.049),-.213,n),p(u(run),drop-.342,n),.286,.374)
      if(!n)continue
      for(const off of [.431,1.116]){
        beam(b,oak,p(u(.081),off,n),p(u(run),drop+off,n),.112,.132)
        b.box(0x785638,f,middle,drop+off,n,length-run*2,.128,.145)
      }
      for(let j=0;j<=4;j++){
        const x=u(.062+(run-.062)*j/4),h=deck(x)
        b.box(tar,f,x,(h+1.183)/2,n,.201,h+1.245,.203)
        trim.iron.box(iron,f,x,h+1.038,n,.213,.093,.237)
      }
      for(let j=1;j<=7;j++){
        const x=u(run+(middle-run)*j/7)
        if(s===1&&j===7)continue
        b.box(tar,f,x,drop+.514,n,.168,1.388,.184)
        trim.iron.box(iron,f,x,drop+1.026,n,.201,.077,.201)
      }
      b.box(tar,f,middle,drop-.327,n,2*gap+.442,.419,.377)
      const x=middle+gap*s
      beam(b,oak,p(x,.447,n),p(x-s*2.7,drop-.415,n),.268,.252)
      beam(b,oak,p(x,1.414,n),p(x+s*2.986,drop-.401,n),.21,.227)
      for(const y of [.336,2.489,drop-.447])
        trim.iron.box(iron,f,x,y,n,.326,.144,.358)
    }
    if(s>0)for(let j=0;j<4;j++)b.box(pitch[j],f,middle,drop-.237,(j-1.5)*1.177,2*gap+.551,.312,.353)
  }
  for(let i=0;i<142;i++){
    const d=(length-2*run)/142
    const x=run+(i+.5)*d
    b.box(sawn[(i*131)%5],f,x,drop-.081,0,d-.005,.162,2*radius+.176)
    if(i%2===0)for(const s of signs)trim.iron.post(iron,f.point(x,s*(radius-.247)),drop,drop+.011,.019,.019,5)
  }
}
