import {lodgeDetail} from './lodge'
import type {Frame} from '../geometry'
import {arch,archFace,legend,shifted,sides} from '../mason'
import {dress} from '../models'
import {raised,rod} from '../moulding'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {eastExcise,eastGuard,eastOut,weigh,weighingBay,westGuard,westOut,type Lodge} from './plan'

const ivory=0xe2cfa4,oak=0x875338,chalk=0xcab493,green=0x505037,soot=0x403028
function shedDoor({body,trim}:YardWork,g:Frame,x:number){
  const spring=2.557
  const p=archFace(g,x,spring,1.298,.512)
  body.wood.box(soot,g,x,1.264,.081,2.61,2.62,.171)
  arch(body.get('red'),0xc78056,p,.03,.212,.013,.157,11)
  for(const s of sides){
    for(let i=0;i<8;i++){
      const u=(i+.5)/8
      const h=spring+.512*Math.sqrt(1-u*u)-.015
      body.wood.box(i%3?oak:0x89593c,g,x+1.285*u*s,h/2,.161,.158,h,.084)
    }
    const u=x+.643*s
    for(const y of [.387,1.26,2.38]){
      body.wood.box(0x71412d,g,u,y,.198,1.213,.121,.092)
      trim.iron.box(0x4d3e2d,g,u+.172*s,y,.259,.897,.054,.03)
      for(let j=0;j<4;j++)rod(trim.iron,soot,g.pos(u+s*(.544-.206*j),y,.267),g.pos(u+s*(.544-.206*j),y,.305),.018)
    }
    trim.wood.box(0x673e2c,g,x+s*1.323,1.264,.205,.117,2.59,.138)
  }
  trim.wood.box(soot,g,x,1.484,.202,.036,2.968,.039)
}

function guard(w:YardWork,b:Lodge){
  const store=b===eastExcise
  const g=shifted(b.f,0,b.d/2)
  const face:Exterior={family:'render',colour:b===eastGuard?0xb49b73:store?0xc3aa82:0xb69c73,
    bays:store?6:5,rows:[[.823,2.613]],door:[2],cap:chalk,sash:ivory,wood:b===eastGuard?green:0x725440}
  // Offset the excise entrance enough to clear both arched cart doors.
  const door=store?-.523:0
  const front=store?{...face,blind:[0,1],centres:[1.65,4.47,b.w/2+door,9.186,11.44,13.783]}:
    {...face,shutter:[0,1,3,4]}
  buildWing(w,b,{front,back:{...face,door:[]},end:{...face,bays:3,door:[]},
    roof:{high:store?3.86:3.492,rise:3.246,tile:store?0x833b27:b===eastGuard?0x773524:0x8e462e,hip:store?.232:.461,
      stacks:[b===eastGuard?.67:.39]}},store?43:b===westGuard?95:111)
  lodgeDetail(w,g,b.w,2.613,door,b===eastGuard?3.246/(b.d/2+.331):0)
  if(store){
    for(const x of [-5.91,-3.086])shedDoor(w,g,x)
    legend(w.trim,g,door,3.141,.118,1.907,.389,['ACCISE'])
  }
  for(const s of sides){
    const x=(b.w/2-.223)*s
    w.body.stone.box(chalk,g,x,1.704,.033,.316,3.407,.163)
    w.body.stone.box(0x93806a,g,x,.302,.091,.389,.609,.228)
  }
  if(b===westGuard){
    // A low bench and musket rack in the shelter of the watch house.
    for(const s of sides){
      const x=3.861*s
      w.body.wood.box(0x684b36,g,x,.513,.623,3.986,.118,.41)
      for(const u of sides)w.body.wood.box(0x62402d,g,x+u*1.772,.24,.591,.16,.52,.352)
    }
  }
}

function outpost(w:YardWork,b:Lodge){
  const f=shifted(b.f,0,b.d/2)
  const face:Exterior={family:'straw',colour:0xbba071,bays:5,rows:[[.945,2.306]],door:[2],
    cap:ivory,sash:chalk,wood:green}
  buildWing(w,b,{front:{...face,shutter:[0,4]},back:{...face,door:[]},end:{...face,bays:2,door:[]},
    roof:{high:3.202,rise:2.814,tile:0x924c38,hip:.476,stacks:[.41]}},172)
  const {body}=w
  const posts=b.w*.39
  body.roof.quad(0x8e4632,f.pos(-posts,2.61,2.196),f.pos(-posts,3.18,-.147),
    f.pos(posts,3.18,-.147),f.pos(posts,2.61,2.196),2*posts/2.09,1.189)
  body.wood.box(oak,f,0,2.547,2.089,posts*2,.128,.203)
  for(const s of sides)for(const x of [1.617,posts-.148]){
    body.stone.box(0x8e7c68,f,x*s,.226,2.039,.318,.476,.32)
    body.wood.box(0x70412a,f,x*s,1.508,2.044,.164,2.106,.181)
    beam(body.wood,oak,f.pos(x*s,1.943,2.043),f.pos(x*s,2.713,1.216),.096,.118)
  }
}

function scales(w:YardWork){
  const b=weigh
  const face:Exterior={family:'render',colour:0xdbc187,wood:green,sash:ivory,cap:chalk,
    bays:5,rows:[[.983,2.53]],blind:[1,3],shutter:[0,4]}
  buildWing(w,weighingBay,{front:face,back:face,end:{...face,bays:3,blind:[],shutter:[],door:[1]},
    entry:{spring:3.046,rise:.713,colour:0x875131},
    roof:{high:4.71,rise:3.17,tile:0x914932,hip:.245,stacks:[.192]}},244)
  for(const s of sides){
    const x=2.674*s
    for(const k of sides)w.body.wood.box(green,b.f,x,2.254,k*4.05,.184,4.567,.166)
  }
  const f=shifted(b.f,0,b.d/2)
  legend(w.trim,f,0,4.23,.154,2.885,.491,['VEIERBOD'])
  for(let i=0;i<21;i++){
    const n=(i-10)*.241
    w.body.wood.box(i%3===0?0x7d6950:0x76604a,f,0,.027,n-4.02,3.243,.053,.234)
    for(const s of sides)w.trim.iron.box(0x594638,f,s*1.43,.054,n-4.02,.04,.021,.04)
  }
  for(const s of sides){
    w.body.iron.box(0x534135,f,s*1.609,.067,-4.022,.066,.059,5.092)
    raised(w.body.stone,0x897865,f,s*1.862,.147,-2.36,.346,.322,.228,.039)
  }
  dress(f)('lantern',2.944,2.21,.163,.411)
}

export function houses(work:YardWork,west:boolean){
  if(west){
    guard(work,westGuard)
    scales(work)
    outpost(work,westOut)
  }else{
    guard(work,eastGuard)
    guard(work,eastExcise)
    outpost(work,eastOut)
  }
}
