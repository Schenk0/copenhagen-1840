import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {archFace,bead,sides,shifted,wall,Work} from '../mason'
import {rod,course,raised} from '../moulding'
import type {YardWork} from '../wing'
import {depth,step} from './rankPlan'
import {floor,clear,school,posts,gateway,ride} from './roomsPlan'
import {openGate,closedGate} from './doors'
import {loge,rail} from './loge'
import {ridingEarth} from './floors'

const {run,half,ledge,high,panel}=ride
const {PI,sin,cos,min}=Math
const plaster=0xe7e2d7,ash=0xa79e8c,grey=0x788178,stone=0xd4c5ac,walnut=0x684433
const {pos}=school

// At eye level the long walls lean away from the riders. Dirt collects
// in the joins and against the narrow oak rail at the foot of the wall.
function boards({body,trim}:YardWork,f:Frame,l:number,r:number){
  const n=.298,h=panel
  const p=f.pos
  const g=body.wood
  const count=Math.ceil((r-l)/1.383)
  for(let i=0;i<count;i++){
    const u=l+i*(r-l)/count,v=u+(r-l)/count
    const a=grey+[0x080807,-0x050505,-0x0b0805,0x030403,-0x010407][i%5]
    g.quad(a,p(u,.041,n),p(u,h,.075),p(v,h,.075),p(v,.041,n))
    rod(trim.wood,0x4a4b41,p(u,.12,n-.007),p(u,h,.071),.012,5)
  }
  g.box(0x5c5143,f,(l+r)*.5,.179,n+.019,r-l,.244,.092)
  g.box(0x69604f,f,(l+r)*.5,h+.024,.081,r-l,.114,.191)
  trim.wood.box(0xaa9a81,f,(l+r)*.5,h+.037,.171,r-l,.044,.036)
}

// The low arched reveals run all the way to the glazing. The balcony
// underneath the high windows looks down on a single unobstructed floor.
function lower(w:YardWork,f:Frame,front:boolean){
  const z=clear-half
  const b=w.body.get('whitewash')
  const h=3.73,r=1.577,top=ledge-.128
  const p=f.pos
  for(let i=-5;i<=5;i++){
    const x=i*step,l=Math.max(x-step/2,-run),d=min(x+step/2,run)
    const door=i===0&&front,hw=i===0?gateway:r
    wall(b,plaster,f,l,x-hw,0,top)
    wall(b,plaster,f,x+hw,d,0,top)
    for(const t of sides){
      const u=x+t*hw
      b.quad(plaster,p(u,0,0),p(u,h,0),p(u,h,-z+.011),p(u,0,-z+.011))
    }
    const arch=archFace(f,x,h,hw,1.316)
    for(let k=0;k<20;k++){
      const lo=k*PI/20,hi=(k+1)*PI/20
      b.quad(plaster,arch(lo,0,0),arch(hi,0,0),
        p(x+hw*cos(hi),top,0),p(x+hw*cos(lo),top,0))
      b.quad(plaster,arch(lo,0,0),arch(lo,0,-z),arch(hi,0,-z),arch(hi,0,0))
    }
    bead(w.trim.stone,0xe0d5bd,arch,.031,-.018,.066,24)
    if(door){
      for(const t of sides){
        w.body.stone.box(ash,f,gateway*t,1.869,-.522,.154,3.737,.981)
        w.body.stone.box(0xbfae97,f,gateway*t,1.781,.017,.19,3.562,.122)
      }
      continue
    }
    w.body.stone.box(stone,f,x,1.637,-z*.5,2*hw,.097,z)
    wall(b,plaster,f,x-hw,x+hw,0,1.661,-.014)
    if(!i)closedGate(w,f,-z+.083)
  }
  for(const s of sides){
    const l=s<0?-run:front?gateway:0
    const r=s<0?front?-gateway:0:run
    boards(w,f,l,r)
    for(let j=1;j<=6;j++){
      const u=(j-.5)*step*s
      if(Math.abs(u)>run)continue
      // The impost is continuous across the broad face of each pier.
      course(w.body.stone,stone,f,u-step*.5+1.566,u+step*.5-1.566,h,[[-.183,-.011],[-.166,.084],[-.037,.101],[.048,.136],[.108,-.023]])
    }
  }
}

function upper(w:YardWork,f:Frame,front:boolean){
  const {body}=w
  const n=front?clear+depth:clear,offset=n-half
  const p=f.pos
  // Return the thick masonry to the window joinery on each side.
  const inside=shifted(f,0,-offset+.894)
  const b=body.get('whitewash')
  const low=front?7.407:7.65,y=low+(front?3.231:3.094)
  for(let i=-5;i<=5;i++){
    const x=i*step
    const l=Math.max(-run,x-step*.5),r=min(run,x+step*.5)
    const a=x-1.157,d=x+1.157
    wall(b,plaster,inside,l,r,ledge-.074,low)
    wall(b,plaster,inside,l,a,low,high)
    wall(b,plaster,inside,d,r,low,high)
    wall(b,plaster,inside,a,d,y,high)
    b.quad(ash,p(a,low,-offset+.894),p(a,low,-offset+.204),p(d,low,-offset+.204),p(d,low,-offset+.894))
    b.quad(plaster,p(a,y,-offset+.894),p(a,y,-offset+.179),p(d,y,-offset+.179),p(d,y,-offset+.894))
    for(const u of [a,d]){
      const v=x+(u-x)*.859
      b.quad(plaster,p(u,low,-offset+.894),p(u,y,-offset+.894),p(v,y,-offset+.211),p(v,low,-offset+.211))
    }
  }
  const edge=1.27
  body.stone.box(plaster,f,0,ledge-.114,(edge-offset)/2,run*2,.224,edge+offset)
  course(body.stone,stone,shifted(f,0,edge),-run,run,ledge,[[-.252,-.031],[-.196,.061],[-.052,.085],[.056,.125],[.072,-.2]])
  // A continuous shadow line and a rubbed oak rail below the balusters
  // separate the gallery floor from the white piers.
  body.wood.box(0x87725d,f,0,ledge-.139,edge+.139,run*2,.05,.077)
  rail(w,shifted(f,0,edge),-run+1.307,run-1.307)
  course(body.stone,plaster,inside,-run,run,11.741,[
    [-.271,-.018],[-.241,.085],[-.14,.11],[-.074,.167],[.044,.381],[.091,-.046]
  ])
}

function ends(w:YardWork,s:number){
  const f=along(school.point(s*run,0),school.point(s*run,s))
  const near=s<0
  const {body}=w
  wall(body.get('whitewash'),plaster,f,-clear-depth,clear+depth,.032,high)
  body.stone.box(0xdacdb8,f,0,ledge-.096,.633,2*half,.242,1.37)
  boards(w,f,-half,half)
  if(near)loge(w,f)
  else rail(w,shifted(f,0,1.316),-half+1.27,half-1.27)
  for(const j of sides){
    const x=5.372*j,r=1.607,h=3.672
    wall(body.stone,0xd3cbbd,f,x-r,x+r,panel,h,.013)
    const a=archFace(f,x,h,r,1.41)
    for(let k=0;k<20;k++)body.stone.tri(0xd3cbbd,a(PI*k/20,0,.013),a(PI*(k+1)/20,0,.013),f.pos(x,h,.013))
    bead(body.stone,0xece1c9,a,-.012,.013,.126,22)
    for(const t of sides)body.stone.box(0xded1bb,f,x+r*t,(h+panel)*.5,.084,.144,h-panel,.163)
  }
  for(const [x,y] of [[-8.521,2.788],[8.521,2.788],[0,2.981]]){
    const a=x===0?4.27:1.101,b=x===0?1.86:1.19
    raised(body.wood,walnut,f,x,y,.012,a+.209,b+.221,.164,.081)
    raised(body.get('crownGlass'),0x8e836f,f,x,y,.194,a,b,.032,.002)
    body.wood.box(0x4a3c30,f,x,y,.176,a,b,.066)
  }
}

// A shallow plaster cove joins the flat suspended ceiling to the
// upper cornice. It runs unbroken across the room at the short ends.
function ceiling({body,trim}:YardWork){
  const b=body.get('whitewash')
  const n=clear+depth
  b.box(plaster,school,0,high+.075,depth*.5,run*2+.908,.152,clear+n+.234)
  for(const s of sides){
    const at=(i:number,x:number)=>{
      const a=i/12*PI*.5
      return pos(x,high-.817*(1-sin(a)),depth*.5+s*(clear+depth*.5-2.37+1.506*cos(a)))
    }
    for(let j=0;j<12;j++)b.quad(plaster,at(j,-run),at(j,run),at(j+1,run),at(j+1,-run))
  }
  for(const x of posts){
    const p=school.point(x,0)
    body.wood.post(walnut,p,floor,2.127,.116,.094,12)
    body.wood.post(0x9b6b39,p,2.127,2.233,.102,.136,12)
    body.wood.post(0x885a2d,p,2.233,2.371,.136,.041,12)
    for(const h of [.172,1.267,1.949])trim.iron.post(0x483d30,p,h,h+.081,.121,.121,12)
    rod(trim.iron,0xddb05e,pos(x,1.311,.092),pos(x,1.311,.179),.034,8)
  }
}

export function ridingSchool(parent:Group){
  const w={body:new Work('honed'),trim:new Work('honed')}
  for(const s of sides){
    const f=along(school.point(0,s*half),school.point(-s,s*half))
    lower(w,f,s>0)
    upper(w,f,s>0)
    ends(w,s)
  }
  ceiling(w)
  openGate(w,school)
  ridingEarth(school,w.body.group)
  const c=school.point(0,0)
  w.body.finish(parent,'The royal riding school',c,170)
  w.trim.finish(parent,'Spectators’ gallery',c,94)
}
