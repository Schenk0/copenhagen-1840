import {type Frame,type P,frame,random} from '../geometry'
import {cornice,sash,shifted,sides,wall} from '../mason'
import {type Exterior,type YardWork,front} from '../wing'
import {course,rod} from '../moulding'
import {sphere,turnings} from '../trinity/carving'
import {pitched} from '../pitched'
import {side} from './lots'
import {entry,lintel,throughTower} from './gateHall'
import {portal,stairsNorth,stairsSouth} from './westPlan'
import {mark} from './royalMark'
import {statue} from './crest'

const slate=0x4c4946,sand=0xc0ad8e,rose=0xb08b73,shadow=0x816952,wood=0x66442f
const edge=3.246,eave=7.849
const blocks=[0xb58a70,0xb89578,0xbca087,0xc39c7c,0xa5826e,0xcca087]
const bricks=(north:boolean)=>north?0xf5c78b:0xecba91

function crown(work:YardWork,f:Frame,road:boolean){
  const {body,trim}=work
  const w={body,detail:trim,relief:trim}
  const p=f.pos
  const section:P[]=[
    [7.785,3.246],[8.064,3.116],[8.34,2.964],[8.515,2.761],[8.681,2.218],
    [8.78,2.073],[8.99,1.926],[9.246,1.759],[9.392,1.57],[9.497,1.338],[9.545,.932],[9.57,.42],[9.594,.238]
  ]
  const b=body.stone
  for(let i=1;i<section.length;i++){
    const [y,a]=section[i-1],[t,c]=section[i]
    for(const n of [.191,-.278])b.quad(rose,p(-a,y,n),p(-c,t,n),p(c,t,n),p(a,y,n))
    for(const s of sides){
      b.quad(shadow,p(s*a,y,.242),p(s*c,t,.242),p(s*c,t,-.302),p(s*a,y,-.302))
      rod(b,slate,p(s*a,y,.237),p(s*c,t,.237),.074)
      rod(trim.stone,sand,p(s*a,y-.067,.237),p(s*c,t-.067,.237),.037)
    }
  }
  for(const s of sides){
    const u=s*3.017
    b.box(sand,f,u,8.118,-.012,.612,.713,.616)
    b.box(rose,f,u,8.411,-.013,.718,.113,.681)
    statue(w,f,u,8.458,.065,1.468)
    sphere(trim.stone,shadow,f,s*.736,9.608,-.015,.169)
    turnings(b,shadow,f,s*2.094,-.054,[[8.722,.089],[8.914,.114],[9.414,.021]],6)
  }
  b.box(rose,f,0,9.746,-.025,.676,.367,.634)
  b.box(sand,f,0,9.937,-.025,.739,.095,.747)
  if(road)statue(w,f,0,9.977,.018,1.733)
  else turnings(b,sand,f,0,0,[[9.984,.311],[10.187,.292],[10.22,.204],[11.047,.017]],4)
  trim.iron.box(0x392d26,f,0,8.711,.204,.062,.371,.086)
  sphere(trim.iron,0x3f3930,f,0,8.896,.298,.092)
}

function facade(work:YardWork,f:Frame,road:boolean){
  const {body,trim}=work
  const b=body.stone
  const rng=random(road?1812:1672)
  entry(work,f,edge,road)
  const windows=road?[-1.147,1.147]:[0]
  const width=road?.774:1.381
  const lo=5.644,hi=7.478
  const g=shifted(f,0,.136)
  function courses(l:number,r:number,a:number,z:number){
    wall(b,shadow,g,l,r,a,z)
    const count=Math.ceil((z-a)/.339),step=(z-a)/count
    for(let i=0;i<count;i++){
      for(let x=l;x<r;){
        const m=x+.516+.751*rng(),end=m>r-.14?r:m
        const colour=blocks[Math.floor(6*rng())]
        b.box(colour,f,(x+end)/2,a+step*(i+.5),.132,end-x-.006,step-.008,.056+.042*rng())
        x=end
      }
    }
  }
  courses(-edge,edge,lintel-.013,lo)
  let l=-edge
  for(const x of windows){
    courses(l,x-width/2,lo,hi)
    l=x+width/2
    sash(body,trim,g,{x,width,y:lo,h:hi-lo,id:203+windows.indexOf(x),frame:0x867159,small:true})
    for(const s of sides){
      b.box(sand,f,x+s*(width*.5+.039),(lo+hi)*.5,.165,.096,hi-lo+.091,.148)
      b.box(sand,f,x,(s===1?lo:hi),.157,width+.077,.091,.143)
    }
    b.box(rose,f,x,(lo+hi)*.5,.137,width,.084,.093)
    if(!road)b.box(sand,f,x,(lo+hi)*.5,.134,.09,hi-lo,.102)
  }
  courses(l,edge,lo,hi)
  courses(-edge,edge,hi,7.931)
  for(const h of [5.171,7.734])course(b,sand,f,-edge-.068,edge+.068,h,[
    [-.117,.02],[-.117,.226],[-.067,.226],[-.067,.311],[.038,.311],[.073,.367],[.138,.367],[.138,.002]])
  if(road){
    b.box(sand,f,0,6.039,.201,1.387,.856,.082)
    mark(trim,frame([f.x,f.z],-f.dx,-f.dz),6.048,-.315,.666,true)
  }
  const span=portal.w/2-edge
  for(const s of sides){
    const north=s===(road?1:-1)
    const face=shifted(f,s<0?-portal.w/2:edge,0)
    const masonry=body.get(north?'straw':'red')
    const colour=bricks(north)
    wall(b,0x897563,face,0,span,-.03,.403)
    wall(masonry,colour,face,0,span,.403,1.11)
    const bays=[1.761,4.731,7.718]
    for(const [low,high] of [[1.11,2.927],[5.138,6.854]]){
      const cover=low>4
      let x=0
      for(const [i,u]of bays.entries()){
        const hidden=!road&&(s>0?i===2:i===0)
        if(hidden)continue
        const w=.842
        const blank=cover&&i===1&&road
        wall(masonry,colour,face,x,u-w/2,low,high)
        sash(body,trim,face,{x:u,width:w,y:low,h:high-low,id:i+(north?67:82)+(cover?191:27),frame:wood})
        if(blank){
          wall(body.wood,0x493e34,face,u-w/2,u+w/2,low,high,-.048)
          for(let j=1;j<10;j++)
            trim.wood.box(wood,face,u,low+(high-low)*j/10,-.041,w,j===5?.063:.014,.015)
          for(const d of sides)trim.wood.box(wood,face,u+d*.201,(low+high)*.5,-.041,.024,high-low,.016)
        }
        trim.wood.box(wood,face,u,(low+high)*.5,-.052,w,.063,.071)
        x=u+w/2
      }
      wall(masonry,colour,face,x,span,low,high)
      wall(masonry,colour,face,0,span,high,cover?eave:5.138)
    }
    cornice(body,face,span,eave-.02,0xad9179)
    const u=s<0?.231:span-.252
    rod(trim.iron,slate,face.pos(u,.36,.076),face.pos(u,eave,.076),.063,9)
    for(const h of [1.036,2.65,4.523,7.346])trim.iron.box(shadow,face,u,h,.046,.169,.054,.107)
  }
  crown(work,f,road)
}

export function portbygning(work:YardWork){
  const {body}=work
  for(const i of [0,2]){
    const {w,f}=side(portal.p,i)
    facade(work,shifted(f,w/2,0),i===0)
  }
  for(const i of [1,3]){
    const {w,f}=side(portal.p,i)
    const north=i===1
    front(work,f,w,eave,{bays:2,rows:[[1.11,2.927],[5.138,6.854]],sash:wood,
      family:north?'straw':'red',colour:bricks(north),blind:[north?1:0]},1741+i)
  }
  const stack=pitched(body,portal.p,eave,2.674,slate)
  for(const q of [.172,.379,.633,.804])stack(q,0x935e48,.566)
  for(const p of [stairsNorth,stairsSouth]){
    const north=p===stairsNorth
    const base:Exterior={bays:2,rows:[[.944,2.276],[4.63,5.522]],sash:wood,wood:0x40372c,
      family:north?'straw':'red',colour:bricks(north)}
    for(const i of [1,2,3]){
      const {f,w}=side(p.p,i)
      front(work,f,w,6.466,i===2?{...base,door:[north?1:0]}:{...base,bays:1},1642+11*i)
    }
    pitched(body,p.p,6.466,1.692,slate,.432)
  }
  throughTower(work)
}
