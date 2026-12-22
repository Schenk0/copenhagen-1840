import type * as T from 'three'
import { frame,type Frame,type Batch } from './geometry'
import { porticoHeight as level,exchangeAxis as axis,insideWall,postLines,hallSpan,bay,
  auctionStart,auctionEnd,auctionSpring,hallStart,bureau,stair,landingStart,landingEnd,halfRise,secondFlight,
  passage,bounds,westEnd,eastEnd } from './boursePlan'
import { Work,wall,shifted,sides } from './mason'
import { course,rod,raised } from './moulding'
import { overheadGate,prop } from './world'
import {reverse,cabinet,casing,dado,balusters,architrave,ivory,putty,darkOak,teak,panel} from './joinery'

export const ceiling=9.727
const {point,pos}=axis
const plaster=0xe6dcca, panelPaint=0x9e9980
export const across=(u:number,dir=1)=>frame(point(u,0),dir*axis.dz,-dir*axis.dx)
export const down=(n:number,dir=1)=>frame(point(0,n),dir*axis.dx,dir*axis.dz)

function floor(boards:Batch,start:number,end:number,south:number,north:number,h=level,colour=0xf5ebdf){
  const v=pos(start,h,south),e=pos(end,h,south),p=pos(end,h,north),q=pos(start,h,north)
  const l=start*.244,r=end*.244,a=south*.471,b=north*.471
  boards.tri(colour,v,e,p,[l,a],[r,a],[r,b])
  boards.tri(colour,v,p,q,[l,a],[r,b],[l,b])
}

function windowLining(main:Work,trim:Work,f:Frame){
  const wash=main.get('whitewash')
  const h=5.334,t=9.269
  const half=bay*.5
  const p=f.pos
  wall(wash,plaster,f,-half,half,level,h)
  wall(wash,plaster,f,-half,half,t,ceiling)
  const a=.658,r=.749,d=9.5-insideWall-.13
  for(const s of sides){
    const x=r*s
    wall(wash,plaster,f,s<0?-half:x,s<0?x:half,h,t)
    wash.quad(ivory,p(x,h,0),p(x,t,0),p(a*s,t,-d),p(a*s,h,-d))
    trim.wood.box(putty,f,a*s,(h+t)/2,-d+.049,.084,t-h,.104)
    trim.wood.box(ivory,f,s*(r+.043),(t+h)/2,.009,.093,t-h,.046)
  }
  wash.quad(ivory,p(-r,t,0),p(r,t,0),p(a,t,-d),p(-a,t,-d))
  const centre=h+(t-h)/2
  trim.wood.box(putty,f,0,centre,-d+.067,.134,t-h,.136)
  trim.wood.box(ivory,f,0,centre,-d+.146,.083,t-h,.031)
  main.stone.box(putty,f,0,h-.038,-.197,1.76,.108,d+.247)
  trim.wood.box(panelPaint,f,0,h-.119,.062,1.591,.063,.071)
  for(let i=0;i<4;i++)trim.wood.box(putty,f,0,h+i*(t-h)/3,-d+.036,1.341,.102,.107)
  dado(main,trim,f,-half,half,level,h-level-.157,panelPaint,false)
}

// The two offices at the ramp flank the vestibule. The old bank
// gallery entered through the fourth window on the south wall.
function gallery(b:Work,t:Work){
  const face=shifted(axis,-16*bay,-insideWall)
  wall(b.get('whitewash'),plaster,face,-1.58,1.58,level,ceiling)
  cabinet(b,t,shifted(face,0,.026),0,level,1.736,3.019,darkOak,teak)
  casing(b,t,face,0,level,1.736,3.019)
  raised(b.wood,putty,face,0,8.794,.016,2.214,.671,.083,.047)
}

function skeleton(parent:T.Group) {
  const b=new Work(),t=new Work()
  const wash=b.get('whitewash')
  const boards=b.get('floorboards')
  const walls=[-61.985,hallStart,auctionStart,auctionEnd,bureau,61.985]
  for(let i=1;i<walls.length;i++){
    const l=walls[i-1],r=walls[i]
    if(l===auctionStart)floor(boards,l,r,-9.411,auctionSpring)
    else if(r<=bureau)floor(boards,l,r,-9.411,9.411)
    else {
      floor(boards,l,stair.start,-9.411,9.411)
      for(const s of sides)floor(boards,stair.start,r,stair.half*s,9.411*s)
    }
    wash.quad(ivory,pos(l,ceiling,-9.482),pos(l,ceiling,9.482),pos(r,ceiling,9.482),pos(r,ceiling,-9.482))
  }
  for(const [end,base] of [[westEnd,level],[eastEnd,stair.base]] as const){
    const f=reverse(shifted(end,0,-.846))
    for(const s of sides){
      const l=s<0?-insideWall:1.031,r=s<0?-1.031:insideWall
      if(base===level)wall(wash,plaster,f,l,r,base,ceiling)
      else {
        wall(wash,plaster,f,l,r,base,6.137)
        wall(wash,plaster,f,l,r,8.693,ceiling)
        wall(wash,plaster,f,s<0?l:1.671,s<0?-1.671:r,6.137,8.693)
      }
      dado(b,t,f,l,r,base,1.089,panelPaint)
    }
    wall(wash,plaster,f,-1.043,1.043,base+2.807,base===level?ceiling:6.137)
    if(base!==level)wall(wash,plaster,f,-1.043,1.043,8.693,ceiling)
    casing(b,t,f,0,base,2.081,2.792)
    wash.quad(plaster,f.pos(-insideWall,ceiling,-.04),f.pos(-insideWall,ceiling,.231),
      f.pos(insideWall,ceiling,.231),f.pos(insideWall,ceiling,-.04))
    if(base===level)floor(boards,-62.417,-61.985,-2.496,2.496)
  }
  for(const s of sides){
    const f=down(insideWall*s,-s)
    for(let j=-19;j<=19;j++){
      if(j===-16&&s===-1){
        gallery(b,t)
        continue
      }
      windowLining(b,t,shifted(f,-s*j*bay,0))
    }
    for(const end of sides)wall(wash,plaster,f,end<0?-62.174:19.5*bay,end<0?-19.5*bay:62.174,level,ceiling)
    course(b.get('whitewash'),ivory,f,-62.21,62.21,ceiling,architrave)
  }
  overheadGate(bounds(-63,63,-9.5,9.5),ceiling-.08)
  b.finish(parent,'Børsen inner walls',point(0,0),158)
  t.finish(parent,'Window linings',point(0,0),98)
}

function landingFloor(b:Work,u:number,r:number,h:number,w:number){
  const steps=Math.ceil((r-u)/.73)
  for(let j=0;j<steps;j++)for(let i=-1;i<=1;i++){
    b.stone.box(j===1&&i===0?0xb0a398:0xbfb2a3,axis,
      u+(j+.5)*(r-u)/steps,h-.081,i*w/3,(r-u)/steps-.004,.161,w/3-.004)
  }
}

function grandStair(parent:T.Group){
  const b=new Work(),t=new Work()
  const wash=b.get('whitewash')
  landingFloor(b,landingStart,secondFlight,level-halfRise,stair.half*2)
  landingFloor(b,landingEnd,62.734,stair.base,passage*2+.024)
  for(const [x,top] of [[stair.start,level],[secondFlight,level-halfRise]]){
    const step=halfRise/stair.steps
    for(let i=0;i<stair.steps;i++){
      const u=x+(i+.5)*stair.tread
      const h=top-(i+.5)*step
      b.stone.box(0xad9d89,axis,u,h-.174,0,stair.tread+.013,.347,stair.half*2+.033)
      b.stone.box(0xc5b6a2,axis,u+.097,h-.051,0,.162,.083,stair.half*2+.031)
      t.stone.box(0xd1c1aa,axis,u+.168,h-.016,0,.041,.033,stair.half*2+.027)
      t.stone.box(0x908168,axis,u+.162,h-.061,0,.024,.022,stair.half*2+.016)
    }
  }
  b.stone.box(0x92836d,axis,stair.start-.133,level-.136,0,.304,.262,2.722)
  const f=across(bureau)
  wall(wash,plaster,f,-passage,passage,level+3.004,ceiling)
  casing(b,t,f,0,level,passage*2-.211,3.004)
  overheadGate(bounds(bureau-.261,bureau+.264,-passage,passage),level+2.937)
  for(const s of sides){
    const front=across(bureau)
    const l=s>0?passage: -insideWall,r=s>0?insideWall:-passage
    wall(wash,0xe6d6bd,front,l,r,level,ceiling)
    dado(b,t,front,l,r,level,1.079,panelPaint)
    const face=down(s*passage,-s)
    const left=s>0?-62.241:bureau,right=s>0?-bureau:62.241
    wall(wash,0xe2d6c6,face,left,right,0,ceiling)
    course(b.wood,putty,face,left,right,ceiling,architrave)
    for(const u of [41.943,48.996,55.324,60.237]){
      const x=-s*u
      cabinet(b,t,shifted(face,0,.016),x,level,1.253,2.693,0x7d745f,0x998e76)
      casing(b,t,face,x,level,1.251,2.693)
    }
    // A landing and two broad flights between the side galleries.
    const bottom=level-1.684
    const panelFace=down(s*stair.half,-s)
    const a=stair.start,bottomStep=landingEnd
    wall(wash,panelPaint,panelFace,s<0?a:-bottomStep,s<0?bottomStep:-a,-.095,level)
    const short=across(landingEnd,-1)
    wall(wash,ivory,short,l<0?stair.half:-passage,l<0?passage:-stair.half,0,level)
    for(const [x,r,high,low] of [
      [a,landingStart,level,level-halfRise],[landingStart,secondFlight,level-halfRise,level-halfRise],
      [secondFlight,landingEnd,level-halfRise,stair.base]
    ]){
      const p=shifted(axis,x,s*(stair.half-.082))

      rod(b.wood,teak,p.pos(0,high+.916,0),p.pos(r-x,low+.916,0),.044,10)
      const n=Math.ceil((r-x)/1.44)
      for(let j=0;j<n;j++){
        const u=(j+.5)/n*(r-x),h=high+(low-high)*(j+.5)/n
        rod(t.iron,0x41362b,p.pos(u,h+.896,0),p.pos(u,h+.769,s*.093),.023)
      }
    }
    const balustrade=shifted(axis,a,s*(stair.half+.077))
    for(const [l,r] of [[0,landingStart-a],[landingStart-a,secondFlight-a],[secondFlight-a,landingEnd-a]]){
      balusters(b,t,shifted(balustrade,l,0),r-l,level,level,.894)
    }
    const end=across(landingEnd,-s)
    balusters(b,t,shifted(end,-passage,0),passage-stair.half,level,level,.894)
    b.wood.box(putty,axis,(a+landingEnd)*.5,level-.089,s*stair.half,landingEnd-a,.183,.131)
    b.wood.box(putty,axis,(a+landingEnd)*.5,bottom,s*stair.half,landingEnd-a,.134,.087)
  }
  b.finish(parent,'Koch stair',point(51,0),88)
  t.finish(parent,'Stair trim',point(51,0),39)
}

function posts(b:Work,t:Work){
  for(const s of sides)for(const u of postLines){
    const p=point(u,hallSpan*s)
    const timber=b.wood
    const marble=0x8e8165
    timber.box(putty,axis,u,level+.386,hallSpan*s,.532,.773,.532)
    timber.box(0x86806f,axis,u,level+.099,hallSpan*s,.593,.198,.593)
    const low=level+.839,neck=ceiling-.42
    timber.post(marble,p,low,neck,.223,.181,24)
    timber.post(putty,p,neck,ceiling-.061,.196,.244,18)
    timber.box(ivory,axis,u,ceiling-.09,hallSpan*s,.576,.187,.576)
    for(const [y,r,d,rise] of [
      [low-.109,.293,.293,.071],[low-.039,.264,.296,.064],[low+.027,.296,.235,.034],
      [low+.089,.221,.256,.024],[neck-.089,.189,.211,.027],[neck-.063,.212,.211,.053],
      [neck+.034,.214,.237,.061],[neck+.091,.236,.241,.049],[neck+.14,.251,.277,.026],
      [neck+.166,.278,.278,.08]
    ])t.wood.post(putty,p,y,y+rise,r,d,22)
    for(let j=0;j<4;j++){
      const a=j*Math.PI/2+Math.atan2(axis.dz,axis.dx)
      const f=frame(p,Math.cos(a),Math.sin(a))
      panel(t.wood,f,0,level+.463,.263,.398,.424,ivory,panelPaint)
    }
  }
}

function vestibule(parent:T.Group){
  const b=new Work(),t=new Work()
  const plasterWall=b.get('whitewash')
  posts(b,t)
  const opening=1.723
  const entry=across(hallStart)
  for(const s of sides){
    const f=down(2.489*s,-s)
    const l=s<0?-62.218:-hallStart,r=s<0?hallStart:62.218
    wall(plasterWall,plaster,f,l,r,level,ceiling)
    dado(b,t,f,l,r,level,.908,panelPaint)
    course(b.wood,ivory,f,l,r,ceiling,architrave)
    cabinet(b,t,shifted(f,0,.081),s*59.583,level,1.54,2.916,0x76684b,0x96836a)
    casing(b,t,shifted(f,0,.093),s*59.583,level,1.54,2.915)
    const g=reverse(entry)
    const left=s<0?-insideWall:opening,right=s<0?-opening:insideWall
    wall(plasterWall,plaster,g,left,right,level,ceiling)
    dado(b,t,g,left,right,level,1.145,panelPaint)
    course(b.wood,ivory,g,left,right,ceiling,architrave)
    prop(bounds(hallStart-.099,hallStart+.092,left,right))
    for(const sign of sides){
      if(sign===-1)wall(plasterWall,plaster,entry,left,right,level,ceiling)
      const face=sign>0?g:entry
      raised(t.wood,putty,face,s*2.114,level+2.488,.016,.53,2.731,.077,.022)
      raised(t.wood,ivory,face,s*2.114,level+2.488,.083,.438,2.612,.043,.023)
    }
  }
  wall(plasterWall,plaster,entry,-opening,opening,level+3.417,ceiling)
  for(const f of [entry,reverse(entry)]){
    casing(b,t,f,0,level,opening*2,3.417)
    raised(t.wood,putty,f,0,ceiling-.763,.023,3.211,.612,.063,.027)
    raised(t.wood,ivory,f,0,ceiling-.763,.087,3.091,.512,.041,.016)
  }
  overheadGate(bounds(hallStart-.306,hallStart+.271,-opening,opening),level+3.31)
  b.finish(parent,'Børssalen',point(-47,0),96)
  t.finish(parent,'Vestibule trim',point(-47,0),49)
}

export function tradingFloor(parent:T.Group){
  skeleton(parent)
  grandStair(parent)
  vestibule(parent)
}
