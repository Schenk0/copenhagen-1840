import type {Frame} from '../geometry'
import type {Plan} from '../courts'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {type Exterior,type YardWork,front,buildWing} from '../wing'
import {pitched,dormer} from '../pitched'
import {dress} from '../models'
import {command,stable} from './westPlan'
import {side} from './lots'

const sand=0xcab999,pale=0xe0d4b8,oak=0x453e39,sill=0x948875,slate=0x4d4643
const flank=5.942,upper=9.184,centre=4.225
const brick=0xe9d2a3
const lower:Exterior={family:'straw',colour:brick,sash:pale,cellar:true,
  rows:[[2.312,4.837]],bays:1,surrounds:true}
const both:Exterior={...lower,bays:3,rows:[...lower.rows,[6.26,8.122]]}

// Paired flights of stone steps up to the south door. A thin forged
// balustrade follows both slopes and turns across the landing.
function arrival({body,trim}:YardWork,f:Frame){
  const high=1.714,width=.938,deep=1.511
  const p=f.pos
  const b=body.stone
  const iron=0x3f3a32
  b.box(sill,f,0,high/2,deep/2,2*width,high,deep)
  for(const s of sides){
    for(let i=0;i<10;i++){
      const u=width+i*.272,t=high-i*high/10
      const x=s*(u+.134)
      b.box(sill,f,x,t/2,deep/2,.27,t-.045,deep)
      b.box(0xb7a58d,f,x,t-.024,deep/2,.31,.063,deep+.066)
      const r=i===0||i===9?.032:.019
      rod(trim.iron,iron,p(x,t,deep-.058),p(x,t+.893,deep-.058),r,8)
      rod(trim.iron,iron,p(x,t+.196,deep-.058),p(x,t+.276,deep-.058),r+.014,8)
      rod(trim.iron,iron,p(x,t+.689,deep-.058),p(x,t+.772,deep-.058),r+.014,8)
    }
    for(const y of [.196,.872])rod(trim.iron,iron,p(s*1.065,high+y,deep-.058),p(s*3.556,.155+y,deep-.058),y>.5?.037:.021,9)
    for(const i of [0,1,2,3]){
      const x=(i+.5)*.242*s
      rod(trim.iron,iron,p(x,high-.009,deep-.058),p(x,high+.884,deep-.058),.018,7)
    }
  }
  for(const y of [.196,.872])rod(trim.iron,iron,p(-1.073,high+y,deep-.058),p(1.073,high+y,deep-.058),y>.5?.037:.021,9)
  const door=(high+4.837)*.5
  body.wood.box(oak,f,0,door,.038,1.718,3.124,.116)
  for(const s of sides){
    for(const [y,h] of [[2.334,.947],[3.58,1.218]]){
      const x=s*.367
      raised(trim.wood,0x29251e,f,x,y,.095,.624,h,.056,.015)
      raised(trim.wood,0x544d44,f,x,y,.141,.557,h-.088,.021,.013)
    }
    b.box(sand,f,s*.914,door,.107,.173,3.137,.223)
  }
  dress(f)('latch',.124,high+.941,.212)
  for(let i=-3;i<=3;i++)trim.iron.box(0x282625,f,i*.212,4.588,.132,.178,.383,.044)
  b.box(pale,f,0,4.947,.074,2.1,.207,.167)
  course(b,sand,f,-1.167,1.167,5.057,[[0,.03],[0,.21],[.074,.243],[.106,.371],[.168,.371],[.168,.023]])
  dress(f)('lantern',0,5.683,.277,.588,1.12)
  rod(trim.iron,iron,p(0,6.011,0),p(0,6.011,.362),.031)
}

function face(work:YardWork,f:Frame,w:number,street:boolean){
  const {body}=work
  const tile=body.roof
  const p=f.pos
  const center=shifted(f,w*.5-centre,.563)
  front(work,center,centre*2,upper,both,street?1775:1794)
  for(const s of sides){
    const l=s<0?0:w*.5+centre
    const a=shifted(f,l,0)
    const span=w*.5-centre
    front(work,a,span,flank,lower,1747+s)
    const x=w*.5+s*centre,rise=upper-flank
    const back=1.488
    const b=body.get('straw')
    b.quad(brick,p(x,0,0),p(x,0,.563),p(x,upper,.563),p(x,upper,0))
    b.tri(brick,p(x,upper,0),p(x,upper,-back),p(x,flank,0))
    const z=x+s*(span+.224)
    tile.quad(slate,p(x,flank,.158),p(z,flank,.158),p(z,upper,-back),p(x,upper,-back),span/2,rise/2)
    rod(body.wood,0x5f4b39,p(z,flank,.158),p(z,upper,-back),.077,7)
    dormer(body,a,span/2,flank,.047,142+s,true,slate)
    for(const y of [2.002,5.946])body.stone.box(sand,f,x,y,.291,.069,.094,.664)
  }
  if(!street)dormer(body,center,centre,upper,-.326,29,true,slate)
}

export function kommandant(work:YardWork){
  const {body}=work
  for(const i of [0,2]){
    const {w,f}=side(command.p,i)
    face(work,f,w,i===0)
  }
  for(const i of [1,3]){
    const {w,f}=side(command.p,i)
    const m=w/2
    const g=shifted(f,0,.091)
    const centres=[m-2.757,m,m+2.757]
    front(work,g,w,flank,{...lower,bays:3,centres},1702+i)
    const b=body.get('straw')
    const inset=1.472
    wall(b,brick,g,inset,w-inset,flank,6.26)
    wall(b,brick,g,inset,w-inset,8.122,upper)
    let l=inset
    for(const [j,x]of centres.entries()){
      wall(b,brick,g,l,x-.644,6.26,8.122)
      sash(body,work.trim,g,{x,width:1.288,y:6.26,h:1.862,id:1758+j,frame:pale,trim:sand})
      l=x+.644
    }
    wall(b,brick,g,l,w-inset,6.26,8.122)
    cornice(body,shifted(g,inset,0),w-2*inset,upper,sand)
    for(const s of sides){
      const x=s>0?w:0,u=x-s*inset
      b.tri(brick,g.pos(x,flank,0),g.pos(u,upper,0),g.pos(u,flank,0))
      rod(body.stone,sill,g.pos(x,flank,.061),g.pos(u,upper,.061),.073)
    }
    if(i===3)arrival(work,shifted(f,m,.094))
  }
  const f=command.axis
  function rectangle(x:number,z:number,across=false):Plan{
    return across?[f.point(x,z),f.point(x,-z),f.point(-x,-z),f.point(-x,z)]:
      [f.point(-x,z),f.point(x,z),f.point(x,-z),f.point(-x,-z)]
  }
  const stack=pitched(body,rectangle(command.w/2-.078,command.d/2-1.57),upper,3.142,slate)
  pitched(body,rectangle(centre-.09,command.d/2+.427,true),upper,3.116,slate,.573)
  for(const q of [.248,.752])stack(q,0xa38973,.786)
  const annex:Exterior={family:'straw',colour:0xe1c288,wood:oak,sash:pale,bays:3,rows:[[.673,2.347]]}
  buildWing(work,stable,{front:annex,back:{...annex,door:[0,1]},roof:{high:3.128,rise:1.777,tile:0x9a5743}},196)
}
