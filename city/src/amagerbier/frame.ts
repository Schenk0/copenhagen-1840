import {box} from '../faelled/site'
import {iron,oak,split,type Yard} from '../faelled/yard'
import {frame,random,type V} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {prop} from '../world'
import {at,level,orchard,rise,step,tub} from './site'

export const support=frame(at(-2.086,-.914),.94174,-.33634)
export const tread=1.031
export const back=(h:number)=>.454*h
export const rail=.421
export const climb=support.point(.036,back(tread)-.142)

// A working ladder with broad flat treads, a pair of tall stiles
// and two iron bands under the shoulder where it bears on the fork.
function ladder({body,trim}:Yard){
  const f=support
  const p=(u:number,h:number,n=0)=>f.pos(u,level+h,back(h)+n)
  for(const s of sides){
    const u=s*rail
    beam(body.wood,oak,p(u,-.087),p(u,2.784),.087,.071,.007)
    for(const h of [.121,1.396,2.689])
      beam(trim.iron,iron,p(u,h-.037),p(u,h),.091,.074,.003)
    for(let i=1;i<=9;i++){
      const h=tread*i/4-.045
      rod(trim.iron,0x645040,p(u+s*.042,h),p(u+s*.051,h),.014,7)
    }
  }
  for(let i=1;i<=9;i++){
    const h=tread*i/4-.028
    const n=i===4?-.07:0
    beam(body.wood,i%3===0?0x735136:split,p(-rail,h,n),p(rail,h,n),i===4?.374:.131,.056,.005)
  }
  beam(body.wood,oak,p(-rail,2.669),p(rail,2.669),.068,.068,.005)
  prop(box(f,0,.485,.947,1.171))
}

function cooper({body,trim}:Yard){
  const r=random(9113)
  const base=level+rise(.592,-.207),top=level+step
  const f=frame(tub,1,0)
  const n=21
  const p=(i:number,h:number,rad:number)=>f.pos(rad*Math.cos(i*2*Math.PI/n),h,rad*Math.sin(i*2*Math.PI/n))
  const boards=[0x64472c,0x765030,0x936a3e,0x734c31]
  for(let i=0;i<n;i++){
    const h=top-.029-.019*r()
    const shade=boards[i%4]
    body.wood.quad(shade,p(i,base-.022,.439),p(i+.988,base-.022,.439),
      p(i+.988,h,.344),p(i,h,.344))
    trim.wood.quad(split,p(i,h,.344),p(i+.988,h,.344),p(i+.988,h,.328),p(i,h,.328))
    for(const offset of [.067,.343]){
      const rad=.444-offset*.202
      const y=base+offset
      body.iron.quad(iron,p(i,y,rad),p(i+1,y,rad),p(i+1,y+.043,rad-.009),p(i,y+.043,rad-.009))
      if(i%3===0)rod(trim.iron,0x71624e,p(i,y+.022,rad-.005),p(i,y+.022,rad+.004),.008)
    }
  }
  body.wood.post(oak,tub,top-.065,top-.015,.332,.331,20)
  for(let j=-4;j<=4;j++){
    const n=j*.073
    const w=Math.sqrt(.327**2-n*n)
    beam(body.wood,j%3?0x93663d:0x815b36,f.pos(-w,top-.014,n),f.pos(w,top-.014,n),.072,.028,.002)
  }
  prop(Array.from({length:12},(_,i)=>f.point(.439*Math.cos(i*.524),.439*Math.sin(i*.524))))
}

// The gap in the split willow fence leaves the view down the fields open.
function hurdle({body,trim}:Yard,x:number,n:number,l:number,d:number){
  const count=Math.ceil(Math.hypot(l,d)/.672)
  const p=(t:number,h:number,width=0):V=>{
    const u=x+l*t/count,v=n+d*t/count+width
    return orchard.pos(u,level+rise(u,v)+h,v)
  }
  for(let i=0;i<=count;i++){
    const post=p(i,.81+.069*Math.sin(13*i))
    beam(body.wood,oak,p(i,-.046),post,.067,.054,.003)
    if(i===0)continue
    for(let j=0;j<7;j++){
      const h=.096+j*.098
      const w=(i+j)%2?.049:-.049
      const start=p(i-1,h,-w),end=p(i,h,w)
      const mid=p(i-.5,h-.021,0)
      const c=[0x825c35,0x805133,0xa27b4f][(i+j)%3]
      rod(trim.wood,c,start,mid,.028,5)
      rod(trim.wood,c,mid,end,.028,5)
    }
    beam(body.wood,0x7f5931,p(i-1,.737),p(i,.737),.052,.049,0)
  }
  const span=Math.hypot(l,d)
  const f=frame(at(x,n),l/span,-d/span)
  prop(box(f,span/2,0,span+.103,.146))
}

export function shelter(yard:Yard){
  ladder(yard)
  cooper(yard)
  hurdle(yard,-11.672,1.989,8.04,.744)
  hurdle(yard,2.714,2.985,5.324,2.081)
}
