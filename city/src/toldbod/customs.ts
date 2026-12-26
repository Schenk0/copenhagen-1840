import type {Frame} from '../geometry'
import {cream,sandstone} from '../holmen/stonework'
import {elevation,rows,stacks,teal} from '../holmen/yard/exterior'
import {face,house} from '../holmen/yard/plan'
import {arch,archFace,bead,cornice,legend,sides,wall} from '../mason'
import {rod} from '../moulding'
import {casement,pediment,pierced} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {outline,sphere} from '../trinity/carving'
import {crown} from '../trinity/relief'
import type {YardWork} from '../wing'
import {arcade,customs,head,piers,q} from './site'

const buff=0xc9ae81,quoin=0xb4a38d,clay=0x9b543d,cap=0xdbccb0

// The king's crown between the trident and a winged staff of trade.
// The arched frontispiece sits in front of the hip, clear of the dormers.
function relief({body}:YardWork,f:Frame){
  const c=body.stone
  const at=archFace(f,13.5,10.32,7.67,4.14)
  for(let j=0;j<28;j++){
    const a=j*Math.PI/28,b=(j+1)*Math.PI/28
    c.tri(0x9a8b76,at(a,0,.62),at(b,0,.62),f.pos(13.5,10.31,.62))
    c.quad(0x817969,at(a,0,.62),at(b,0,.62),at(b,0,-.7),at(a,0,-.7))
  }
  arch(c,cap,at,0,.33,.32,.49,23)
  bead(c,cream,at,.31,.839,.127)
  bead(c,quoin,at,-.11,.702,.072)
  c.box(cap,f,13.5,10.34,.408,16.75,.224,1.278)
  crown(body,f,13.5,12.41,.84,2.28,true)
  outline(c,cream,f,13.5,11.58,.737,.77,.83,.143)
  sphere(c,0xaf9270,f,13.5,11.58,.64,.69,12,.824)
  for(const s of sides){
    const p=(u:number,h:number,n=.783)=>f.pos(13.5+s*u,h,n)
    for(let i=0;i<5;i++){
      const x=1.061+.827*i
      rod(c,quoin,p(x,11.28),p(x+1.316,10.69),.235,7)
      rod(c,cap,p(x,11.31),p(x+1.21,10.94),.121,7)
    }
    rod(c,cream,p(1.34,10.78),p(3.41,12.93),.09,7)
    for(const d of sides){
      if(s>0)rod(c,cap,p(3.147,12.64),p(3.104+d*.772,12.8-d*.452),.137)
      else{
        rod(c,cream,p(2.612,12.09),p(2.74+d*.497,12.29-d*.296),.079)
        rod(c,cream,p(2.74+d*.497,12.29-d*.296),p(3.28+d*.497,12.83-d*.296),.079)
      }
    }
  }
}

export function chamber(work:YardWork){
  const {body,trim}=work
  const b=body.stone
  for(let i=0;i<4;i++){
    const {w,f}=face(customs,i)
    const holes=rows(w,i%2?4:23,[[1.157,1.978]],1.483)
    for(let j=0;j<holes.length;j++){
      if(i%2||![3,19].includes(j))continue
      const x=holes[j].x
      holes[j]={x,y:.16,w:2.39,h:3.34,type:'door',tone:teal,rise:.861}
      const top=archFace(f,x,2.639,1.195,.861)
      arch(b,cap,top,0,.302,.001,.244)
      for(const s of sides)b.box(cap,f,x+s*1.35,1.27,.079,.31,2.64,.286)
      b.box(buff,f,x,5.068,.023,4.61,2.244,.66)
      b.box(teal,f,x,4.976,.385,1.23,1.63,.133)
      pediment(work,f,x,6.136,5.322,1.344,.665,cap)
    }
    elevation(work,f,w,{paint:buff,eave:4.418,cap,drain:true},holes)
    if(i%2)continue
    for(const j of [1,5,17,21])dormer(body,f,w*(j+.5)/23,4.544,-.49,j,true,clay)
  }
  pitched(body,customs.p,4.418,5.125,clay,.237)
  stacks(work,customs,9.54,[.09,.91])
  const low=face(head,2).f
  const doors=rows(27,5,[[.207,3.376]],2.244)
  for(const d of doors){d.type='door';d.tone=teal}
  elevation(work,low,27,{paint:0x9e8e73,eave:5.19},doors)
  legend(body,low,13.5,4.235,.163,4.287,.63,['TOLDKAMMER'])
  for(const i of [1,3])wall(b,quoin,face(head,i).f,0,1.31,-.03,5.3)
  const {f}=arcade
  b.box(0x91826e,f,13.5,5.245,-2.49,27.18,.38,5.63)
  for(const x of piers){
    b.box(quoin,f,x,2.279,-.66,2.07,4.66,1.294)
    for(let j=0;j<8;j++){
      b.box(j%2?0xa89884:quoin,f,x,.26+j*.427,-.66,2.145,.393,1.422)
    }
    for(const y of [.24,3.451])b.box(cap,f,x,y,-.66,2.418,.235,1.661)
    b.box(cap,f,x,5.105,-.66,2.24,.381,1.572)
    trim.stone.box(cap,f,x,4.873,-2.92,.427,.384,3.281)
  }
  for(const x of piers.slice(1)){
    const at=archFace(f,x-2.7,3.48,1.665,1.185)
    for(const n of [0,-1.318]){
      arch(b,sandstone,at,0,.484,n,.146,13)
      bead(b,cap,at,.031,n+.111,.072)
      for(let j=0;j<12;j++){
        const a=j*Math.PI/12,r=(j+1)*Math.PI/12
        const end=(t:number)=>f.pos(x-2.7+Math.cos(t)*1.665,5.294,n)
        b.quad(quoin,at(a,0,n),at(r,0,n),end(r),end(a))
        if(!n)b.quad(0x8d7e6a,at(a,0,n),at(a,0,-1.32),at(r,0,-1.32),at(r,0,n))
      }
    }
  }
  const main=house(q(539.3,120.9),q(512.3,120.9),19.2)
  for(let i=0;i<4;i++){
    const {f,w}=face(main,i)
    const windows=rows(w,i%2?6:10,[[6.492,2.27]],1.462)
    pierced(body.get('render'),f,w,0xd7c098,10.15,windows,5.273)
    windows.forEach((v,j)=>casement(work,f,v,j,'plain',cream,true))
    b.box(cap,f,w*.5,5.523,.054,w+.35,.215,.341)
    cornice(body,f,w,10.111,cap,true)
    if(!i){
      for(const x of piers){
        for(const s of sides)b.box(cap,f,x+s*.354,7.67,.107,.319,4.261,.318)
        for(const y of [5.801,9.626])b.box(cap,f,x,y,.152,1.231,.269,.439)
      }
    }
  }
  pitched(body,main.p,10.16,6.727,clay,.315)
  stacks(work,main,16.887,[.257,.743])
  relief(work,f)
}
