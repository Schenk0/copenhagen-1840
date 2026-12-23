import {DoubleSide, MeshStandardMaterial, type Group} from 'three'
import {along, Batch, type Frame} from '../geometry'
import {archFace, bead, shifted, sides, wall, Work} from '../mason'
import {course, raised, rod} from '../moulding'
import {cabinet,casing,darkOak,teak} from '../joinery'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {axis, point, rectangle} from './plan'
import {gateSpring as spring} from './portal'
import {ash, lead, oak, pale, sandstone} from './masonry'
import {gatePiers, hall, mid, palace, flight} from './castlePlan'

const {entrance,nose,gate:r}=palace
const {from,to,edge,centre,near,far,side,floor,pier}=hall
const {PI,cos,sin}=Math
const white=0xece2ce
const plinth=0xb2a490
const earth=0x9c8872
const at=axis(mid,0)
const rise=2.156

// Two rows of paired piers leave a central carriageway. At the
// crossings the barrel vaults resolve into four triangular webs.
const segments=16
function crossing({body}:YardWork,l:number,u:number,v:number,t:number){
  const lime=body.get('whitewash')
  for(const sx of sides)for(const sz of sides)for(const along of [false,true]){
    // Each half web runs from the diagonal groin to a wall arch.
    // The opening follows exactly the same profile as the barrel beside it.
    const pos=(k:number,end:boolean)=>{
      const a=PI*k/(2*segments)
      const c=cos(a),edge=end?1:c
      const x=sx*(along?edge:c),n=sz*(along?c:edge)
      return at.pos((l+u+x*(u-l))/2,spring+rise*sin(a),(v+t+n*(t-v))/2)
    }
    lime.tri(white,pos(0,false),pos(1,true),pos(1,false))
    for(let i=1;i<segments;i++)
      lime.quad(white,pos(i,false),pos(i,true),pos(i+1,true),pos(i+1,false))
  }
}

// Intrados of one arch. The panels are cut on radial planes. Raised
// lips cast actual shadows around the recessed fields of the soffit.
function vault({body,trim}:YardWork,f:Frame,radius:number,depth:number,coffers=true){
  const arc=archFace(f,0,spring,radius,rise)
  const bays=Math.max(1,Math.round(depth/1.576)), count=11
  for(let i=0;i<segments*2;i++){
    const a=i/(segments*2)*PI,b=(i+1)/(segments*2)*PI
    body.get('whitewash').quad(white,arc(a,0,0),arc(b,0,0),arc(b,0,-depth),arc(a,0,-depth))
  }
  if(!coffers)return
  for(let i=0;i<bays;i++)for(let j=0;j<count;j++){
    const c=(i+.5)*depth/bays,a=(j+.5)*PI/count
    const ring=(x:number,y:number,d:number)=>{
      const half=x*PI/count, w=depth*y/bays
      const p=(u:number,v:number)=>arc(a+u*half,-d,-c+v*w)
      return [p(-1,-1),p(1,-1),p(1,1),p(-1,1)]
    }
    const rows=[ring(.427,.412,.016),ring(.388,.369,.084),ring(.319,.301,.087),ring(.273,.264,.039)]
    for(let k=0;k<rows.length-1;k++)for(let e=0;e<4;e++){
      const n=(e+1)%4
      trim.stone.quad(k===2?earth:k===1?pale:0xc2ad93,rows[k][e],rows[k][n],rows[k+1][n],rows[k+1][e])
    }
  }
  for(const n of [-depth+.035,-.149]){
    bead(trim.stone,sandstone,arc,-.104,n,.117,30)
    bead(trim.stone,pale,arc,-.131,n+.035,.064,30)
  }
}

function pillar({body,trim}:YardWork,u:number,n:number,x:number){
  const slab=axis(mid+u,n)
  body.stone.box(0xdacdb9,slab,0,spring*.5,0,x*2-.179,spring,2*pier-.177)
  body.stone.box(plinth,slab,0,.567,0,2*x+.071,1.112,2*pier+.059)
  for(const s of sides){
    const l=slab.point(-s*x,s*pier),c=slab.point(s*x,s*pier),q=slab.point(s*x,-s*pier)
    for(const [f,w] of [[along(l,c),x*2],[along(c,q),pier*2]] as const){
      course(body.stone,sandstone,f,-.046,w+.046,1.118,[[-.081,-.019],[-.078,.078],[.018,.116],[.111,.108],
        [.134,.042],[.204,.003],[.206,-.096]])
      raised(trim.stone,pale,f,w/2,3.187,-.128,w-.183,3.646,.095,.044)
      for(const d of sides){
        const left=w/2+d*(w*.211)
        raised(trim.stone,0xd7c9b5,f,left,3.193,-.065,w*.411,3.532,.056,.034)
        raised(trim.stone,0xbfae98,f,left,3.195,-.031,w*.33,3.362,.037,.026)
        raised(trim.stone,0xd9ccb5,f,left,3.204,-.004,w*.307,3.239,.026,.021)
      }
      course(body.stone,pale,f,-.081,w+.081,spring,[[-1.147,-.093],[-1.147,.007],[-1.041,.037],
        [-.958,.113],[-.873,.119],[-.857,.022],[-.399,.025],[-.358,.117],[-.313,.128],
        [-.246,.201],[-.171,.346],[-.072,.357],[-.046,.434],[.047,.422],[.057,-.081]])
    }
  }
  body.stone.box(sandstone,slab,0,spring-.092,0,2*x+.594,.189,2*pier+.602)
}

// Borrow light through radial transoms above the inner doors. The
// rooms behind them are represented by a frosted, luminous backing.
function transom(work:YardWork,b:Batch,f:Frame,h:number,r:number,rise:number){
  const arc=archFace(f,0,h,r,rise)
  const {body,trim}=work
  const p=f.pos(0,h,.024)
  for(let i=0;i<36;i++)b.tri(0xdacfb5,p,arc(i*PI/36,0,.026),arc((i+1)*PI/36,0,.026))
  for(let i=1;i<12;i++){
    const a=arc(i*PI/12,0,.089)
    rod(trim.wood,0x927c62,f.pos(0,h,.089),a,.022,6)
  }
  bead(body.stone,pale,arc,.003,-.077,.159)
  bead(trim.wood,0xb09d7c,arc,-.064,.034,.07)
  body.wood.box(0xa58b70,f,0,h+.012,.068,2*r,.082,.139)
  const hub=archFace(f,0,h,r*.273,rise*.266)
  bead(trim.wood,0xc1aa83,hub,-.034,.093,.039)
}

function walls(work:YardWork,glass:Batch){
  const {body}=work
  const sideX=(near+far)/2,outerX=(edge+side)/2
  for(const s of sides){
    for(const n of gatePiers){
      pillar(work,s*sideX,n,(far-near)/2)
      pillar(work,s*outerX,n,(edge-side)/2)
    }
    const center=at.point(s*edge,centre)
    const f=along(center,at.point(s*edge,centre+s))
    for(const t of sides){
      const section=shifted(f,t>0?flight.half:(to-from)/2,0)
      const w=(from-to)/2-flight.half
      wall(body.get('whitewash'),white,section,0,w,-.1,spring+rise)
      body.stone.box(plinth,section,w/2,.546,.027,w,1.213,.122)
      for(let j=0;j<4;j++)raised(work.trim.stone,pale,section,w/2,1.647+.846*j,.043,w-.763,.706,.084,.03)
    }
    const arc=archFace(f,0,spring,flight.half,rise)
    for(let i=0;i<26;i++){
      const a=arc(i*PI/26,0,0),b=arc((i+1)*PI/26,0,0)
      body.get('whitewash').quad(white,a,b,[b[0],spring+rise,b[2]],[a[0],spring+rise,a[2]])
    }
    const y=s===1?from:to
    const end=along(at.point(0,y),at.point(-s,y))
    const head=archFace(end,0,spring,r,r)
    for(let i=0;i<24;i++){
      const a=head(i*PI/24,0,0),b=head((i+1)*PI/24,0,0)
      body.get('whitewash').quad(white,a,b,[b[0],spring+rise,b[2]],[a[0],spring+rise,a[2]])
    }
    for(const k of sides){
      const span=edge-r
      const door=shifted(end,k*5.724,.094)
      wall(body.get('whitewash'),white,end,k===1?r:-edge,k===1?edge:-r,-.066,spring+rise)
      body.stone.box(plinth,end,k*(r+span*.5),.568,.037,span,1.137,.115)
      cabinet(body,work.trim,door,0,floor,2.053,3.764,darkOak,teak)
      casing(body,work.trim,door,0,floor,2.053,3.764,sandstone)
      transom(work,glass,door,4.173,1.127,1.115)
    }
  }
}

function setts(work:YardWork,f:Frame,w:number,d:number){
  const b=work.trim.stone
  const nx=Math.round(w/.772),nn=Math.round(d/.681)
  const a=w/nx,k=d/nn
  work.body.stone.box(0x95816b,f,0,floor-.083,-d/2,w,.15,d)
  const deck=(u:number,n:number)=>f.pos(u,floor+.003,n)
  for(let i=0;i<nx;i++)for(let j=0;j<nn;j++){
    const x=-w/2+i*a,n=-j*k
    const c=(i+j)%2?0xb7ab9b:0xc9beab
    b.quad(c,deck(x+.005,n-.004),deck(x+.005,n-k+.006),deck(x+a-.005,n-k+.006),deck(x+a-.005,n-.004))
  }
}

function stairway(work:YardWork,s:number,glass:Batch){
  const {half,start,run,rise,count,stop}=flight
  const {body,trim}=work
  const f=along(at.point(s*edge,centre),at.point(s*edge,centre+s))
  const width=half*2,depth=stop-edge,end=shifted(f,0,-depth)
  const y=rise+floor
  const chalk=body.get('whitewash')
  vault(work,f,half,depth)
  wall(chalk,white,end,-half,half,0,spring+2.18)
  cabinet(body,trim,end,0,y,2.477,3.086,darkOak,teak)
  casing(body,trim,end,0,y,2.477,3.086,pale)
  transom(work,glass,end,6.374,1.499,1.463)
  const d=start-edge
  setts(work,f,width,d)
  for(let i=0;i<count;i++){
    const t=d+i*run/count
    const h=floor+(i+1)*rise/count
    const a=depth-t
    body.stone.box(i%2?0xb9a894:0xb8ab9d,f,0,h-.107,-t-a*.5,width,.213,a)
    trim.stone.box(0xccbdac,f,0,h-.028,-t,width,.054,.096)
    trim.stone.box(ash,f,0,h-.079,-t-.022,width,.028,.039)
  }
  for(const side of sides){
    const x=side*half
    body.get('whitewash').quad(white,f.pos(x,0,0),f.pos(x,spring,0),f.pos(x,spring,-depth),f.pos(x,0,-depth))
    const a=f.pos(x*.94,1.04,-d),b=f.pos(x*.94,y+1.084,-d-run)
    rod(trim.wood,oak,a,b,.059,10)
    for(let i=0;i<=6;i++){
      const t=i/6
      const n=-d-t*run
      rod(trim.iron,lead,f.pos(x,t*rise+.849,n),f.pos(x*.94,t*rise+1.046,n),.025,7)
    }
    body.stone.box(sandstone,f,x,5.979,-depth*.5,.221,.243,depth)
  }
}

export function vestibule(group:Group){
  const work={body:new Work('honed'),trim:new Work('honed')}
  const glass=new Batch()
  walls(work,glass)
  setts(work,axis(mid,from),edge*2,from-to)
  for(const s of sides){
    stairway(work,s,glass)
    const h=s>0?nose:to, depth=h-(s>0?from:entrance)
    const f=axis(mid,h)
    setts(work,f,2*r,depth)
    vault(work,f,r,depth)
    for(const t of sides){
      const panel=along(f.point(r*t,t>0?-depth:0),f.point(r*t,t>0?0:-depth))
      wall(work.body.get('whitewash'),white,panel,0,depth,-.037,spring)
      work.body.stone.box(plinth,panel,depth*.5,.568,.039,depth,1.169,.145)
      const count=s>0?4:3
      for(let i=0;i<count;i++){
        const w=depth/count
        raised(work.trim.stone,sandstone,panel,w*(i+.5),3.37,.012,w-.333,3.847,.064,.037)
        raised(work.trim.stone,0xdecdb5,panel,w*(i+.5),3.37,.067,w-.527,3.681,.037,.032)
      }
      course(work.body.stone,pale,panel,0,depth,spring,[[-.446,-.029],[-.441,.086],[-.236,.091],[-.124,.244],[.022,.259],[.081,-.044]])
    }
  }
  work.body.stone.box(white,axis(mid,centre),0,spring+rise+.207,0,2*flight.stop+.4,.391,from-to+.6)
  const spans=[[-side,-far],[-near,near],[far,side]]
  const [a,b]=gatePiers
  const rows=[[to,b-pier],[b+pier,a-pier],[a+pier,from]]
  for(const [l,u] of spans){
    for(const n of gatePiers)vault(work,axis(mid+(l+u)/2,n+pier),(u-l)/2,pier*2)
    for(const [v,t] of rows)crossing(work,l,u,v,t)
  }
  for(const [v,t] of rows)for(const [l,u] of [[-edge,-side],[-far,-near],[near,far],[side,edge]]){
    const n=(v+t)/2
    const f=along(at.point(u,n),at.point(u,n-1))
    vault(work,f,(t-v)/2,u-l)
  }
  overheadGate(rectangle(mid-r,mid+r,entrance,nose),spring+.721)
  overheadGate(rectangle(mid-flight.stop,mid+flight.stop,to,from),spring+.373)
  const daylight=new MeshStandardMaterial({vertexColors:true,emissive:0xfff0d8,emissiveIntensity:.754,side:DoubleSide})
  const lights=glass.mesh(work.body.group,daylight,false)
  if(lights)lights.name='Vestibule transoms'
  work.body.finish(group,'Kongeporten and stairs',point(mid,centre),279)
  work.trim.finish(group,'Carved vaults and stone floor',point(mid,centre),85)
}
