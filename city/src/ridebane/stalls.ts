import type {Group} from 'three'
import {along,Batch} from '../geometry'
import {archFace,bead,sides,shifted,wall,Work} from '../mason'
import {rod,course,raised} from '../moulding'
import type {YardWork} from '../wing'
import {pierced} from '../palace/masonry'
import {closedGate,openGate} from './doors'
import {groin} from './vaults'
import {marblePier,pen} from './stanchions'
import {boxes,clear,floor,gateway,stalls,stallEnd,stallRows} from './roomsPlan'
import {step} from './rankPlan'
import {veined} from './floors'
import {rack} from '../stald79/kit'

const {axis,spacing,line,width,high,rise}=boxes
const {cos,PI}=Math
const plaster=0xe0dccf,smoke=0xb6ab99,green=0x5f675e,cream=0xe6d7bd,iron=0x4c4941
const half=spacing*.5
const head=high+rise+.058
const spine=axis+width
const split=spine+.784
const run=stallEnd

function roof(w:YardWork,slab:Batch){
  const b=w.body.get('whitewash')
  for(let i=-6;i<=6;i++){
    const u=i*spacing
    groin(w,stalls,u,axis,high,rise,half,line)
    for(const s of sides){
      const v=axis+(width+line)*.5*s
      groin(w,stalls,u,v,high,rise,half,(width-line)*.5)
      const p=archFace(stalls,u,high,half,rise),end=axis+width*s
      for(let j=0;j<20;j++){
        const a=j*PI/20,d=a+PI/20
        b.quad(plaster,p(a,0,end),p(d,0,end),
          stalls.pos(u+half*cos(d),head,end),stalls.pos(u+half*cos(a),head,end))
      }
    }
  }
  for(let i=-6;i<=7;i++){
    for(const v of stallRows)marblePier(w,slab,(i-.5)*spacing,v)
  }
  b.box(plaster,stalls,0,head+.103,axis,2*run,.182,width*2)
}

function exits(w:YardWork,s:number){
  const f=along(stalls.point(run*s,axis),stalls.point(run*s,axis+s))
  const {body,trim}=w
  const b=body.get('whitewash')
  wall(b,plaster,f,-width-.264,width+.264,0,5.712)
  // Low double doors towards the curved wings, under the central vault.
  body.wood.box(0x342f28,f,0,1.598,.053,3.669,3.19,.114)
  for(const z of sides){
    const u=z*.864
    body.wood.box(green,f,u,1.634,.129,1.714,3.051,.095)
    for(let i=0;i<8;i++)trim.wood.box(0x798275,f,u+(i-3.5)*.212,1.636,.187,.207,2.973,.038)
    body.stone.box(cream,f,z*1.863,1.634,.112,.276,3.244,.297)
    for(const y of [.428,2.87]){
      trim.iron.box(iron,f,u*1.48,y,.221,.912,.085,.064)
      trim.iron.box(iron,f,z*1.739,y,.202,.095,.266,.104)
    }
  }
  body.stone.box(cream,f,0,3.271,.029,4.114,.213,.594)
  raised(trim.iron,iron,f,0,1.317,.222,.741,.146,.069,.021)
  for(const z of sides)trim.iron.post(0xba8641,f.point(z*.218,.297),1.226,1.413,.046,.046,8)
}

function marbleWall(work:YardWork,slab:Batch){
  const {body,trim}=work
  const b=body.get('whitewash')
  // Windows to the street stand directly over the backs of the far stalls.
  const behind=shifted(stalls,0,axis-width)
  const wallWidth=run*2
  const holes=Array.from({length:11},(_,i)=>i===5?{x:run,y:0,w:gateway*2,h:5.252}:
    {x:run+(i-5)*step,y:1.824,w:2.072,h:2.746})
  pierced(b,shifted(behind,-run,0),wallWidth,plaster,head,holes)
  for(const hole of holes){
    const {w,x,y,h}=hole
    const u=x-run
    const recess=clear+axis-width
    if(!y){
      closedGate(work,behind,-recess+.163)
      for(const s of sides)body.stone.box(smoke,behind,s*(gateway+.08),2.182,-recess*.5,.162,4.565,recess)
      continue
    }
    const p=behind.pos
    b.quad(cream,p(u-w*.5,y,0),p(u-w*.5,y,-recess),p(u+w*.5,y,-recess),p(u+w*.5,y,0))
    b.quad(plaster,p(u-w*.5,y+h,0),p(u-w*.5,y+h,-recess),p(u+w*.5,y+h,-recess),p(u+w*.5,y+h,0))
    for(const s of sides){
      const l=u+w*.5*s
      b.quad(plaster,p(l,y,0),p(l,y+h,0),p(l,y+h,-recess),p(l,y,-recess))
    }
  }
  for(const s of sides){
    const lo=s<0?-run:gateway,hi=s<0?-gateway:run
    wall(b,plaster,stalls,lo,hi,0,head,spine)
    wall(b,plaster,stalls,lo,hi,0,5.962,split)
    const n=axis+s*width
    // Polished slabs at kicking height, bonded in two courses.
    const count=Math.floor(run/1.26)
    for(let i=0;i<count;i++)for(let j=0;j<(s>0?3:2);j++){
      const segment=(run-gateway)/count
      const x=gateway+(i+.5)*segment
      for(const q of sides){
        const colour=((i+j*2+q)%3)?0xb2aaa2:0xbdae9d
        slab.box(colour,stalls,q*x,.486+j*.839,n-s*.032,segment-.012,.835,.087)
      }
    }
    const u=gateway*s
    body.stone.box(cream,stalls,u+s*.129,1.974,(spine+split)/2,.258,4.016,split-spine+.079)
  }
  const arch=archFace(stalls,0,3.377,gateway,1.044)
  for(let i=0;i<16;i++){
    const j=i*PI/16,k=j+PI/16
    for(const v of [spine,split]){
      b.quad(plaster,arch(j,0,v),arch(k,0,v),
        stalls.pos(gateway*cos(k),5.952,v),stalls.pos(gateway*cos(j),5.952,v))
    }
    b.quad(cream,arch(j,0,spine),arch(k,0,spine),arch(k,0,split),arch(j,0,split))
  }
  bead(body.stone,cream,arch,.014,spine-.123,.151,22)
  bead(trim.stone,cream,arch,.123,split-.038,.166,24)
  for(const s of sides)course(body.stone,smoke,stalls,gateway*s-.246,gateway*s+.246,3.434,
    [[-.189,split],[-.12,split+.11],[.012,split+.132],[.061,split-.018]])
}

function antechamber(w:YardWork){
  const {body,trim}=w
  const b=body.get('whitewash')
  const middle=(split+clear)*.5
  const rn=(clear-split)*.5
  const columns=[-1.583,1.583]
  const end=step*5.5
  // Secondary horse rooms flank the transverse way depicted on plate X.
  for(let i=-5;i<=5;i++){
    const x=i*step
    groin(w,stalls,x,middle,3.838,1.893,step*.5,rn)
    if(i===0)continue
    for(const j of columns){
      const n=middle+j
      body.wood.box(0x815b39,stalls,x,.591,n,step-.013,1.047,.118)
      trim.wood.box(0xae8051,stalls,x,1.143,n,step-.013,.112,.179)
      for(const y of [1.207,1.936])body.iron.box(iron,stalls,x,y,n,step-.014,.058,.053)
      for(let k=0;k<34;k++){
        const u=x+((k+.5)/34-.5)*step
        rod(trim.iron,iron,stalls.pos(u,1.21,n),stalls.pos(u,1.94,n),.011,4)
      }
    }
  }
  for(const s of sides){
    const u=s*half
    b.box(plaster,stalls,u,2.641,middle,.284,5.352,2*rn+.032)
    b.box(plaster,stalls,s*end,2.972,middle,.087,6.037,2*rn+.031)
    trim.stone.box(0xad9d87,stalls,u-s*.139,.368,middle,.126,.722,2*rn-.188)
    for(let j=0;j<5;j++){
      const x=s*(.5+j)*step
      body.stone.box(cream,stalls,x,2.178,middle,.473,4.386,.603)
    }
  }
  b.box(plaster,stalls,0,5.863,middle,2*end,.101,2*rn)
  openGate(w,stalls)
}

function stoneFloor({body,trim}:YardWork){
  const l=clear*2
  const b=body.get('graniteSetts')
  const p=stalls.pos
  b.quad(0xdac6a7,p(-run,floor,-clear),p(-run,floor,clear),p(run,floor,clear),p(run,floor,-clear),
    run*1.632,l*.831)
  for(const s of sides){
    const n=axis+s*(line-.532)
    body.stone.box(0x7d7365,stalls,0,floor-.031,n,run*2,.087,.194)
    trim.stone.box(0xb7aa9c,stalls,0,floor-.036,n+s*.187,run*2,.109,.138)
    for(let i=-6;i<7;i++){
      const x=i*spacing
      trim.stone.box(0x65594e,stalls,x,floor+.008,n-.003,.016,.024,.274)
    }
  }
}

export function marbleStables(parent:Group){
  const w={body:new Work('honed'),trim:new Work('honed')}
  const marble=new Batch()
  roof(w,marble)
  marbleWall(w,marble)
  antechamber(w)
  for(const s of sides){
    exits(w,s)
    for(let i=-6;i<=6;i++)if(i)pen(w,marble,i,s)
  }
  stoneFloor(w)
  rack(w.trim,shifted(stalls,-14.921,axis-1.863),floor,0x963c2b)
  const mesh=marble.mesh(w.body.group,veined)
  if(mesh)mesh.name='Norwegian marble'
  const c=stalls.point(0,0)
  w.body.finish(parent,'Marmorstalden',c,136)
  w.trim.finish(parent,'Mangers and stalls',c,85)
}
