import * as T from 'three'
import {along,dist,type Frame} from './geometry'
import {resident} from './crowd'
import {dress} from './models'
import {overheadGate} from './world'
import {guardhouse,watchArch,porchStep} from './bankPlan'
import {Work,archFace,arch,bead,sash,plankDoor,sides,wall,shifted,cornice} from './mason'
import {mansard} from './mansard'
import {pediment} from './order'
import {front,type YardWork} from './wing'
import {course,raised,rod} from './moulding'
import {sentryBox} from './sentry'

const band=0xddcdb3
const straw=0xd2c6a9
const trimStone=0xc6b094
const high=9.527

// The projecting three-bay entrance and circular cartouche are visible
// in L. Both's drawing of Slotsholmsvagten. The recess depth follows no. 72.
function loggia({body,trim}:YardWork,f:Frame,w:number,depth:number){
  const {pos}=f
  const low=3.817
  const space=w/3
  const rx=watchArch,ry=.797,spring=2.649
  const panel=body.get('render')
  overheadGate(guardhouse.porch.p,spring-.092)
  const panels=9
  for(let i=0;i<panels;i++){
    body.stone.box(i%2?0x877666:0x9b8a71,f,w*(i+.5)/panels,porchStep/2-.032,-depth/2,
      w/panels-.006,porchStep+.064,depth)
  }
  for(const s of sides){
    const x=s>0?w-.385:.385
    body.stone.quad(0xd0bea0,pos(x,.12,0),pos(x,3.682,0),pos(x,3.682,-depth),pos(x,.12,-depth))
    for(const y of [.415,3.326])body.stone.box(0x9f907a,f,x,y,-depth/2,.089,.242,depth)
  }
  for(let i=0;i<8;i++)trim.wood.box(0x70624c,f,w/2,3.372,-depth*(i+.5)/8,w,.092,.084)
  dress(f)('lantern',w*.5,2.788,-depth*.5,.21,1.114)
  rod(trim.iron,0x443329,pos(w*.5,3.526,-depth*.5),pos(w*.5,3.164,-depth*.5),.016)
  body.stone.box(0xbcaa8b,f,w/2,low-.142,-depth/2,w,.438,depth)
  let start=0
  for(let i=0;i<3;i++){
    const x=(i+.5)*space,l=x-rx,r=x+rx
    const at=archFace(f,x,spring,rx,ry)
    wall(body.stone,straw,f,start,l,.16,low)
    for(let j=0;j<24;j++){
      const a=j*Math.PI/24,c=(j+1)*Math.PI/24
      const left=at(a,0,0),right=at(c,0,0)
      body.stone.quad(straw,left,right,[right[0],low,right[2]],[left[0],low,left[2]])
      body.stone.quad(trimStone,left,right,at(c,0,-.44),at(a,0,-.44))
      body.stone.quad(0xb9a689,at(a,0,-.44),at(c,0,-.44),[right[0]-f.dz*.44,low-.19,right[2]+f.dx*.44],
        [left[0]-f.dz*.44,low-.19,left[2]+f.dx*.44])
    }
    for(const u of [l,r])body.stone.quad(trimStone,pos(u,.135,.009),pos(u,spring,.009),pos(u,spring,-.442),pos(u,.135,-.442))
    arch(trim.stone,band,at,.0,.199,-.041,.103,13)
    bead(trim.iron,0x443928,at,-.015,-.226,.036)
    for(let k=0;k<8;k++)rod(trim.iron,0x443928,pos(x,spring+.006,-.213),at(k*Math.PI/7,.005,-.213),.019)
    for(const s of sides)trim.stone.box(band,f,x+s*(rx+.131),spring,.017,.399,.139,.387)
    const u=x-.675
    wall(panel,straw,f,start,u,low,high)
    wall(panel,straw,f,u,u+1.35,low,4.677)
    wall(panel,straw,f,u,u+1.35,7.982,high)
    sash(body,trim,f,{x,y:4.677,width:1.35,h:3.305,id:i+3041,frame:0xbdb6a0,room:1})
    if(i<2)wall(panel,straw,f,u+1.35,r,low,high)
    else wall(panel,straw,f,u+1.35,w,low,high)
    const rear=shifted(f,0,-depth+.017)
    if(i===1)plankDoor(body,rear,x,1.609,.234,2.308,0x554331)
    else{
      trim.wood.box(0x403524,rear,x,1.702,.01,1.258,1.682,.109)
      for(const s of sides)trim.wood.box(0xa38c69,rear,x+.622*s,1.702,.136,.096,1.785,.083)
      for(let j=0;j<20;j++)trim.wood.box(0x695a41,rear,x,.906+j*.083,.079,1.155,.072,.088)
      trim.stone.box(trimStone,rear,x,.821,.106,1.401,.136,.286)
      for(let j=-3;j<=3;j++)rod(trim.iron,0x37312b,rear.pos(x+.149*j,.851,.189),rear.pos(x+.149*j,2.556,.189),.017)
      trim.iron.box(0x413b32,rear,x,1.634,.195,1.267,.034,.036)
    }
    start=r
  }
  wall(body.stone,straw,f,start,w,.16,low)
  for(const s of sides){
    const x=s>0?w:0
    const u=s>0?along(f.point(x,0),f.point(x,-depth)):along(f.point(x,-depth),f.point(x,0))
    wall(panel,straw,u,0,depth,.028,high)
    for(const h of [.296,low,high-.196])body.stone.box(trimStone,u,depth*.5,h,.033,depth,.26,.139)
    body.stone.quad(band,f.pos(x,high,.091),f.pos(w*.5,high+2.436,.091),f.pos(w*.5,high+2.436,-3.601),f.pos(x,high,-3.601))
    body.roof.quad(0x534a42,f.pos(x+s*.18,high+.092,.263),f.pos(w*.5,high+2.606,.263),
      f.pos(w*.5,high+2.606,-4.107),f.pos(x+s*.18,high+.092,-4.107),w*.25,1.91)
  }
  for(let i=0;i<4;i++){
    const x=i===0?.139:i===3?w-.139:i*space
    trim.stone.box(0x8d7f68,f,x,1.392,-.442,i===0||i===3?.493:.801,2.541,.061)
    body.stone.box(trimStone,f,x,.453,.07,.622,.902,.273)
    raised(body.stone,band,f,x,2.286,.023,.502,2.964,.169,.026)
    raised(body.stone,band,f,x,6.533,.016,.421,5.386,.186,.021)
    for(const y of [.783,3.79,4.138,9.107]){
      course(trim.stone,limestone,f,x-.329,x+.329,y,[[-.081,.0],[-.081,.257],[-.036,.281],[.052,.313],[.106,.321],[.119,0]])
    }
  }
  body.stone.box(band,f,w/2,3.958,.013,w,.272,.31)
  cornice(body,f,w,high-.014,band)
  pediment(body,f,w/2,high,.135,w*.517,2.422,band)
  const circle=archFace(f,w/2,high+.907,.662,.668)
  for(let i=0;i<24;i++){
    const q=i*Math.PI/12,t=(i+1)*Math.PI/12
    trim.stone.quad(trimStone,circle(q,0,.142),circle(t,0,.142),circle(t,.137,.179),circle(q,.137,.179))
    rod(trim.stone,band,circle(q,0,.226),circle(t,0,.226),.051,8)
    rod(trim.stone,limestone,circle(q,.141,.182),circle(t,.141,.182),.052,8)
  }
}
const limestone=0xe2d6c1

export function watchhouse(){
  const group=new T.Group()
  const work={body:new Work(),trim:new Work()}
  const p=guardhouse.block.p
  const depth=dist(p[0],p[1]),width=dist(p[1],p[2])
  const f=along(p[3],p[0])
  for(let i=0;i<4;i++){
    const a=p[i],b=p[(i+1)%4]
    const side=along(a,b),w=dist(a,b)
    const rear=i===1
    front(work,side,w,high,{
      family:'render',colour:straw,sash:0xbcb59e,cap:band,bays:i%2?9:3,
      rows:[[.946,3.042],[4.677,7.982]],room:1,blind:i===3?[3,4,5]:undefined,
      door:rear?[4]:undefined
    },314+i*23)
    work.body.stone.box(band,side,w/2,3.817,.041,w,.194,.168)
    work.body.stone.box(trimStone,side,w/2,.243,.059,w+.188,.426,.206)
    if(rear)work.trim.drain(side,w,w*.5,78)
  }
  const [a,b,c]=guardhouse.porch.p
  loggia(work,along(a,b),dist(a,b),dist(b,c))
  mansard(work.body,work.trim,p,high,5.104,0x6d5244,[[depth*.5],[3.489,width-3.489],
    [depth*.5],[3.489,width-3.489]],[.293,.707],false)
  sentryBox(work.body,f.point(16.658,2.912),Math.atan2(f.dz,-f.dx))
  resident(f.point(17.516,3.546),Math.atan2(f.dz,-f.dx)+.327,13,'sentry')
  const at=f.point(width/2,0)
  work.body.finish(group,'Slotsholmsvagten',at,532)
  work.trim.finish(group,'Slotsholmsvagtens arkade',at,84)
  return group
}
