import {finishStone,shaft,soffit,spandrel} from './dressed'
import {casement} from './sashes'
import type {Group} from 'three'
import {along, type Frame} from '../geometry'
import {archFace, arch, shifted, sides, wall, Work} from '../mason'
import {course, raised, rod} from '../moulding'
import {overheadGate} from '../world'
import type {YardWork} from '../wing'
import {axis, point, rectangle} from './plan'
import {arcade, courtColumns, mid, palace, screen} from './castlePlan'
import {ash, beds, column, copper, lead, pale, pediment, pierced, plinth, sandstone, type Hole} from './masonry'
import {casements, ceiling, cordon, eaves, giant, lime, marble, portland, stringCourse} from './elevation'
import {gateSpring} from './portal'

const {entrance,gate:r,wing,width,court,back,throat,projection,pavilion}=palace
const {PI}=Math
const pitch=(width-2*wing)/15
const half=1.5*pitch
const main=along(point(mid,entrance),point(mid-1,entrance))

function doorway(work:YardWork){
  const {body,trim}=work
  const f=shifted(main,-half,0),w=2*half
  const arc=archFace(main,0,gateSpring,r,r)
  for(let i=0;i<32;i++){
    const a=arc(i*PI/32,0,0),b=arc((i+1)*PI/32,0,0)
    spandrel(body.stone,0xdac6a6,a,b,gateSpring+r)
  }
  arch(body.stone,portland,arc,0,.306,-.041,.124,17)
  const low:Hole[]=[{x:half,w:2*r,y:-.094,h:gateSpring+r+.094}],upper:Hole[]=[]
  for(let i=-1;i<=1;i++){
    const x=half+i*pitch
    if(i!==0){
      const o={x,w:1.877,y:2.982,h:3.142}
      casement(work,f,o,310+i,'upper')
      low.push(o)
    }
    const a={x,y:13.373,w:2.182,h:4.021}
    const b={x,y:20.218,w:2.126,h:3.493}
    const c={x,y:26.176,h:.852,w:1.824}
    upper.push(a,b,c)
    casement(work,f,a,113+i,'pediment')
    casement(work,f,b,118+i,'plain')
    casement(work,f,c,127+i,'attic')
  }
  pierced(body.get('render'),f,w,0xb7a391,cordon,low)
  pierced(body.get('render'),f,w,0xb9ac96,eaves,upper,cordon)
  beds(work,f,w,low,.43,.514,15)
  ceiling(work,f,w)
  stringCourse(work,f,w,cordon,0)
  for(const x of courtColumns)column(work,main,x,1.81,.048,8.48,.561,marble,true)
  body.stone.box(portland,main,0,8.946,1.311,14.427,.953,2.822)
  course(body.stone,pale,main,-7.329,7.329,8.483,[
    [-.043,2.245],[-.04,2.541],[.287,2.683],[.416,2.826],[.469,2.843],[.506,2.67],
    [.877,2.678],[.898,2.724],[.968,2.867],[1.017,2.933],[1.057,2.945],[1.059,2.359]
  ])
  pediment(work,shifted(main,0,2.661),0,9.584,15.151,2.443,2.823,marble)
  for(const s of sides){
    body.stone.box(sandstone,main,s*(r+.179),3.037,.048,.347,6.12,.141)
    trim.stone.box(ash,main,s*(r+.018),3.077,.058,.066,6.121,.176)
    body.stone.box(0xb4a089,main,s*(r+.549),.721,.039,1.073,1.525,.393)
  }
  for(let j=0;j<5;j++){
    const x=(j-2)*2.71
    raised(trim.stone,marble,main,x,9.157,2.692,2.491,.231,.068,.018)
    trim.stone.box(0xb1a089,main,x,8.461,1.31,2.471,.047,2.022)
    trim.stone.box(pale,main,x,8.422,1.31,2.222,.044,1.799)
  }
  overheadGate(rectangle(mid-7.531,mid+7.531,entrance-2.94,entrance),8.33)
}

function inward(work:YardWork){
  for(const s of sides){
    casements(work,shifted(main,s>0?half:half-9*pitch,0),6*pitch,6,'court',s<0?891:186)
    const x=s>0?width-wing:wing
    const f=along(point(x,s>0?court:entrance),point(x,s>0?entrance:court))
    const d=entrance-court
    casements(work,f,d,13,'court',s>0?902:1165)
    for(let i=0;i<8;i++)giant(work,f,d/2+(i-3.5)*d/13)
    const w=mid-throat-wing
    casements(work,axis(s<0?wing:mid+throat,court),w,3,'court',s>0?651:812)
    const end=s<0?mid-throat:mid+throat
    const flank=along(point(end,s>0?back:court),point(end,s>0?court:back))
    wall(work.body.stone,0xd4c19e,flank,0,court-back,-.086,cordon+.351)
    plinth(work,flank,court-back)
    beds(work,flank,court-back,[],.953,.57,18)
    // Both ends of the low connecting roof have one centred opening
    // on Hansen's plan of the king's floor (9343 c).
    const light={x:(court-back)/2,w:2.609,y:13.896,h:3.71}
    pierced(work.body.get('render'),flank,court-back,lime,eaves,[light],cordon+.351)
    casement(work,flank,light,851+s,'upper')
    course(work.body.stone,portland,flank,0,court-back,25.678,[
      [-.194,-.024],[-.185,.12],[.037,.23],[.064,.362],[.131,.361],[.14,-.069]
    ])
    ceiling(work,flank,court-back)
  }
  doorway(work)
  for(let i=0;i<10;i++)giant(work,main,(i-4.5)*pitch)
}

function returning(work:YardWork){
  for(const s of sides){
    const u=s>0?width:projection
    const x=s>0?width-projection:projection
    const f=along(point(u,pavilion),point(u-1,pavilion))
    casements(work,f,projection,1,'end',s>0?1297:1357)
    const flank=along(point(x,s>0?pavilion:back),point(x,s>0?back:pavilion))
    casements(work,flank,back-pavilion,3,'side',s>0?922:1199)
    const tail=s>0?width-projection:mid-throat
    const g=along(point(tail,back),point(tail-1,back))
    casements(work,g,mid-throat-projection,3,'back',s>0?377:294)
  }
}

// Divide the rail into actual bays so no balusters grow through piers.
function parapet({body,trim}:YardWork,f:Frame,y:number){
  const posts=[-throat+.17,...screen.map(u=>u-mid),throat-.17]
  for(const [h,depth,t] of [[.096,.494,.193],[.224,.371,.086],[1.013,.366,.133],[1.122,.517,.123]])
    body.stone.box(h===.224?0xa38f75:pale,f,0,y+h,-.25,2*throat,t,depth)
  for(const [i,x] of posts.entries()){
    const w=i===0||i===posts.length-1?.34:.707
    body.stone.box(portland,f,x,y+.589,-.262,w,1.163,.561)
    if(!i)continue
    const left=posts[i-1]+(i===1?.17:.354),span=x-w*.5-left
    const count=Math.floor(span/.342)
    for(let j=0;j<count;j++){
      const u=left+span*(j+.5)/count
      shaft(trim.stone,marble,f.point(u,-.266),[[y+.25,.091],[y+.307,.078],
        [y+.503,.117],[y+.577,.099],[y+.775,.052],[y+.903,.091],[y+.958,.087]],7)
    }
  }
}

// The riding court was open to the inner yard through thirty-two
// Doric columns, four ranks of eight. Each rank carries a deep beam.
function screenWall(work:YardWork){
  const {body,trim}=work
  const span=2*throat,depth=court-back
  const top=10.369, crown=12.481
  const plate=axis(mid,court)
  for(const n of arcade){
    const f=axis(mid,n)
    for(const x of screen){
      const u=x-mid
      const origin=point(x,n), neck=top-.675
      body.stone.box(0x9c8b73,f,u,.127,0,1.61,.297,1.609)
      shaft(body.stone,0xdfd1b8,origin,[[.269,.763],[3.854,.72],[neck,.597],[neck+.418,.792]],28)
      shaft(trim.stone,marble,origin,[[neck-.074,.597],[neck,.634],[neck+.059,.636],
        [neck+.077,.671],[neck+.142,.691],[neck+.271,.768],[neck+.365,.817],[neck+.418,.817]],28)
      body.stone.box(pale,f,u,top-.136,0,1.751,.28,1.747)
    }
    body.stone.box(sandstone,f,0,top+.482,0,span,.976,1.704)
    trim.stone.box(portland,f,0,top+.104,0,span,.215,1.908)
    for(const s of sides)trim.stone.box(0x968570,f,0,top+.246,s*.855,span,.069,.178)
  }
  for(const x of screen){
    body.stone.box(portland,plate,x-mid,top+.544,-depth/2,1.761,.673,depth)
    trim.stone.box(pale,plate,x-mid,top+.3,-depth/2,1.884,.194,depth)
  }
  body.stone.box(sandstone,plate,0,(top+.947+crown)/2,-depth/2,span,crown-top-.947,depth)
  for(let i=1;i<arcade.length;i++)for(let j=1;j<screen.length;j++){
    const n=(arcade[i]+arcade[i-1])*.5-court,x=(screen[j]+screen[j-1])*.5-mid
    soffit(trim.stone,plate,x,top+.947,n,3.376,3.45)
  }
  const behind=along(point(mid,back),point(mid-1,back))
  for(const f of [plate,behind]){
    body.stone.box(pale,f,0,11.115,-.501,span,.913,1.13)
    course(body.stone,portland,f,-throat,throat,11.643,[[-.161,-.215],[-.158,.061],[-.029,.146],
      [.137,.159],[.191,.298],[.303,.372],[.354,.492],[.441,.489],[.465,.076],[.783,.091],[.881,.148],[.902,-.144]])
    parapet(work,f,crown+.04)
    for(let j=0;j<57;j++)trim.stone.box(pale,f,(j-28)*.704,11.847,.146,.271,.194,.226)
    const b=body.get('sheet')
    b.quad(copper,f.pos(-throat,crown+.021,-.231),f.pos(-throat,crown+1.068,-depth/2),
      f.pos(throat,crown+1.068,-depth/2),f.pos(throat,crown+.021,-.231),span,depth/2)
  }
  rod(trim.iron,lead,plate.pos(-throat,crown+1.065,-depth/2),plate.pos(throat,crown+1.065,-depth/2),.069)
  overheadGate(rectangle(mid-throat,mid+throat,back,court),top)
}

export function buildCourt(parent:Group){
  const work={body:new Work(),trim:new Work()}
  inward(work)
  returning(work)
  screenWall(work)
  work.body.finish(parent,'Slotsgaard and the Doric screen',point(mid,-89),638)
  work.trim.finish(parent,'Court masonry',point(mid,-71),131)
  finishStone(work)
}
