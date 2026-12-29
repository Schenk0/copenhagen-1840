import type {Batch,Frame} from '../geometry'
import {sides} from '../mason'
import {course} from '../moulding'
import type {Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import type {House} from './houses'

const wash:Record<number,number>={
  1:0xc9ae88,3:0xb9ac93,6:0x9e7862,8:0x687a68,9:0xe5cc98,
  10:0xad804c,11:0x9caaa8,12:0xe1b871,13:0x637b84,16:0xe2c688,
  18:0xadc2c0,20:0x70827a,22:0xd9a04e,23:0xdec79d,24:0xbdb7a1,
  25:0xb6775a,29:0xc98473,31:0xb4a38d,34:0xb0a684,35:0xb48652,
  273:0xc1b59d,275:0xbca487,276:0x838987,277:0x928670,279:0xac6c4a
}

// The same openings as pierced(), with the measured bays packed into
// the limewash coordinates used by siding.ts. Rain gathers at the sills,
// where the downpipe meets the party wall and under the projecting cornice.
export function quayWall(b:Batch,f:Frame,w:number,d:House,lot:number,count:number,base:number,level:number,holes:Hole[]){
  const belt=base+level,coat=wash[lot]??d.paint
  const bands=[1,3,6,9,13,16,23,24,31,273,276,279].includes(lot)
  const extent=count*256+.004,course=d.floors*100+(bands?30:20)+.001
  const uv=(x:number,y:number):[number,number]=>[extent+(w-x)*count/w,course+(y-base)/level]
  const rows=[...new Set([base,belt,d.eave,...holes.flatMap(v=>[v.y,v.y+v.h])])].sort((a,b)=>a-b)
  const sorted=[...holes].sort((a,b)=>a.x-b.x)
  for(let i=1;i<rows.length;i++){
    const y=rows[i-1],z=rows[i],c=y<belt?coat:d.paint
    if(y<base||z>d.eave||z-y<.0001)continue
    const slab=(l:number,r:number)=>{
      if(r-l<.0001)return
      const a=f.pos(l,y,0),e=f.pos(r,z,0)
      b.tri(c,a,f.pos(l,z,0),e,uv(l,y),uv(l,z),uv(r,z))
      b.tri(c,a,e,f.pos(r,y,0),uv(l,y),uv(r,z),uv(r,y))
    }
    let x=0
    for(const o of sorted){
      if(o.y>=z||o.y+o.h<=y)continue
      slab(x,o.x-o.w*.5)
      x=o.x+o.w*.5
    }
    slab(x,w)
  }
}

// Rooms airing in groups, sometimes a whole floor. Keep the workers'
// doors, galleries and Andersen's actual open room clear.
export function airing(lot:number,i:number,j:number){
  if(j===1)return lot===3&&i>=2||lot===5&&i===1||lot===7&&i>1||
    lot===10&&i===2||lot===11&&i<2||lot===13&&i===1||lot===14&&i>=4||
    lot===18&&i===1||lot===20&&i===3||lot===24&&i>=2||lot===26&&i===0||
    lot===29&&i===0||lot===33&&i>=5&&i<=6||lot===35&&i<2||
    lot===274&&i===2||lot===277&&i<2||lot===282&&i===5
  return j===2&&(lot===8&&i===1||lot===12&&i>1||lot===16&&i===0||
    lot===19&&i<2||lot===22&&i===4||lot===27&&i===2||lot===32&&i===1||
    lot===34&&i===3||lot===275&&i===0||lot===279&&i>=4)
}

export function linen({body,trim}:YardWork,f:Frame,o:Hole,id:number){
  const {x,y,h,w}=o,p=f.pos,rail=y+.652*h,l=x-w*.5,r=x+w*.5
  body.wood.quad(0x261d17,p(l,y,-.502),p(l,y+h,-.502),p(r,y+h,-.502),p(r,y,-.502))
  body.wood.box(0x9d7958,f,x,y+.029,-.301,w,.051,.435)
  body.wood.box(0x4b3829,f,x,rail,-.309,w,.071,.418)
  for(const s of sides){
    const full=id%3===s+1
    const point=(i:number,j:number)=>{
      const u=i/7,v=j/3
      const fold=u*14.75+.39*Math.sin(5.3*v)
      const width=.119+(full?.308:.192)*Math.abs(v-.311)*1.391
      return p(x+s*(w*.5-.008-u*width),y+.051+v*(rail-y-.048)+.019*Math.sin(fold),-.252+.034*Math.cos(fold)+.041*v)
    }
    for(let i=0;i<7;i++)for(let j=0;j<3;j++){
      trim.wood.quad(full?0xffefca:0xe9dcc9,point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j))
    }
  }
}

// Only the three visible faces of each stile and rail. Its end grain
// and rear face are already hidden by the neighbouring bars and glass.
export function glazingBars(wood:Batch,f:Frame,{x,y,w,h}:Hole,c:number){
  const p=f.pos,l=x-w*.5,r=x+w*.5
  for(const u of [l+.027,x,r-.027]){
    const a=u-.028,b=u+.028,t=y+h
    wood.quad(c,p(a,y,-.073),p(a,t,-.073),p(b,t,-.073),p(b,y,-.073))
    for(const z of [a,b])wood.quad(c,p(z,y,-.073),p(z,t,-.073),p(z,t,-.2),p(z,y,-.2))
  }
  for(const v of [y+.031,y+h*.656,y+h-.036]){
    course(wood,c,f,l,r,v,[[-.031,-.197],[-.031,-.067],[.031,-.067],[.031,-.197]])
  }
}

// Narrow eaves at the plain houses, longer stone hoods over the principal
// floor and occasional paired supports, all fitted inside one bay.
export function frontage({body,trim}:YardWork,f:Frame,lot:number,d:House,w:number,base:number,level:number){
  const formal=[3,9,11,13,16,22,24,29,279].includes(lot)
  const plain=[4,5,8,10,12,14,18,23,26,30,35,273,275].includes(lot)
  if(!formal&&!plain)return
  const bay=w/d.bays,x=w*.5,light=Math.min(1.364,bay*.637),chalk=0xeee0bf,ash=0xb9a686
  const stone=lot===13||lot===24?0xdfd7bf:chalk
  const y=base+level,head=y+.213*level+Math.min(level*(d.floors===2?.589:.652),2.214)
  const end=d.eave-.031
  if(formal){
    course(body.stone,0x927c60,f,.012,w-.012,end,[[-.227,.047],[-.227,.242],[-.194,.254]])
    course(body.stone,stone,f,.007,w-.007,end,[[-.143,.21],[-.107,.351],[-.062,.45],[.011,.454],[.014,.302]])
    const span=Math.min(.459+light,bay-.093)
    for(let i=0;i<d.bays;i++){
      const u=(i+.5)*bay+(lot===29&&i<2?(i?-.229:.229):0)
      const reach=lot===29&&i<2?span-.36:span
      course(trim.stone,stone,f,u-reach*.5,u+reach*.5,head,[
        [.087,.034],[.093,.158],[.147,.217],[.181,.297],[.249,.297],[.249,-.018]
      ])
      for(const s of sides){
        const q=u+s*(light*.5-.046)
        trim.stone.box(ash,f,q,head+.031,.079,.119,.201,.167)
        trim.stone.box(stone,f,q,head+.083,.121,.156,.085,.189)
      }
    }
  }else if(lot!==5){
    course(body.stone,ash,f,.014,w-.014,end,[[-.402,-.011],[-.402,.111],[-.344,.141],[-.308,.094]])
    course(body.stone,stone,f,.004,w-.004,end,[[-.161,.123],[-.096,.284],[-.061,.361],[.022,.372],[.031,.176]])
  }
  if([3,5,8,10,13,16,18,23,24,29,30,273].includes(lot)){
    const sill=y+level*.213
    course(body.stone,stone,f,.014,w-.218,sill,[[-.199,-.007],[-.199,.068],[-.134,.099],[-.072,.174],[-.021,.18],[-.006,-.007]])
  }
  if(lot===12){
    // Two shallow horizontal fields in the Lille Strandstræde print.
    for(const t of [y+level,y+level*2]){
      if(t>y+level)body.stone.box(0xc38a46,f,x,t,.024,w*.55,.565,.081)
      for(const s of sides)trim.stone.box(0xe4b775,f,x,t+s*.277,.097,w*.556,.062,.141)
    }
  }
}
