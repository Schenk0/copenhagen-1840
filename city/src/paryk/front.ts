import {along} from '../geometry'
import {archFace,bead,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf} from '../nyhavn/lodging/joinery'
import type {Textiles} from '../nyhavn/lodging/textiles'
import {recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {axis,bays,entry,floor,point,pos,room,shelf,sill,span,steps,width} from './plan'

const {cos,sin,PI}=Math
const walnut=0x613326,rosewood=0x462522,raisedWood=0x804632
const putty=0xe6cf9e,cream=0xf7eccd,gold=0xe5b354,brass=0xb68146
const plinth=0x806e5b,iron=0x423e38
const door={x:entry.x,w:entry.w,y:floor,h:entry.head-floor}
const panes=bays.map(x=>({x,w:span,y:sill,h:entry.head-sill}))
export const openings=[door,...panes]
export const fascia={x:entry.x,h:3.71,n:.221,w:10.15,y:.402}
export const number={x:4.877,h:2.781,n:.26,w:.292,y:.212}

function showWindow(work:YardWork,fabric:Textiles,o:Hole){
  const {body,trim}=work
  const {x,y,h,w}=o
  const glass=body.get('crownGlass'),p=axis.pos
  const n=-.104
  const heights=[y+.046,1.36,2.096,2.671,y+h-.047]
  recess(trim.get('whitewash'),axis,o,cream,room.front)
  for(const s of sides){
    const u=x+s*(w*.5-.041)
    body.wood.box(walnut,axis,u,y+h*.5,n,.085,h,.174)
    for(const v of [u+s*.099,u+s*.138]){
      trim.wood.box(rosewood,axis,v,(y+h+.33)*.5,.042,.054,y+h-.303,.108)
    }
    trim.iron.box(brass,axis,u+s*.124,(y+h+.33)*.5,.105,.018,y+h-.351,.013)
    const outer=s*(x-entry.x)>0
    const a=outer?.854:.436,post=u+s*(a*.5+.188)
    body.wood.box(walnut,axis,post,1.795,.053,a,3.038,.108)
    for(const [v,t] of [[.694,.686],[1.793,1.281],[2.872,.674]]){
      raised(trim.wood,rosewood,axis,post,v,.099,a-.099,t,.038,.019)
      raised(trim.wood,raisedWood,axis,post,v,.137,a-.177,t-.084,.034,.022)
    }
    for(const v of [.55,1.341,3.013]){
      rod(trim.iron,iron,p(u+s*.151,v-.069,.151),p(u+s*.151,v+.069,.151),.021,7)
    }
    const a0=x+s*.037,b0=u-s*.042
    for(let i=1;i<heights.length;i++){
      const lo=heights[i-1],hi=heights[i]
      glass.quad(0xd0d5c7,p(a0,lo,n),p(a0,hi,n),p(b0,hi,n),p(b0,lo,n),2,1)
    }
    body.wood.box(putty,axis,(a0+b0)*.5,y+h*.5,n,.028,h,.054)
    body.wood.box(rosewood,axis,x+s*w*.25,.661,.037,w*.5-.04,.646,.134)
    raised(trim.wood,raisedWood,axis,x+s*w*.25,.661,.105,w*.5-.145,.494,.036,.027)
    trim.iron.box(brass,axis,x+s*w*.25,.683,.142,.131,.045,.009)
  }
  for(const v of heights){
    body.wood.box(v===heights[0]?rosewood:putty,axis,x,v,n,w,v===heights[3]?.069:.032,.059)
  }
  body.wood.box(walnut,axis,x,y+h*.5,n,w*.036,h,.115)
  trim.wood.box(raisedWood,axis,x,y+h*.5,n+.06,.034,h,.025)
  course(body.wood,rosewood,axis,x-w*.5-.137,x+w*.5+.137,y,[
    [-.093,-.012],[-.093,.138],[-.056,.176],[-.039,.176],[-.04,.214],[.009,.214],[.024,-.051]
  ])
  body.wood.box(walnut,axis,x,shelf-.034,-.535,w+.091,.068,.962)
  trim.iron.box(brass,axis,x,shelf-.016,-.05,w+.077,.021,.022)
  // Soft valance above the sightline. Each drop has a weighted lower hem.
  const hang=(u:number,v:number)=>{
    const wave=sin(31*PI*u+v*.49)
    return pos(x+w*(u-.5),y+h-.036-v*(.191+.073*sin(2*PI*u)**2)-.009*wave,
      .26+.041*wave+.024*v)
  }
  fabric.patch(0x9c5948,66,4,[w,.253],hang,0,.126)
  fabric.patch(0xe4b67b,66,1,[w,.017],(u,v)=>hang(u,.93+.07*v),0,.117)
  for(const s of sides){
    fabric.patch(0xe1b892,13,13,[.324,1.949],(a,v)=>{
      const wave=sin(6*a*PI+.49*v)
      const fullness=(1-v)**3*.347+.058+.032*cos(6*v)
      return pos(x+s*(w*.5-fullness*a-.013*wave),y+h-.053-(h-.228)*v+.037*a*v,
        .289+.032*wave+.082*sin(v*PI))
    },0,.35)
  }
}

function threshold(work:YardWork){
  const {x,w,rail,head}=entry
  const {body,trim}=work
  recess(trim.get('whitewash'),axis,door,cream,room.front)
  frame(work,axis,x,floor,w,door.h,rosewood)
  frame(work,along(point(x,room.front),point(x-1,room.front)),0,floor,w,door.h,putty)
  const p=axis.pos
  for(const s of sides){
    const u=x+s*(w*.5-.046)
    body.wood.box(walnut,axis,u,(head+floor)*.5,-.206,.096,door.h,.419)
    const open=along(point(u,.389),point(u+s*.046,1.274))
    leaf(work,open,w*.5-.035,floor+.015,rail-floor-.067,walnut)
    for(const v of [floor+.162,head-.127]){
      body.stone.box(0xd4bb92,axis,u+s*.25,v,.081,.303,.282,.265)
    }
    rod(body.wood,rosewood,p(u+s*.251,floor+.218,.141),p(u+s*.251,head-.127,.141),.105,9)
    for(const v of [floor+.293,head-.318]){
      trim.iron.post(brass,axis.point(u+s*.251,.141),v,v+.047,.121,.121,11)
    }
    for(const k of [.298,.761,1.381]){
      const ray=archFace(axis,x,rail,w*.463,head-rail-.033)
      const angle=s>0?k:PI-k
      rod(trim.wood,putty,p(x,rail,-.121),ray(angle,0,-.121),.013)
    }
  }
  const arc=archFace(axis,x,rail,w*.463,head-rail-.033)
  bead(trim.wood,putty,arc,0,-.14,.026)
  bead(trim.iron,gold,arc,-.234,-.113,.022,14)
  body.get('crownGlass').quad(0xcfd4be,p(x-w*.5,rail,-.144),p(x-w*.5,head,-.144),
    p(x+w*.5,head,-.144),p(x+w*.5,rail,-.144),4,1)
  for(const y of [rail,head-.03])body.wood.box(walnut,axis,x,y,-.132,w,.093,.233)
  body.stone.box(0xc6b297,axis,x,floor*.5-.01,-.154,w,floor+.009,.592)
  const tread=steps.run/steps.count
  for(let i=0;i<steps.count;i++){
    const edge=steps.start+(i+1)*tread
    const high=floor*(1-i/steps.count)
    const half=steps.half+i*.069
    body.stone.box(plinth,axis,x,high*.5-.024,edge-tread*.5-.009,half*2,high+.032,tread+.021)
    course(trim.stone,0xb7a58d,axis,x-half,x+half,high,[
      [-.076,edge-.029],[-.054,edge+.015],[-.013,edge+.022],[.001,edge+.008],[.001,edge-tread-.004]
    ])
  }
}

function scissors({body,trim}:YardWork){
  const x=.771,h=3.148
  const p=(n:number,y:number,u=0)=>axis.pos(x+u,h+y,n)
  body.iron.box(iron,axis,x,3.687,.064,.148,.728,.119)
  rod(body.iron,iron,p(.046,.829),p(1.426,.829),.032,8)
  rod(trim.iron,iron,p(.125,.369),p(.641,.823),.018)
  for(const [n,y,s] of [[.391,.722,-1],[1.264,.727,1]]){
    const curl=(i:number)=>{
      const t=i*.503,r=.037+.008*i
      return p(n+s*r*cos(t),y+r*sin(t))
    }
    for(let i=0;i<17;i++)rod(trim.iron,iron,curl(i),curl(i+1),.012,5)
  }
  // Two overlapping forged blades, each ground to a bright leading edge.
  const pivot=.886
  for(const s of sides){
    const handle=pivot+s*.166
    const ring=(i:number)=>p(handle+.101*cos(i*PI/10),.398+.12*sin(i*PI/10),s*.022)
    rod(trim.iron,iron,p(handle,.52),p(handle,.825),.011)
    for(let i=0;i<20;i++)rod(body.iron,gold,ring(i),ring(i+1),.027,6)
    const at=(t:number,d:number,u:number)=>p(pivot-s*(.199*t+d),-.608*t,s*.022+u)
    rod(body.iron,gold,p(handle-s*.018,.292,s*.022),at(-.08,0,0),.035,8)
    for(const j of sides){
      const bl=at(-.066,-.057,0),tip=at(1,0,0)
      const a=at(-.068,.046,j*.019),b=at(.769,.031,j*.01)
      body.iron.quad(gold,bl,a,b,tip)
      trim.iron.quad(0xffde90,bl,at(-.068,-.031,j*.01),at(.83,-.008,j*.006),tip)
    }
    body.iron.quad(brass,at(-.068,.046,.019),at(-.068,.046,-.019),at(.769,.031,-.01),at(.769,.031,.01))
  }
  rod(trim.iron,brass,p(pivot,0,-.067),p(pivot,0,.067),.048,10)
}

export function front(work:YardWork,fabric:Textiles){
  const {body,trim}=work
  for(const [l,r] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,width]]){
    body.stone.box(plinth,axis,(l+r)*.5,.11,.031,r-l,.383,.172)
    course(trim.stone,0xab9170,axis,l,r,.279,[[-.092,.075],[-.062,.137],[-.011,.141],[.041,.079],[.041,-.022]])
  }
  for(const opening of panes)showWindow(work,fabric,opening)
  threshold(work)
  const {x,y,h,n,w}=fascia
  body.wood.box(rosewood,axis,x,h,n*.5,w+.128,y+.094,n)
  for(const s of sides){
    trim.iron.box(brass,axis,x,h+s*(y*.5+.016),n,w+.131,.023,.024)
  }
  course(body.wood,walnut,axis,x-w*.5-.145,x+w*.5+.145,h,[
    [.196,.153],[.235,.242],[.253,.281],[.299,.301],[.299,-.031]
  ])
  raised(trim.iron,brass,axis,number.x,number.h,.163,number.w+.04,number.y+.04,.091,.024)
  scissors(work)
}
