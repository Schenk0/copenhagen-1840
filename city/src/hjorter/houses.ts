import {along,dist,type Frame,type P} from '../geometry'
import {hip} from '../hip'
import {cornice,sash,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {glass,opened} from '../windows'
import type {YardWork} from '../wing'
import {garverGate,opening,poetGate,portner,streetDoor,yardGate} from './gates'
import {corner,cut,front,gate,inn,length,outline,poet,rear,rearWidth,side,span,width} from './plan'
import {study} from './study'

const biscuit=0xe1c79b,grey=0xcfc8b3,lime=0xd9cdae,white=0xefe1c4,cream=0xe6dabe
const stone=0xb9a98c,iron=0x413b30,lead=0x70695e
const eaves=11.773,poetHeight=12.258

function cellar({body,trim}:YardWork,f:Frame,o:Hole,i:number){
  const {x,y,w,h}=o,p=f.pos,l=x-w*.5,r=x+w*.5
  recess(body.stone,f,o,0x897965,.157)
  glass(body.panes,0x574936,i,p(l,y,-.149),p(l,y+h,-.149),p(r,y+h,-.149),p(r,y,-.149),9)
  trim.stone.box(stone,f,x,y-.038,.013,w+.117,.076,.248)
  for(const s of sides)trim.wood.box(iron,f,x+s*(w/2-.022),y+h/2,-.099,.044,h,.078)
  if(f===cut){
    for(const s of sides)for(let k=-1;k<=2;k++){
      const a=k*.25
      const u=(t:number)=>p(x+w*s*(a+t*.5-.25),y+h*t,-.044)
      rod(trim.iron,iron,u(Math.max(0,-.5-2*a)),u(Math.min(1,1.5-2*a)),.017,5)
    }
    trim.stone.box(cream,f,x,y+h+.083,.014,w+.249,.167,.265)
  }else{
    for(let i=1;i<7;i++)trim.iron.box(iron,f,l+i*w/7,y+h*.5,-.039,.019,h,.025)
  }
  trim.iron.box(iron,f,x,y+h*.53,-.043,w,.022,.031)
}

function light({body,trim}:YardWork,f:Frame,o:Hole,id:number,floor:number,frame:number,plain=false){
  const {x,y,w,h}=o,top=y+h,l=x-w/2,r=x+w/2,p=f.pos
  if(!plain&&(!floor||f===cut)){
    const arch=f===cut&&floor===1
    sash(body,trim,f,{x,y,width:w,h,id,frame,arch,trim:arch?cream:undefined})
    return
  }
  recess(body.stone,f,o,0xb7a787,.168)
  const ajar=floor===1&&(f===inn||f===side)?opened(id,Math.floor(x),floor):0
  glass(body.panes,frame,id,p(l,y,-.159),p(l,top,-.159),p(r,top,-.159),p(r,y,-.159),-1,floor!==2,ajar)
  if(ajar){
    const hinge=x-ajar*(w*.5-.036),base=y+.048,high=h*.624,len=w*.5-.076
    const leaf=along(f.point(hinge,-.126),f.point(hinge+ajar*.127,.39))
    const pt=leaf.pos
    body.get('crownGlass').quad(0xc5cfc4,pt(0,base,0),pt(0,base+high,0),pt(len,base+high,0),pt(len,base,0),1,3)
    for(const u of [.019,len-.019])trim.wood.box(frame,leaf,u,base+high*.5,0,.039,high,.049)
    for(let i=0;i<4;i++)trim.wood.box(frame,leaf,len*.5,base+high*i/3,0,len,i%3?.021:.049,.043)
  }
  body.stone.box(stone,f,x,y-.048,-.039,w+.129,.102,.304)
  if(plain)return
  trim.wood.box(frame,f,x,y+h*.5,-.128,.054,h,.071)
  trim.wood.box(frame,f,x,y+h*.66,-.13,w,.067,.066)
  for(const s of sides)trim.wood.box(frame,f,x+s*(w*.5-.031),y+h/2,-.131,.064,h,.052)
}

// Short, gently cambered sheet-metal hoods above the tiled pitch.
function dormer({body}:YardWork,f:Frame,x:number,high:number,id:number){
  const {pos:p}=f,y=high+.284,h=1.336,top=y+h,wood=body.wood
  const n=-.103,tone=0xb6ab92
  wood.box(tone,f,x,y+h/2,n-.081,1.306,h,.159)
  glass(body.panes,0xe5d9c4,id,p(x-.51,y+.074,n),p(x-.51,top-.073,n),
    p(x+.51,top-.073,n),p(x+.51,y+.074,n),-1,false)
  wood.box(0xd0bfa5,f,x,y-.016,n,1.43,.101,.21)
  wood.box(cream,f,x,y+.612,n+.016,.052,1.188,.044)
  for(const s of sides){
    const u=x+s*.634
    wood.quad(lead,p(u,y,n),p(u,top,n),p(u,top+.192,-3.419),p(u,y,-3.419))
    wood.box(cream,f,x+s*.543,y+h*.5,n,.078,h,.094)
  }
  const cap=body.get('sheet')
  for(let i=0;i<6;i++){
    const at=(j:number,d:number,r:number)=>p(x+(j-3)*.249,top+.034+.093*(1-((j-3)/3)**2)+r+d*.065,n+.164-d)
    cap.quad(0x837f70,at(i,0,0),at(i,3.441,0),at(i+1,3.441,0),at(i+1,0,0),.193,1.752)
    wood.quad(cream,at(i,0,.019),at(i,0,-.119),at(i+1,0,-.119),at(i+1,0,.019))
  }
}

function spout({trim}:YardWork,f:Frame,x:number,h:number){
  const p=(y:number,n=.142)=>f.pos(x,y,n)
  rod(trim.iron,lead,p(.236),p(h-.673),.051,8)
  rod(trim.iron,lead,p(h-.673),p(h-.195,.469),.054,8)
  rod(trim.iron,lead,p(h-.195,.469),p(h-.056,.469),.069,8)
  rod(trim.iron,lead,p(.236),p(.142,.347),.062,8)
  for(let y=.427;y<h-.624;y+=2.193){
    trim.iron.box(iron,f,x,y,.059,.175,.038,.157)
    rod(trim.iron,0x534a3b,p(y-.027),p(y+.027),.065,8)
  }
}

function string(work:YardWork,f:Frame,w:number,y:number){
  course(work.body.stone,cream,f,-.027,w+.027,y,[
    [-.09,-.036],[-.086,.092],[-.035,.112],[-.031,.153],[.027,.158],[.056,.129],[.079,.081],[.102,-.019]
  ])
}

// Carry the granite kerbs and their narrow watercourse across the two
// outside joints of the chamfer, where the three straight runs diverge.
function cornerDrain({trim}:YardWork,a:Frame,w:number,b:Frame){
  const left=(n:number,y:number)=>a.pos(w,y,n)
  const right=(n:number,y:number)=>b.pos(0,y,n)
  trim.get('water').quad(0xffffff,left(1.23,.009),right(1.23,.009),right(1.55,.009),left(1.55,.009))
  for(const n of [1.209,1.575])beam(trim.stone,0x897d6d,left(n,.019),right(n,.019),.131,.081)
}

// The recessed inscription panels and the short run of turned balusters
// occur on both street fronts. The cut corner has its own arched hood.
function apron({body,trim}:YardWork,f:Frame,w:number,bays:number,count:number){
  const a=w*count/bays*.478,l=w/2-a,r=w/2+a
  const x=w/2,y=8.494
  wall(body.stone,0xb6a483,f,l,r,y-.219,y+.22,.006)
  wall(trim.stone,0xd7bf99,f,l+.05,r-.05,y-.175,y+.132,.022)
  trim.stone.box(0xb99f79,f,x,y+.202,.016,r-l,.057,.118)
  for(let i=0;i<count;i++){
    const u=x+(i-(count-1)/2)*w/bays,b=.48
    wall(body.stone,0x94826a,f,u-b,u+b,4.889,5.356,.017)
    for(let j=-2;j<=2;j++){
      const q=u+j*.186
      const sections=[[4.89,.062],[4.961,.074],[5.104,.031],[5.231,.04],[5.321,.062]]
      for(let i=1;i<sections.length;i++){
        const [h,a]=sections[i-1],[k,d]=sections[i]
        for(const s of sides)trim.stone.quad(cream,f.pos(q+s*a,h,.036),f.pos(q,h,.112),
          f.pos(q,k,.112),f.pos(q+s*d,k,.036))
      }
    }
  }
}

function innFace(work:YardWork,f:Frame,w:number,bays:number,id:number){
  const {body,trim}=work,holes:Hole[]=[],rearWall=f===rear,cornerBay=f===cut
  const tone=rearWall?lime:biscuit
  const door=f===inn?gate:rearWall?yardGate:undefined
  if(door)holes.push(opening(door))
  if(f===inn)holes.push(streetDoor)
  const rows=[[1.747,2.249],[5.451,2.378],[9.246,1.669]]
  for(let i=0;i<bays;i++){
    const x=(i+.5)*w/bays
    const base=!(door&&Math.abs(door.x-x)<door.half+.53)&&!(f===inn&&i===4)
    if(base&&!rearWall){
      const o={x,y:.219,w:cornerBay?1.629:.947,h:cornerBay?.972:.65}
      holes.push(o)
      cellar(work,f,o,id+i)
    }
    for(const [level,[y,h]] of rows.entries()){
      if(!level&&!base)continue
      const o={x,y,h,w:cornerBay?1.487:Math.min(1.121,w/bays*.652)}
      holes.push(o)
      light(work,f,o,id+17*(level+1)+i,level,rearWall?0x927c5d:0xc2b395,rearWall)
    }
  }
  pierced(body.get('render'),f,w,tone,eaves,holes)
  cornice(body,f,w,eaves-.037,cream,!rearWall)
  if(!rearWall){
    string(work,f,w,4.799)
    string(work,f,w,5.347)
    if(!cornerBay)apron(work,f,w,bays,f===inn?5:3)
    else body.stone.box(white,f,w/2,1.559,.093,1.988,.163,.29)
    trim.drain(f,w,-1,id)
  }
  if(f===inn||f===side)spout(work,f,w-.199,eaves)
  if(rearWall)spout(work,f,.209,eaves)
}

function surround({body,trim}:YardWork,o:Hole,level:number){
  const {x,y,w,h}=o
  for(const s of sides){
    const u=x+s*(w/2+.065)
    body.stone.box(cream,front,u,y+h*.5,.035,.134,h+.114,.106)
    trim.stone.box(white,front,u+s*.053,y+h*.5,.092,.032,h+.143,.038)
    if(level===1){
      const q=x+s*(w*.5-.053)
      trim.stone.box(stone,front,q,y-.339,.038,.17,.477,.13)
      const curve=(a:number,b:number)=>front.pos(q+a,y-.172-b*.426,.174+.111*Math.cos(2.677*b))
      for(let i=0;i<6;i++){
        const a=i/6,b=(i+1)/6
        trim.stone.quad(cream,curve(-.084,a),curve(.084,a),curve(.084,b),curve(-.084,b))
        for(const r of [-.084,.084])trim.stone.quad(cream,curve(r,a),curve(r,b),
          front.pos(q+r,y-.172-b*.426,.019),front.pos(q+r,y-.172-a*.426,.019))
      }
    }
  }
  body.stone.box(cream,front,x,y+h+.064,.052,w+.306,.133,.137)
  body.stone.box(white,front,x,y-.091,.089,w+.443,.139,.238)
  trim.stone.box(stone,front,x,y-.157,.127,w+.354,.042,.137)
}

// Run a square key over each outer group, and a chain of lozenges
// over the four middle bays. Both are modelled on a recessed ground.
function frieze({body,trim}:YardWork,x:number,w:number,centre=false){
  const f=front,p=f.pos,h=8.905
  const count=centre?14:11
  const path:P[]=centre?[[0,0],[.5,.5],[1,0],[.5,-.5],[0,0]]:
    [[0,-.5],[.231,-.5],[.231,.187],[.537,.187],[.537,-.125],[.759,-.125],[.759,.5],[0,.5],[0,-.5]]
  body.stone.box(0x9b8e73,f,x,h,.024,w,.527,.082)
  for(const s of sides)trim.stone.box(white,f,x,h+.244*s,.076,w+.114,.077,.124)
  for(let i=0;i<count;i++){
    const a=x-w/2+i*w/count
    for(let j=1;j<path.length;j++){
      const [x0,y0]=path[j-1],[x1,y1]=path[j]
      const theta=Math.atan2(.336*(y1-y0),(x1-x0)*w/count)
      const dx=-.025*Math.sin(theta),dy=.025*Math.cos(theta)
      const at=(u:number,v:number,t:number,n:number)=>p(a+u*w/count+dx*t,h+v*.338+dy*t,n)
      trim.stone.quad(white,at(x0,y0,-1,.106),at(x0,y0,1,.106),at(x1,y1,1,.106),at(x1,y1,-1,.106))
      for(const s of sides)trim.stone.quad(cream,at(x0,y0,s,.106),at(x0,y0,s,.061),at(x1,y1,s,.061),at(x1,y1,s,.106))
    }
    if(centre)raised(trim.stone,white,f,a+w/count*.5,h,.061,.118,.123,.062,.032)
  }
}

function garver(work:YardWork){
  const {body,trim}=work,windows:Hole[]=[],holes=[opening(poetGate)]
  const bay=span/12
  for(let i=0;i<12;i++){
    const x=(i+.5)*bay,studyBay=i===5||i===6
    if(!studyBay){
      const o={x,y:.242,w:1.027,h:.748}
      holes.push(o)
      cellar(work,front,o,321+i)
    }
    for(const [level,[y,h]] of [[1.664,2.451],[5.456,2.511],[9.59,1.814]].entries()){
      if(studyBay&&!level)continue
      const o={x,y,h,w:level===1?1.205:1.141}
      holes.push(o)
      if(studyBay&&level===1)windows.push(o)
      else light(work,front,o,343+19*level+i,level,0xe5dcc7)
      if(i<3||i>8)surround(work,o,level)
    }
  }
  pierced(body.get('render'),front,span,grey,poetHeight,holes)
  study(work,windows)
  garverGate(work,grey)
  for(const s of sides){
    const centre=span/2+s*4.5*bay
    frieze(work,centre,2.86*bay)
    spout(work,front,span/2+s*(span/2-.209),poetHeight)
  }
  frieze(work,span/2,3.86*bay,true)
  string(work,front,span,4.956)
  cornice(body,front,span,poetHeight-.048,white,true)
  trim.drain(front,span,-1,269)
  const [a,b,c,d]=poet
  const end=along(c,d),w=dist(c,d),yard:Hole[]=[]
  for(let i=0;i<10;i++)for(let j=0;j<3;j++){
    const o={x:w*(i+.5)/10,y:[1.662,5.456,9.59][j],w:1.118,h:j===2?1.814:2.33}
    yard.push(o)
    light(work,end,o,399+i*3+j,j,0xd2c6ac,true)
  }
  pierced(body.get('render'),end,w,lime,poetHeight,yard)
  cornice(body,end,w,poetHeight-.037,cream)
  for(const [p,q] of [[b,c],[d,a]])wall(body.get('render'),lime,along(p,q),0,dist(p,q),-.092,poetHeight)
  const stack=pitched(body,poet,poetHeight,4.589,0x985237,.075)
  for(const x of [.087,.408,.702,.937])stack(x,0xc0ad8e)
  for(let i=0;i<8;i++)dormer(work,front,(i+.727)*span/8.454,poetHeight,441+i)
  for(const i of [1,3,5,7,9])dormer(work,end,w*i/10,poetHeight,451+i)
}

export function houses(work:YardWork){
  const {body}=work
  innFace(work,inn,width,11,45)
  innFace(work,cut,corner,1,118)
  innFace(work,side,length,9,175)
  innFace(work,rear,rearWidth,7,244)
  cornerDrain(work,inn,width,cut)
  cornerDrain(work,cut,corner,side)
  portner(work,biscuit,lime)
  for(const i of [3,4,6]){
    const a=outline[i],b=outline[(i+1)%outline.length]
    wall(body.get('render'),lime,along(a,b),0,dist(a,b),-.093,eaves)
  }
  const stack=hip(body,outline,[inn.point(-.497,-6.103),inn.point(15.718,-6.103),inn.point(15.037,-13.251)],
    [0,1,1,2,2,1,0],eaves,4.794,0x995032)
  stack(0,.154,1.253)
  stack(0,.641,1.393,1.077)
  stack(1,.595,1.196)
  for(const i of [1,5,9])dormer(work,inn,width*(i+.5)/11,eaves,531+i)
  dormer(work,cut,corner/2,eaves,547)
  for(const i of [2,6])dormer(work,side,length*(i+.5)/9,eaves,555+i)
  for(const i of [1,4])dormer(work,rear,rearWidth*(i+.5)/7,eaves,561+i)
  garver(work)
}
