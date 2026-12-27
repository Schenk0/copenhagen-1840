import {along,random,type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,oak} from '../nyhavn/lodging/joinery'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,desk,floor,point,pos,reader,room} from './plan'
import {green,iron,oxblood} from './parcel'

const cherry=0x8c4e32,walnut=0x512d20,maple=0xbe8a51,paper=0xe6d4ad,ink=0x292c2c
const top=floor+desk.h
const frontEdge=desk.d-desk.depth*.5

function rack({body,trim}:YardWork,f:Frame,x:number,width:number,y:number,n:number){
  const cases=11,levels=5,w=width/cases,h=.243,back=n-.274
  const gap=h*levels
  body.wood.box(walnut,f,x,y+gap*.5,back,width,gap,.073)
  body.wood.box(cherry,f,x,y-.401,n-.118,width,.793,.352)
  for(const s of sides)body.wood.box(walnut,f,x+s*(width*.5+.023),y+gap*.5,n-.127,.073,gap+.134,.326)
  for(let i=0;i<cases;i++)if(i%2===0&&i!==cases-1){
    const u=x-width*.5+(i+1)*w
    raised(trim.wood,walnut,f,u,y-.429,n+.056,2*w-.057,.619,.038,.019)
    raised(trim.wood,oak,f,u,y-.431,n+.091,2*w-.158,.536,.027,.014)
  }
  for(let i=0;i<=levels;i++){
    body.wood.box(i===levels?walnut:cherry,f,x,y+h*i+.001,n-.13,width+.076,.033,.318)
    if(i>0)trim.wood.box(maple,f,x,y+h*i+.001,n+.034,width,.007,.012)
  }
  for(let i=1;i<cases;i++)body.wood.box(cherry,f,x-width*.5+i*w,y+gap*.5,n-.109,.021,gap,.287)
  course(body.wood,walnut,f,x-width*.5-.098,x+width*.5+.098,y+gap,
    [[0,n-.194],[.064,n+.059],[.086,n+.052],[.107,n+.113],[.162,n+.113],[.166,n-.259]])
  const rng=random(2497)
  const wraps=[paper,0xd3c79c,0x9ca8a4,0xbfa27d,0xafbdc4,0xd9c298]
  for(let j=0;j<levels;j++)for(let i=0;i<cases;i++){
    if(rng()<.13)continue
    const u=x-width*.5+(i+.5)*w,v=y+j*h+.019
    const bundles=rng()>.57?2:1
    let a=v
    for(let k=0;k<bundles;k++){
      const high=.021+rng()*.065,z=n+.073*rng()
      const left=.027*rng(),l=.204+rng()*.067
      body.wood.box(wraps[Math.floor(rng()*wraps.length)],f,u-left,a+high*.5,z-.108,l,high,.236)
      trim.wood.box(0x9c7e59,f,u-left+.024,a+high*.5,z-.103,.008,high+.003,.233)
      a+=high+.001
    }
    if(i%2===1&&j%2===0)trim.iron.box(brass,f,u,v-.018,n+.049,.069,.031,.011)
  }
}

function counter({body,trim}:YardWork){
  const {x,d,w,h,depth}=desk
  const face=shifted(axis,0,-frontEdge)
  body.wood.box(walnut,axis,x,floor+h*.46,-d,w-.138,h*.92,depth-.133)
  body.wood.box(cherry,axis,x,top-.041,-d,w,.082,depth)
  body.wood.box(0x36211c,axis,x,floor+.054,-d,w-.065,.118,depth-.063)
  for(const s of sides){
    body.wood.box(oak,axis,x+s*(w*.5-.088),floor+.48,-d,.097,.843,depth-.023)
    trim.iron.box(brass,axis,x,top-.034,-d+s*depth*.5,w,.012,.014)
  }
  for(let i=0;i<8;i++){
    const u=x+(i-3.5)*.81
    raised(body.wood,cherry,face,u,floor+.477,-.069,.753,.638,.038,.024)
    raised(trim.wood,0xa96139,face,u,floor+.477,-.037,.645,.517,.033,.023)
    for(const s of sides)trim.wood.box(maple,face,u,floor+.476+s*.263,-.015,.681,.019,.023)
  }
  course(body.wood,oak,face,x-w*.5,x+w*.5,top,[[-.17,-.092],[-.149,-.041],[-.096,-.038],[-.086,0],[-.063,.004]])
  const inkstand=point(5.472,3.876)
  body.wood.box(0x42241b,axis,5.463,top+.018,-3.872,.365,.039,.19)
  turnings(body.wood,0x293f3c,axis,5.472,-3.876,
    [[top+.034,.058],[top+.052,.066],[top+.118,.06],[top+.132,.032],[top+.157,.031]],10)
  trim.iron.post(brass,inkstand,top+.149,top+.169,.038,.038,11)
  body.wood.post(ink,inkstand,top+.168,top+.171,.028,.028,10)
  const p=(u:number,z:number)=>pos(5.471+.128*u+z,top+.143+u*.396,3.876-.113*u+z*.823)
  rod(trim.wood,paper,p(.019,0),p(1,0),.0042,6)
  for(let i=0;i<19;i++){
    const t=.312+i*.034,k=.033*Math.sin((i+1)*.154)
    for(const s of sides)trim.wood.quad(i%5===1?0xe1d2b6:0xf1dfbb,p(t,0),p(t+.031,0),p(t+.087,k*s),p(t+.063,k*s))
  }
  // Banknotes are deliberately absent. A few coins sit by the pen tray.
  for(let i=0;i<5;i++)trim.iron.post(i<2?brass:0xb8b3a5,point(5.52+.067*Math.sin(i*1.392),3.619+.051*Math.cos(i*1.902)),
    top+.001,top+.006,.019,.019,11)
}

// Folded stacks leave the top face free for the dated facsimile.
export const papers=[
  [reader.x,-reader.n,0,.386,.552],
  [5.977,3.701,.132,.368,.527],
  [7.585,3.694,.218,.323,.463],
  [3.538,3.815,.088,.339,.486],
  [2.614,3.526,.162,.322,.461],
  [2.239,3.661,.051,.294,.421]
] as const
function copies({body,trim}:YardWork){
  for(const [x,d,h,w,v] of papers){
    if(h)body.wood.box(paper,axis,x,top+h*.5,-d,w,h,v)
    for(let y=.012;y<h;y+=.023)trim.wood.box(0xc5ac87,axis,x,top+y,-d,w+.002,.0017,v+.002)
    trim.wood.box(0xecdcb9,axis,x,top+h+.002,-d,w+.002,.004,v+.002)
  }
  const old=0x762f24
  for(let i=0;i<4;i++){
    const y=top+.077*i
    for(const z of [0,.071])body.wood.box(i%2?old:green,axis,3.034,y+.003+z,-3.783,.364,.008,.446)
    body.wood.box(paper,axis,3.034,y+.039,-3.783,.352,.062,.41)
    rod(trim.wood,i%2?old:green,pos(2.861,y+.039,3.559),pos(3.21,y+.039,3.559),.037,8)
    for(const u of [2.92,3.139])trim.iron.box(brass,axis,u,y+.039,-3.522,.013,.047,.005)
  }
}

function waitBench({body,trim}:YardWork){
  const f=along(point(3.68,.754),point(1.206,.754))
  body.wood.box(oak,f,1.237,floor+.449,.066,2.447,.066,.452)
  for(const u of [.131,1.237,2.348]){
    body.wood.box(0x473224,f,u,floor+.209,.076,.065,.424,.419)
    body.wood.box(oak,f,u,floor+.638,.269,.063,.49,.063)
  }
  for(const y of [.618,.821])body.wood.box(cherry,f,1.236,floor+y,.265,2.449,.134,.053)
  for(let i=0;i<3;i++){
    const h=floor+.491+i*.078
    body.wood.box(paper,f,.623,h+.028,.075,.363,.071,.328)
    trim.wood.box(i===2?oxblood:oak,f,.623,h+.028,.075,.014,.078,.334)
  }
}

function distribution({body,trim}:YardWork){
  const f=shifted(axis,9.039,-4.426)
  body.wood.box(0x65402d,f,1.425,floor+.369,-.33,2.832,.711,.656)
  body.wood.box(oak,f,1.425,floor+.737,-.33,2.86,.057,.69)
  for(let i=0;i<4;i++){
    const u=.357+i*.707
    raised(body.wood,cherry,f,u,floor+.401,.001,.63,.528,.038,.021)
    rod(trim.iron,brass,f.pos(u,floor+.542,.039),f.pos(u,floor+.542,.087),.018,7)
    for(let j=0;j<1+(i*3)%4;j++){
      const y=floor+.765+j*.155
      body.wood.box(j%2?paper:0xd9b78c,f,u,y+.077,-.291,.387,.154,.469)
      for(const s of sides)trim.wood.box(oak,f,u+s*.098,y+.077,-.291,.009,.159,.478)
      trim.wood.box(0xe4c889,f,u,y+.091,-.051,.119,.06,.008)
    }
  }
}

function cases({body,trim}:YardWork){
  const f=along(point(1.13,1.434),point(1.13,room.back)),r=random(3659)
  const palette=[oxblood,0x644231,green,0x47546b,0x81472c,0xa57542]
  body.wood.box(walnut,f,1.817,floor+1.231,-.298,3.604,2.467,.593)
  for(let j=0;j<4;j++){
    const v=floor+.587+.442*j
    body.wood.box(oak,f,1.817,v,.029,3.617,.051,.132)
    for(let i=0;i<23;i++){
      const x=.196+i*.149,h=.218+.142*r(),n=.035+r()*.064
      body.wood.box(palette[Math.floor(r()*6)],f,x,v+h*.5+.021,n,.144,h,.273)
      for(const y of [.063,h-.028])trim.wood.box(maple,f,x,v+y,n+.138,.133,.008,.008)
    }
  }
  for(const x of [.071,1.299,2.469,3.583])body.wood.box(walnut,f,x,floor+1.228,.209,.081,2.447,.133)
  body.wood.box(cherry,f,1.82,floor+2.403,.062,3.65,.133,.474)
  body.wood.box(walnut,f,1.82,floor+.266,.095,3.65,.505,.374)
}

export function fittings(work:YardWork){
  counter(work)
  rack(work,axis,4.104,5.75,floor+.8,-4.844)
  waitBench(work)
  distribution(work)
  cases(work)
  copies(work)
}
