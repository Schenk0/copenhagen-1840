import {along,type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {beam,ring} from '../timbers'
import {rod} from '../moulding'
import type {YardWork} from '../wing'
import {deck} from './site'
import {face,plank} from './undermill'
import {windward,dimensions} from './wind'
import type {Mill} from './avenue'

const tar=0x382d26,heart=0x56402e,pale=0x8c6b4d
const half=2.182,depth=2.933,low=deck+2.641,high=deck+10.238
const {cos,sin,PI}=Math

function trestle({body,trim}:YardWork,f:Frame){
  const oak=body.wood
  const p=f.pos
  oak.box(tar,f,0,deck+1.952,0,.864,3.825,.839)
  for(const s of sides){
    const g=face(f,s===1?0:1)
    const y=deck+(s===1?.753:.513)
    oak.box(tar,g,0,y,0,6.237,.396,.601)
    for(const t of sides){
      const x=2.61*t
      body.stone.box(0x736356,g,x,deck+.197,0,.776,.421,1.392)
      body.stone.box(0x8a755e,g,x,deck+.419,0,.732,.19,1.021)
      beam(oak,heart,g.pos(x,y+.051,0),g.pos(t*.39,low+1.349,0),.431,.373,.027)
      trim.iron.box(0x3e3129,g,x+.234*t,y,0,.103,.431,.627)
      for(const k of sides)trim.iron.box(0x4c3e31,g,x+.251*t,y+.156,k*.323,.119,.052,.044)
    }
  }
  rod(oak,heart,p(0,low-.186,0),p(0,low+.196,0),.816,12)
}

function hull(work:YardWork,f:Frame,index:number){
  const {body,trim}=work
  const plankTone=index===3?[0x805f47,0x76513a,0x855e46,0x714e3b]:[0x594d42,0x4d4238,0x574839,0x5d4c40]
  for(let i=0;i<4;i++){
    const x=i%2?depth:half,n=i%2?half:depth
    const g=shifted(face(f,i),0,n)
    const count=Math.ceil(x/.102)
    body.wood.box(tar,g,0,(low+high)*.5,-.083,2*x,high-low,.163)
    for(let j=0;j<count;j++){
      const u=x*((2*j+1)/count-1)
      const tone=plankTone[(j*19+i)%4]
      trim.wood.box(tone,g,u,(low+high)*.5,.039,2*x/count-.0038,high-low,.092)
    }
    for(const s of sides)body.wood.box(tar,g,s*(x-.012),(low+high)*.5,.017,.14,high-low+.048,.19)
    for(const y of [low+.037,high-.15,low+3.983]){
      body.wood.box(tar,g,0,y,.094,2*x+.216,.114,.142)
    }
    if(i===2)plank(work,shifted(g,.529,.103),low,1.128,2.117,0x59432e)
    if(i===0){
      body.wood.box(heart,g,0,low+4.837,.261,1.779,1.128,.391)
      for(const s of sides){
        const x=s*.391
        trim.wood.box(0x80573b,g,x,low+4.837,.459,.763,.899,.053)
        for(const y of [low+4.551,low+5.123]){
          trim.iron.box(0x342d24,g,x+s*.126,y,.501,.612,.069,.048)
          trim.iron.box(0x433d33,g,x+s*.385,y,.514,.074,.177,.087)
        }
      }
      body.wood.box(tar,g,0,low+5.413,.331,2.113,.079,.724)
    }else if(i===1||i===3){
      const dy=low+(i===1?5.988:2.238)
      const u=i===1?.631:-1.468
      body.wood.box(tar,g,u,dy,.084,1.04,1.17,.191)
      trim.wood.box(0x29251f,g,u,dy,.187,.873,1.022,.03)
      for(const s of [-1,0,1]){
        trim.wood.box(s?0xb79464:pale,g,u+.443*s,dy,.231,s?.079:.042,1.046,.072)
        trim.wood.box(s?0xb79464:pale,g,u,dy+.495*s,.231,.879,s?.088:.043,.066)
      }
      trim.wood.box(woodCap,g,u,dy-.601,.197,1.117,.115,.333)
    }
  }
}
const woodCap=0x4c392c
function turnRoof({body,trim}:YardWork,f:Frame,{hub,nose,tilt}:ReturnType<typeof dimensions>){
  const p=f.pos
  const front=depth+.516
  const back=-depth-.812
  const at=(a:number,n:number,lift=0)=>p((half+.194+lift)*cos(a),high+(2.503+lift)*sin(a),n)
  for(let i=0;i<22;i++){
    const a=PI*i/22,b=PI*(i+1)/22
    const cover=body.wood
    cover.quad(i%2?tar:woodCap,at(a,front),at(b,front,.046),at(b,back,.046),at(a,back),.36,3.221)
    cover.quad(tar,at(b,front,.046),at(b,front),at(b,back),at(b,back,.046))
    for(const n of [front,back]){
      cover.tri(tar,p(0,high,n),at(a,n),at(b,n))
      rod(trim.wood,0x9a7850,at(a,n),at(b,n),.091)
    }
  }
  body.wood.box(tar,f,0,high-.033,(back+front)*.5,2*half+.37,.12,front-back)
  // The little weather vane and the lapped boards of the round roof
  // are visible on the mill in Holm's bastion drawing.
  const ridge=high+2.53,n=back+.32
  body.wood.box(0x735139,f,0,ridge,(front+back)*.5,.276,.153,front-back+.28)
  rod(body.iron,0x423325,p(0,ridge,n),p(0,ridge+1.23,n),.037,6)
  body.iron.quad(0x927341,p(0,ridge+1.01,n),p(0,ridge+1.04,n-.71),
    p(0,ridge+.639,n-.71),p(0,ridge+.812,n))
  rod(body.iron,0x9a7744,p(0,ridge+.913,n+.38),p(0,ridge+.913,n-.722),.028,4)
  for(const s of sides){
    body.wood.box(0x866544,f,s*(half+.108),high-.177,(back+front)*.5,.203,.27,front-back-.15)
    for(let j=0;j<5;j++)beam(body.wood,heart,p(s*(half+.15),high-.214,front-.68-1.42*j),
      p(s*(half-.083),high-.576,front-.68-1.42*j),.147,.128,0)
  }
  body.wood.box(heart,f,0,hub,front,.968,1.194,.247)
  rod(body.iron,0x473b30,p(0,hub-(nose-front+.22)*Math.tan(tilt),front-.22),p(0,hub,nose),.402,12)
  for(const s of sides)beam(body.wood,woodCap,p(s*1.859,high,front),p(.18*s,hub+.284,front),.251,.27)
}

// The rear stair, braces and long tail would swing with the whole house
// as the miller turned the mill on its post.
function tail(work:YardWork,f:Frame){
  const {body,trim}=work
  const p=f.pos
  beam(body.wood,heart,p(-.749,low+.911,-depth),p(-.749,deck+.381,-10.761),.243,.328)
  for(const s of sides){
    beam(body.wood,0x6b513d,p(s*1.752,low+5.288,-depth),p(-.749,deck+1.366,-8.25),.168,.214)
    const x=-.509+s*.564
    beam(body.wood,pale,p(x,low+.066,-depth),p(x,deck+.112,-7.244),.142,.214)
    beam(body.wood,heart,p(x,low+1.013,-depth),p(x,deck+1.1,-7.244),.095,.075)
    for(const d of [0,.333,.667,1]){
      const n=-depth-(7.244-depth)*d,y=low+(deck+.117-low)*d
      body.wood.box(woodCap,f,x,y+.51,n,.081,1.082,.08)
    }
  }
  for(let i=0;i<13;i++){
    const t=(i+1)/13
    body.wood.box(heart,f,-.509,low+(deck+.141-low)*t,-depth-(7.244-depth)*t,1.036,.084,.331)
  }
  ring(trim.iron,0x4f4139,f,-.749,deck+.32,-10.761,.143,.029)
}

// The mill on Helmers Bastion had an octagonal shed round its post.
function skirt(work:YardWork,f:Frame){
  const {body,trim}=work
  const p=(j:number,h:number,r:number)=>f.pos(Math.sin(j*PI/4)*r,h,Math.cos(j*PI/4)*r)
  for(let i=0;i<8;i++){
    const a=i-.5,b=i+.5
    const wall=along(f.point(sin(a*PI/4)*3.462,cos(a*PI/4)*3.462),
                     f.point(sin(b*PI/4)*3.462,cos(b*PI/4)*3.462))
    const y=deck+1.879,w=2*3.462*sin(PI/8)
    body.wood.box(tar,wall,w/2,deck+.969,-.065,w,1.931,.121)
    for(let j=0;j<14;j++)trim.wood.box([0x8e6e4d,0x775a43,0x785940][(i+j)%3],wall,(j+.5)*w/14,deck+.951,.011,w/14-.008,1.851,.039)
    body.stone.box(0x706456,wall,w/2,deck+.091,.006,w,.221,.142)
    if(i===2)plank(work,shifted(wall,w/2,.046),deck+.051,1.2,1.728,0x544235)
    for(let j=0;j<4;j++){
      const y1=y+.157*j,y2=y1+.165,r=3.746-j*.671
      body.wood.quad(j%2?0x43332a:0x544238,p(a,y1,r),p(b,y1,r),p(b,y2,r-.738),p(a,y2,r-.738),w,.764)
      beam(trim.wood,tar,p(a,y1,r),p(b,y1,r),.076,.054)
    }
    beam(trim.wood,heart,p(a,y,3.736),p(a,y+.617,1.024),.08,.04)
  }
}

export function postMill(work:YardWork,mill:Mill,id:number){
  const f=windward(mill.at)
  trestle(work,f)
  if(id===8)skirt(work,f)
  hull(work,f,id)
  turnRoof(work,f,dimensions(mill))
  tail(work,f)
}
