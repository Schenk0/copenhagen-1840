import {along,type Frame} from '../geometry'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {frame,leaf,panel} from '../nyhavn/lodging/joinery'
import {pierced} from '../palace/masonry'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {axis,ceiling,entry,floor,point,pos,room,steps,width} from './plan'

const {left,right,front,back}=room
const chalk=0xf5ebd7,plaster=0xe6d7bd,blue=0x465e60,black=0x273c3e
const gold=0xc19649,linen=0xcdac74,oak=0x7d4833,red=0x984f40
export const salon={
  left:along(point(left,0),point(left,1)),
  right:along(point(right,0),point(right,-1)),
  back:along(point(0,back),point(1,back))
}
export const shelf=floor+1.108,foot=floor+.781
export const plinths=[[3.419,3.951,.987,.922,.963],[2.666,3.74,.433,.464,.716]]

function shell({body,trim}:YardWork){
  const plaster=body.get('whitewash'),planks=body.get('floorboards')
  const board=(x:number,t:number,d:number,z:number,c:number)=>{
    planks.quad(c,pos(x,floor,d),pos(x,floor,z),pos(t,floor,z),pos(t,floor,d),(t-x)*.413,(z-d)*.439)
    body.wood.box(oak,axis,(x+t)*.5,floor-.059,-(d+z)*.5,t-x,.112,z-d)
  }
  board(left,13.661,front,back+.041,0xe3b883)
  board(entry.x-entry.w*.5,entry.x+entry.w*.5,steps.end,front,0xb9865e)
  const l=left+.392,r=right-.392,a=front+.392,b=back-.392
  for(const s of [-.045,.045]){
    for(const x of [l+s,r+s])trim.wood.box(oak,axis,x,floor-.009,-(a+b)*.5,.026,.023,b-a+.116)
    for(const d of [a+s,b+s])trim.wood.box(oak,axis,(r+l)*.5,floor-.008,-d,r-l+.116,.026,.025)
  }
  plaster.box(chalk,axis,6.954,ceiling+.097,-3.76,13.541,.194,7.357)
  const tall=ceiling-floor,high=floor+tall*.5
  for(const x of [left-.104,right+.104,13.781])plaster.box(0xdac392,axis,x,high,-(back+front)*.5,.208,tall,back-front)
  plaster.box(linen,axis,(left+right)*.5,high,-back-.103,right-left+.142,tall,.206)
  plaster.box(0x909977,axis,11.02,high,-5.072,5.755,tall,.248)
  const span=13.788,reverse=along(point(span,front),point(0,front))
  const holes=[{x:span-entry.x,w:entry.w,y:floor,h:entry.head-floor}]
  for(const i of [0,1,3,4])holes.push({x:span-width*(i+.5)/7,w:1.696,y:1.034,h:2.616})
  pierced(plaster,reverse,span,0xe3d3b2,ceiling,holes,floor)
}

function band({body,trim}:YardWork,f:Frame,a:number,b:number,count:number){
  const w=(b-a)/count,x=(a+b)*.5
  const centre=floor+2.151
  body.wood.box(blue,f,x,floor+.468,.019,b-a,.941,.042)
  for(const [y,h] of [[.087,.174],[.863,.038],[.949,.069]]){
    body.wood.box(y<.9?black:blue,f,x,floor+y,.072,b-a,h,.095)
  }
  body.get('whitewash').box(red,f,x,centre,.009,b-a,2.369,.036)
  for(let i=0;i<count;i++){
    const u=a+(i+.5)*w
    for(const s of sides){
      panel({body,trim},f,u+s*w*.245,floor+.497,.043,w*.448,.546,blue)
      trim.iron.box(gold,f,u+s*(w*.5-.087),centre,.04,.021,2.14,.026)
      trim.iron.box(gold,f,u,centre+s*1.065,.04,w-.183,.022,.028)
    }
    const p=f.pos
    // Gilt re-entrant corners in the painted canvas fields.
    for(const s of sides)for(const z of sides){
      const vx=u+s*(w*.5-.205),vy=centre+z*.94
      rod(trim.iron,gold,p(vx,vy,.042),p(vx+.115*s,vy,.042),.012,5)
      rod(trim.iron,gold,p(vx,vy,.042),p(vx,vy+.124*z,.042),.012,5)
    }
  }
  course(body.get('whitewash'),plaster,f,a,b,ceiling,[[-.446,0],[-.437,.071],[-.384,.081],[-.318,.041],
    [-.18,.044],[-.161,.089],[-.132,.097],[-.08,.177],[-.064,.251],[0,.267]])
  trim.iron.box(gold,f,x,ceiling-.37,.068,b-a,.032,.047)
}

function brackets({body,trim}:YardWork,f:Frame,a:number,b:number){
  const w=b-a,x=(a+b)*.5
  body.wood.box(blue,f,x,shelf-.047,.303,w,.094,.582)
  trim.iron.box(gold,f,x,shelf-.034,.598,w+.009,.023,.013)
  body.wood.box(chalk,f,x,shelf-.009,.314,w+.012,.018,.579)
  const n=Math.floor(w/1.211)
  for(let i=0;i<=n;i++){
    const u=a+.208+(w-.416)*i/n
    body.stone.box(plaster,f,u,shelf-.254,.163,.161,.395,.143)
    body.stone.box(chalk,f,u,shelf-.128,.296,.249,.077,.448)
    const p=(s:number,t:number)=>f.pos(u+s*.079,shelf-.153-.286*t,.234+.212*(1-Math.sin(t*1.463)))
    for(let k=0;k<6;k++){
      const lo=k/6,hi=(k+1)/6
      trim.stone.quad(chalk,p(-1,lo),p(1,lo),p(1,hi),p(-1,hi))
      for(const s of sides)trim.stone.tri(plaster,p(s,lo),p(s,hi),f.pos(u+s*.079,shelf-.146,.204))
    }
    trim.stone.box(chalk,f,u,shelf-.431,.163,.198,.064,.186)
  }
}

function collection(work:YardWork){
  const {body,trim}=work
  const door=6.362
  band(work,salon.left,front,back,3)
  band(work,salon.right,-back,-front,3)
  band(work,salon.back,left,5.528,3)
  band(work,salon.back,7.213,right,1)
  frame(work,salon.back,door,floor,1.485,2.487,plaster)
  for(const s of sides){
    const hinge=along(point(door+s*.739,back-.045),point(door,back-.045))
    leaf(work,hinge,.741,floor+.013,2.477,blue,s>0)
  }
  brackets(work,salon.left,1.398,6.448)
  brackets(work,salon.right,-6.926,-2.433)
  brackets(work,salon.back,.881,5.27)
  for(const [x,d,w,t,h] of plinths){
    body.wood.box(blue,axis,x,floor+h*.5,-d,w-.138,h,t-.138)
    for(const [y,height,c,extra] of [[.071,.142,black,0],[.138,.043,blue,.032],[h-.099,.071,black,.046],[h-.048,.014,gold,.013],[h-.019,.038,plaster,0]])
      body.wood.box(c,axis,x,floor+y,-d,w-extra,height,t-extra)
    for(const s of sides){
      raised(trim.wood,0x557273,axis,x,floor+h*.52,-d+.5*t*s-.085*s,w-.185,h-.376,.034,.014)
      if(w>.55)trim.iron.box(gold,axis,x+s*(w*.5-.071),floor+h*.514,-d+t*.5-.062,.022,h-.286,.022)
    }
  }
  // An unbroken run of display boards behind the barred windows.
  for(const x of [2.782,10.893]){
    const len=x<8?4.796:4.876
    body.wood.box(blue,axis,x,(foot+floor)*.5,-.714,len,foot-floor,.689)
    body.wood.box(oak,axis,x,foot-.035,-.721,len+.077,.07,.718)
    trim.iron.box(gold,axis,x,foot-.043,-1.082,len+.062,.022,.017)
  }
}

function glassDealer({body,trim}:YardWork){
  const f=axis
  for(const x of [9.629,12.157]){
    turnings(body.wood,0xa38957,f,x,-2.627,
      [[floor,.226],[floor+.209,.217],[floor+.315,.161],[ceiling-.488,.149],[ceiling-.327,.198],[ceiling-.307,.173],[ceiling-.184,.266],[ceiling,.235]],10)
    trim.wood.box(blue,f,x,ceiling-.106,-2.627,.586,.212,.586)
  }
  body.wood.box(oak,f,11.037,floor+.492,-3.529,4.811,.984,.68)
  for(const y of [1.579,2.23,2.884,3.52])body.wood.box(blue,f,10.944,y,-4.701,5.081,.066,.477)
  const glass=trim.get('crownGlass')
  for(const [i,y] of [foot,1.61,2.263,2.917].entries()){
    for(let k=0;k<10;k++){
      const x=8.822+k*.461,r=.071+.019*(k%3),h=.224+(i+k%4)*.042
      const z=i===0?-.776:-4.627
      turnings(glass,k%3?0x659681:0xb8c198,f,x,z,
        [[y,r],[y+h*.474,r*1.18],[y+h*.766,r*.423],[y+h*.913,r*.343],[y+h,r*.689]],8)
      trim.iron.post(0xb69256,f.point(x,z),y+h-.011,y+h,r*.719,r*.722,8)
    }
  }
}

export function showroom(work:YardWork){
  shell(work)
  collection(work)
  glassDealer(work)
}
