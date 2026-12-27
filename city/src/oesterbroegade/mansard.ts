import type {V} from '../geometry'
import {bead,archFace,cornice,sash,shifted,sides} from '../mason'
import {rod} from '../moulding'
import {pierced} from '../palace/masonry'
import {pitched} from '../pitched'
import type {YardWork} from '../wing'
import {axis,point,pos,width} from './plan'

const dark=0x5b4b42,umber=0x503b2b,ivory=0xe6d6b7,clay=0x93523a

// Five windows across the long dormer. The lower roof skirts the party
// walls, pulling in more steeply than the hipped covering above.
export function mansard(work:YardWork,h:number){
  const {body,trim}=work
  const shoulder=h+3.183
  const hi:[number,number][]=[[-.05,1.518],[width-.16,1.518],[width-.96,9.638],[-.802,9.638]]
  const low=[[-.147,-.411],[width+.088,-.411],[width-.941,11.431],[-1.077,11.431]]
  for(let i=0;i<4;i++){
    const j=(i+1)%4,[x,z]=hi[i],[u,t]=hi[j]
    const bottom=(k:number)=>pos(low[k][0],h,low[k][1])
    const a=pos(x,shoulder,z),b=pos(u,shoulder,t)
    body.roof.quad(clay,bottom(i),a,b,bottom(j),Math.hypot(u-x,t-z)*.481,1.831)
    rod(body.wood,dark,bottom(i),bottom(j),.073,6)
    if(i===1||i===3){
      const m=(x+u)*.5
      body.get('render').tri(0xb19477,a,pos(m,shoulder+2.061,5.51),b)
    }
  }
  const corner=(k:number)=>point(hi[k][0],hi[k][1])
  const flue=pitched(body,[corner(0),corner(1),corner(2),corner(3)],shoulder,2.127,clay,.031)
  flue(.101,0xb38868,.733)
  flue(.843,0xb88a6b,.918)
  const w=11.574,x=width*.5
  const f=shifted(axis,x-w*.5,-.047)
  const openings=Array.from({length:5},(_,i)=>({x:w*(i+.5)/5,w:1.284,y:h+.589,h:1.883}))
  pierced(body.get('render'),f,w,0xe0ca9e,h+2.89,openings,h+.181)
  for(const [i,o] of openings.entries())sash(body,trim,f,{...o,width:o.w,id:8260+i,frame:ivory,room:i})
  cornice(body,f,w,h+2.881,ivory)
  for(const u of [0,w]){
    body.stone.quad(0x887663,f.pos(u,h+.182,0),f.pos(u,h+2.91,0),f.pos(u,h+3.229,-2.116),f.pos(u,h+.099,-2.126))
  }
  body.iron.quad(dark,f.pos(-.074,h+2.911,.273),f.pos(-.074,h+3.266,-2.271),
    f.pos(w+.073,h+3.266,-2.271),f.pos(w+.073,h+2.911,.273))
  body.stone.box(ivory,f,w*.5,h+.448,.039,w+.187,.134,.192)
  for(const s of sides){
    const u=x+s*7.616
    const cap=archFace(axis,u,h+1.846,.793,.674)
    body.wood.box(umber,axis,u,h+1.244,-.338,1.389,1.578,.497)
    const face=shifted(axis,0,-.076)
    body.wood.box(0x40362f,axis,u,h+1.219,-.281,1.249,1.202,.013)
    sash(body,trim,face,{x:u,width:1.059,y:h+.684,h:1.172,id:s+8311,frame:ivory})
    for(let i=0;i<14;i++){
      const a=i*Math.PI/14,b=(i+1)*Math.PI/14
      body.wood.tri(ivory,axis.pos(u,h+1.83,-.071),cap(a,0,-.058),cap(b,0,-.058))
      body.iron.quad(dark,cap(a,0,.097),cap(a,0,-1.933),cap(b,0,-1.933),cap(b,0,.097))
    }
    bead(body.wood,ivory,cap,-.073,.024,.088)
    for(const a of sides)body.wood.box(ivory,axis,u+.653*a,h+1.217,-.068,.183,1.251,.163)
    // Copper-lined round lights set higher on the shallow pitch.
    const pt=(i:number,r:number,n:number):V=>axis.pos(u-.377*s+r*Math.cos(i*Math.PI/10),h+4.062+r*Math.sin(i*Math.PI/10),n)
    for(let i=0;i<20;i++){
      body.wood.tri(0x322c27,pt(0,0,-2.15),pt(i,.515,-2.15),pt(i+1,.515,-2.15))
      body.iron.quad(0x59645f,pt(i,.516,-2.133),pt(i,.516,-4.704),pt(i+1,.516,-4.704),pt(i+1,.516,-2.133))
      rod(body.wood,ivory,pt(i,.503,-2.105),pt(i+1,.503,-2.105),.047,5)
    }
    for(const k of [0,5])rod(body.wood,ivory,pt(k,.48,-2.118),pt(k+10,.48,-2.118),.025)
  }
}
