import * as T from 'three'
import {along,dist,type Frame} from './geometry'
import { arch, archFace, cornice, legend, plankDoor, shutters, sides, wall, Work } from './mason'
import { course, raised,rod } from './moulding'
import { type Exterior, type YardWork, buildWing } from './wing'
import {compound} from './quayPlan'
import {boundary,obstacle} from './precinct'
import {bargeOffice,inspectionYard} from './pram'
import {dress} from './models'
import {ring} from './timbers'
import {resident} from './crowd'
import {weighFront} from './weighFront'

const render=0xdfd5bd
const chalk=0xe7d9bb
const rock=0xa79c89
const orange=0x9c5035
const iron=0x43372e
const tar=0x503931
const wood=0x665442
const rope=0x856641
const roof=0x724233

// The chutes above the loading doors end in timber beams with a
// sheave between their cheeks. A doubled fall holds an iron hook.
function tackle({body,trim}:YardWork,f:Frame,x:number,h:number,bottom:number){
  const p=(u:number,y:number,n:number)=>f.pos(x+u,y,n)
  body.wood.box(wood,f,x,h,.978,.264,.216,2.77)
  body.wood.box(tar,f,x,h-.019,.091,.533,.416,.261)
  for(const s of sides){
    body.iron.box(iron,f,x+s*.101,h-.129,2.038,.052,.553,.286)
    rod(body.iron,iron,p(0,h-.172,.219),p(0,h-.566,.043),.047)
    rod(trim.iron,iron,p(.103*s,h-.204,2.071),p(.145*s,h-.204,2.071),.038)
  }
  rod(trim.wood,tar,p(-.083,h-.21,2.075),p(.083,h-.21,2.075),.136,12)
  const point=(y:number,n:number)=>p(0,y,n)
  for(const n of [1.961,2.188])rod(body.wood,rope,point(h-.218,n),point(bottom+.366,2.076+(n-2.075)*.7),.018,5)
  rod(body.wood,rope,point(h-.266,1.975),point(h-.792,.116),.021,5)
  rod(body.wood,wood,point(bottom+.137,2.069),point(bottom+.45,2.069),.091)
  ring(trim.iron,iron,f,x,bottom+.135,2.071,.041,.016)
  const hook=(i:number)=>p(.073*Math.cos(i*.318),bottom+.021+.109*Math.sin(i*.318),2.073)
  for(let i=5;i<19;i++)rod(trim.iron,iron,hook(i),hook(i+1),.017)
  for(const n of [.186,1.36,2.263])body.iron.box(iron,f,x,h,n,.289,.227,.072)
}

function shutter(work:YardWork,f:Frame,u:number,y:number,w:number,h:number,isDoor=false){
  const {body,trim}=work
  const p=(x:number,v:number,n:number)=>f.pos(x+u,y+v,n)
  const base=h-.185
  const arc=archFace(f,u,y+base,w*.5,.191)
  const colour=isDoor?0x4d3929:0x4a3e34
  body.wood.box(0x302722,f,u,y+base*.5,.015,w,base,.043)
  for(let i=0;i<12;i++){
    body.wood.tri(colour,p(0,base,.075),arc(i*Math.PI/12,0,.074),arc((i+1)*Math.PI/12,0,.074))
  }
  arch(trim.stone,0xd1bea4,arc,0,.113,.002,.081,7,1)
  body.stone.box(rock,f,u,y-.083,.023,w+.202,.162,.29)
  const count=isDoor?12:6
  for(let i=0;i<count;i++){
    const x=(i+.5-count/2)/count
    const top=base+.184*Math.sqrt(1-4*x*x)
    trim.wood.box(colour,f,u+x*w,y+top*.5,.064,w/count-.004,top,.061)
  }
  for(const s of sides){
    body.wood.box(0x806c52,f,u+s*(w*.5+.031),y+base*.5,.067,.067,base+.029,.116)
    for(const dy of [.135,.813]){
      const v=y+dy*base
      trim.iron.box(iron,f,u+s*w*.339,v,.111,w*.393,.052,.031)
      trim.iron.box(iron,f,u+s*(w*.5+.034),v,.122,.046,.16,.053)
      for(let j=0;j<3;j++){
        const x=s*w*(.191+.127*j)
        rod(trim.iron,0x86745f,p(x,dy*base,.116),p(x,dy*base,.141),.012,5)
      }
    }
  }
  if(isDoor){
    body.wood.box(0x382923,f,u,y+h*.494,.113,.039,h*.977,.024)
    trim.iron.box(iron,f,u-.157,y+.896,.124,.27,.12,.046)
    ring(trim.iron,iron,f,u-.147,y+.79,.176,.088,.013)
  }
}

function anchors(fine:Work,f:Frame,y:number,list:number[]){
  for(const u of list){
    const l=f.pos(u,y,.105)
    for(const [x,h] of [[0,.32],[0,-.394],[.157,.041],[-.157,.041]]){
      const p=f.pos(u+x,y+h,.11)
      rod(fine.iron,iron,l,p,.021)
      rod(fine.iron,iron,p,f.pos(u+x,y+h,.16),.024)
    }
    raised(fine.iron,iron,f,u,y,.015,.089,.147,.129,.015)
  }
}

function loadingGable(work:YardWork,f:Frame,u:number,y:number){
  const {body}=work
  const b=body.get('render')
  const h=y+2.617
  const a=f.pos(u-1.583,h,.154),l=f.pos(u+1.583,h,.154),e=f.pos(u,h+2.1,.154)
  wall(b,render,f,u-1.58,u+1.58,y-.259,h,.154)
  b.tri(render,a,e,l)
  for(const s of sides){
    const x=u+1.563*s
    b.quad(render,f.pos(x,y-.092,.148),f.pos(x,h,.148),f.pos(x,h,-2.36),f.pos(x,y-.093,-2.36))
    body.roof.quad(roof,f.pos(u,h+2.185,.259),f.pos(u,h+2.185,-4.13),f.pos(x+s*.124,h-.091,-4.13),
      f.pos(x+s*.124,h-.091,.259),2.08,1.36)
    rod(body.stone,chalk,f.pos(x+s*.163,h-.033,.234),f.pos(u,h+2.241,.234),.126,6)
    body.stone.box(chalk,f,x,h-.107,.213,.44,.243,.254)
  }
  const front=along(f.point(0,.162),f.point(u,.162))
  shutter(work,front,u,y+.111,1.525,2.209,true)
  tackle(work,front,u,h+1.046,1.91)
}

function weighHouse(work:YardWork){
  const {body,trim}=work
  const {weigh:p}=compound
  const b=body.get('render')
  const high=10.488,rise=7.993
  const length=dist(p[0],p[1]),width=dist(p[1],p[2])
  const ridge=along(p[0],p[1])
  for(let i=0;i<4;i++){
    const l=p[i],r=p[(i+1)%4]
    const w=dist(l,r),f=along(l,r)
    wall(body.stone,0xb4a080,f,0,w,-.091,.52)
    wall(b,render,f,0,w,.52,high)
    course(body.stone,rock,f,0,w,.519,[[-.081,0],[-.085,.106],[.044,.106],[.083,-.015]])
    const mid=w*.5
    if(i%2){
      b.tri(render,f.pos(0,high,0),f.pos(mid,high+rise+.12,0),f.pos(w,high,0))
      for(const s of sides){
        body.wood.box(tar,f,mid+s*.904,1.367,.051,.157,2.853,.262)
        body.wood.box(wood,f,mid+s*4.344,1.421,.028,1.354,1.547,.062)
        const x=mid+s*4.344
        shutter(work,f,x,.922,1.131,1.307)
        shutters(trim,f,x,.911,1.12,1.331,0x56493a)
        for(const y of [4.1,7.739])shutter(work,f,mid+s*4.176,y,.916,1.609)
        shutter(work,f,mid+s*2.444,10.923,.714,1.443)
        const edge=(t:number,d:number,n:number)=>f.pos(mid+s*(1-t)*(mid+.214),high+rise*t+d,n)
        const z=24
        for(let q=0;q<z;q++){
          const a=q/z,d=(q+1)/z
          body.stone.quad(chalk,edge(a,-.127,.146),edge(a,.459,.146),edge(d,.459,.146),edge(d,-.127,.146))
          body.wood.quad(orange,edge(a,.466,.191),edge(d,.466,.191),edge(d,.466,-.352),edge(a,.466,-.352))
          body.stone.quad(rock,edge(a,-.157,-.063),edge(a,.462,-.063),edge(d,.462,-.063),edge(d,-.157,-.063))
          rod(trim.wood,0x825131,edge(a,.46,.217),edge(a,.46,-.366),.044)
        }
        rod(body.stone,rock,edge(0,.28,.138),edge(1,.32,.138),.084,6)
      }
      body.stone.box(chalk,f,mid,high+rise+.311,.011,.448,.464,.452)
      body.roof.box(0x9d573c,f,mid,high+rise+.598,.028,.491,.174,.548)
      shutter(work,f,mid,.071,1.921,2.967,true)
      if(i===1)legend(body,f,mid,3.345,.183,2.862,.378,['VEIERHUUS'])
      for(const y of [3.648,7.138,10.787,13.924])shutter(work,f,mid,y,1.531,2.279,true)
      anchors(trim,f,6.461,[.712,2.879,4.573,8.527,10.36,12.34])
      tackle(work,f,mid,13.654,2.158)
      continue
    }
    const bays=[2.064,4.63,7.817,11.024,13.653,16.181]
    for(const [j,x] of bays.entries()){
      const hatch=j===3
      for(const y of [4.182,7.656]){
        const v=hatch?y-.561:y
        shutter(work,f,x,v,hatch?1.557:.914,hatch?2.176:1.482,hatch)
      }
      if(hatch||j===1){
        shutter(work,f,x,.092,2.287,3.049,true)
        for(const s of sides){
          body.stone.box(rock,f,x+1.276*s,1.568,.133,.237,3.137,.343)
          body.stone.post(0x7d7160,f.point(x+1.262*s,.43),-.05,.727,.181,.077)
        }
      } else {
        shutter(work,f,x,1.225,1.148,1.425)
      }
    }
    anchors(trim,f,3.436,[.742,3.31,6.579,9.599,12.389,14.856,17.114])
    anchors(trim,f,6.737,[.742,3.31,6.579,9.599,12.389,14.856,17.114])
    cornice(body,f,w,high-.026,chalk)
    loadingGable(work,f,bays[3],high)
  }
  for(const s of sides){
    const point=(x:number,y:number)=>ridge.pos(x,high+y*rise,(1-y)*(.312*s+width*.5*s)-width*.5)
    body.roof.quad(roof,point(.024,0),point(.024,1),point(length-.024,1),point(length-.024,0),length/2.09,5.044)
  }
  rod(body.wood,0x91452d,ridge.pos(-.07,high+rise,-width*.5),ridge.pos(length+.07,high+rise,-width*.5),.126,10)
  const cargo=dress(ridge)
  const far=along(p[1],p[2])
  for(const [j,x] of [2.361,2.992,3.724,6.596,8.143,15.614,16.498].entries()){
    const n=j===1?1.286:.636
    if(j%3===0) {
      cargo('case',x,0,n,.095)
      cargo('bundle',x-.09,.35,n,.146,.812)
    }else cargo('cask',x,0,n,x*3,j%2?.837:1.004)
    obstacle(ridge,x,n,.649,.619)
  }
  dress(far)('ladder',1.18,.0,.563,-.05,1.914)
  for(let j=0;j<3;j++){
    dress(far)('sack',2.776+j*.393,0,.386+j%2*.295,j*.824,.978)
  }
  dress(far)('oil',8.364,3.046,.058)
  resident(far.point(5.022,1.58),Math.atan2(far.dx,far.dz),3,'talk')
  resident(far.point(6.146,1.143),Math.atan2(-far.dx,-far.dz),4,'watch')
}

function engineHouse(w:YardWork){
  const {body}=w
  const face:Exterior={family:'straw',colour:0xbdae93,bays:4,rows:[[1.24,2.692]],
    shutter:[1,3],wood:0x644530}
  const outbuilding={tile:0x8e4730,high:3.376,rise:2.537,hip:.267}
  buildWing(w,{p:compound.west},{front:{...face,bays:2,door:[0]},back:{...face,bays:2},end:{...face,door:[2]},roof:outbuilding},1352)
  buildWing(w,{p:compound.engine},{front:{...face,closed:true},end:{...face,closed:true},back:{...face,closed:true},
    roof:{tile:0x9b4833,high:3.713,rise:2.206,hip:.39}},1353)
  const f=along(compound.engine[2],compound.engine[3])
  for(const x of [1.856,4.811,7.715]){
    plankDoor(body,f,x,2.491,.097,2.963,0x743c30)
    body.stone.box(rock,f,x,3.126,.13,2.756,.178,.371)
  }
  dress(f)('oil',3.298,3.093,.131)
  boundary(body,compound.wallW,2.194)
  buildWing(w,{p:compound.shed},{front:{...face,bays:1,door:[0]},roof:{...outbuilding,high:2.916,rise:1.315}},1428)
}

export function weighYard(){
  const g=new T.Group()
  const w={body:new Work(),trim:new Work()}
  bargeOffice(w)
  weighFront(w)
  inspectionYard(w)
  weighHouse(w)
  engineHouse(w)
  w.body.finish(g,'Vejerhus',[-48,18])
  w.trim.finish(g,'Vragerbro',[-48,18],81)
  return g
}
