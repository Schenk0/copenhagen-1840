import type {Frame,P} from '../geometry'
import {sides} from '../mason'
import {dimensions,dress,type Model} from '../models'
import {rod} from '../moulding'
import {rectangle} from '../placement'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {ground} from './site'

export const oak=0x6a4830,ash=0xa58355,tar=0x43332a,iron=0x383432,bark=0x67503c
export function block(f:Frame,x:number,n:number,w:number,d:number,a=0){
  prop(rectangle(f,x,n,w,d,a))
}

export function cargo(f:Frame,name:Model,x:number,n:number,turn=0,k=1){
  const [w,h,d]=dimensions[name]
  const y=ground(f.point(x,n))
  dress(f)(name,x,y,n,turn,k)
  block(f,x,n,w*k*.928,d*k*.928,turn)
  return y+h*k
}

export function seat({body,trim}:YardWork,f:Frame,x:number,n:number,width=2.48){
  const y=ground(f.point(x,n))
  for(const s of sides){
    const u=x+s*(width*.5-.246)
    const foot=ground(f.point(u,n))
    for(const t of sides){
      beam(body.wood,tar,f.pos(u,foot-.137,n+t*.233),f.pos(u,y+.466,n+t*.114),.1,.1)
      trim.iron.post(iron,f.point(u,n+t*.114),y+.469,y+.486,.024,.021,5)
    }
    body.wood.box(oak,f,u,y+.358,n,.123,.119,.486)
    body.wood.box(s>0?ash:oak,f,x,y+.438,n+s*.116,width,.083,.221)
  }
  block(f,x,n,width,.474)
  return y+.486
}

export function rack({body,trim}:YardWork,f:Frame,x:number,n:number,width:number,top:number,shade=false){
  const p=f.pos
  for(const s of sides){
    const a=x+s*width/2
    for(const d of sides){
      beam(body.wood,oak,p(a,ground(f.point(a,n+d*.7))-.084,n+d*.709),p(a,top+.276,n-d*.13),.128,.128)
      beam(body.wood,tar,p(a,top-.008,n+d*.729),p(a,top+.254,n),.132,.134)
    }
    beam(trim.wood,ash,p(a,top-.729,n+.294),p(a-s*.646,top-.103,n+.141),.076,.086)
    if(shade)body.wood.quad(0x725743,p(x-width/2-.264,top+.307,n),p(x+width/2+.264,top+.307,n),
      p(x+width/2+.264,top-.12,n+s*.98),p(x-width/2-.264,top-.12,n+s*.98),2.6,.978)
    block(f,a,n,.21,1.34)
  }
  rod(body.wood,bark,p(x-width/2-.31,top,n),p(x+width/2+.31,top,n),.123,8)
}

export function boundary({body,trim}:YardWork,f:Frame,x:number,n:number,width:number,height=1.062,picket=false,solid=true){
  const steps=Math.ceil(width/2.42)
  let prev:P=[x,n]
  for(let i=0;i<=steps;i++){
    const u=x+i*width/steps,y=ground(f.point(u,n))
    const h=y+height+.043*Math.sin(i*1.6)
    body.wood.box(tar,f,u,(h+y)/2-.02,n,.119,h-y+.185,.122)
    if(picket)body.wood.box(ash,f,u,h+.067,n,.16,.053,.16)
    if(i){
      const [a,t]=prev
      for(const q of [.269,.817])beam(body.wood,oak,f.pos(a,t+height*q,n+.046),f.pos(u,y+height*q,n+.046),.086,.118,.004)
      if(picket){
        const m=Math.ceil((u-a)/.228)
        for(let j=1;j<m;j++){
          const v=a+(u-a)*j/m,b=t+(y-t)*j/m
          trim.wood.box(j%3?0x605144:0x735e4e,f,v,b+height*.494,n+.102,.091,height*.931,.041)
          trim.wood.tri(0x97795d,f.pos(v-.046,b+height*.958,n+.122),f.pos(v,b+height*1.037,n+.122),f.pos(v+.046,b+height*.958,n+.122))
        }
      }
    }
    prev=[u,y]
  }
  if(solid)block(f,x+width/2,n+.036,width,.121)
}
