import {along,dist,type Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import {barrier} from '../world'
import type {YardWork} from '../wing'
import {front,westGate,type Gate} from './approaches'

const red=0x913e2b,dark=0x623423,iron=0x484035,cap=0xbaab92

function post(w:Work,f:Frame,x:number,n:number,h:number){
  w.wood.box(red,f,x,h/2,n,.332,h,.354)
  w.wood.box(dark,f,x,.382,n,.43,.796,.443)
  w.iron.box(iron,f,x,.789,n,.46,.126,.461)
  w.wood.box(0xaa5134,f,x,h-.02,n,.45,.164,.47)
  w.wood.post(red,f.point(x,n),h+.043,h+.368,.31,.033,4)
}

function leaf({body,trim}:YardWork,f:Frame,x:number,n:number,s:number,west:boolean){
  const w=west?4.66:3.64
  const p=(u:number,y:number,d=0)=>f.pos(x+s*(d+.064*u),y,n+u)
  for(const u of [.11,w*.5,w-.1])
    beam(body.wood,red,p(u,.16),p(u,2.52),.173,.163)
  for(const y of [.371,1.694,2.139]){
    beam(body.wood,dark,p(0,y),p(w,y),.156,.128)
    rod(trim.iron,iron,p(-.1,y-.116,.14),p(-.1,y+.146,.14),.061,9)
    beam(trim.iron,iron,p(-.1,y,.14),p(.99,y,.09),.068,.042)
  }
  beam(body.wood,red,p(.162,.44),p(w-.149,2.063),.142,.108)
  const count=west?27:21
  for(let i=0;i<count;i++){
    const u=(i+.5)*w/count,top=west?2.75-.32*Math.sin(Math.PI*u/w):2.32+.17*Math.abs(u/w-.5)
    beam(body.wood,i%3?red:0x9a4933,p(u,.256,.1),p(u,top,.1),.072,.075,.002)
    rod(trim.iron,iron,p(u,top,.1),p(u,top+.136,.1),.025)
    for(const y of [.38,2.14])rod(trim.iron,iron,p(u,y,.134),p(u,y,.173),.018)
  }
  ring(trim.iron,iron,f,x+s*.098,1.76,n+.111,.132,.022)
}

// The western bridge appears on stone piers in Juuel's view. The open
// timber barriers leave the same narrow road all the way to the island.
export function bridge(w:YardWork,g:Gate){
  const {f}=g,{body}=w
  const west=g===westGate
  const spacing=(f.length-6)/Math.round((f.length-6)/5.8)
  const width=f.width/2
  for(let n=3.1+spacing/2;n<f.length-3;n+=spacing){
    body.get('straw').box(0xb28966,f,0,-1.167,n,2*width-.048,1.91,1.374)
    body.stone.box(0x877967,f,0,-.344,n,2*width+.269,.259,1.574)
    for(const s of sides)for(const d of sides)
      beam(body.wood,0x64503b,f.pos(s*(width-.244),-.906,n+d*.651),f.pos(s*(width-.244),-.227,n+d*1.516),.188,.192)
  }
  const station=west?37.43:57.6
  for(const s of sides){
    const x=(width-1.833)*s,edge=(width-.246)*s
    leaf(w,f,x,station,s,west)
    post(body,f,x,station,2.935)
    post(body,f,edge,station,2.669)
    post(body,f,edge,station+5.23,2.621)
    for(const y of [.311,1.237,2.177])body.wood.box(red,f,(x+edge)/2,y,station,Math.abs(x-edge),.161,.175)
    for(let i=1;i<8;i++){
      const u=x+(edge-x)*i/8
      body.wood.box(red,f,u,1.43,station,.084,2.313,.079)
      body.wood.post(dark,f.point(u,station),2.581,2.77,.076,.003,4)
    }
    beam(body.wood,dark,f.pos(edge,.286,station),f.pos(edge,2.399,station+5.23),.102,.109)
    barrier([f.point(x-.119*s,station-.1),f.point(edge,station-.1),
      f.point(edge,station+5.31),f.point(x-.119*s,station+5.31)],'rail')
  }
}

// A side wicket opens onto the narrow walk below Gyldenløves Bastion.
// The lower stones disappear into the slope as the promenade climbs.
export function gardenGate({body,trim}:YardWork){
  const f=front(westGate)
  const a=f.point(-4.77,2.138),b=f.point(-4.77,15.92),g=along(a,b),w=dist(a,b)
  for(const s of sides){
    const x=w/2+s*1.65
    body.stone.box(0xaea086,g,x,1.292,0,.54,2.638,.63)
    body.stone.box(cap,g,x,2.672,0,.73,.147,.74)
    body.stone.post(cap,g.point(x,0),2.73,2.912,.414,.18,4)
    const span=w/2-1.71
    const u=w/2+s*(1.71+span/2)
    body.get('straw').box(0x887055,g,u,1.184,0,span,2.45,.392)
    body.stone.box(cap,g,u,2.442,0,span,.135,.568)
    // Let the plastered brick panels sit on a projecting stone plinth.
    // The framed ends tie into the slope and the bridge abutment.
    const jamb=w/2+s*(w/2-.186)
    body.stone.box(0x9d8b72,g,jamb,1.197,0,.382,2.484,.483)
    body.stone.box(cap,g,jamb,2.497,0,.546,.166,.665)
    for(let i=0;i<7;i++){
      const m=u+(i-3)*span/7
      trim.stone.box(i%3?0x8d7b69:0x93806a,g,m,.133,.003,span/7-.009,.372,.512)
      trim.stone.box(i%2?0xaf967d:cap,g,m,2.519,.003,span/7-.008,.061,.55)
    }
    groundContact(g.point(u,0),Math.atan2(g.dz,g.dx),span+.88,1.284,.87)
    const leaf=(j:number,y:number)=>g.pos(x-s*(.326+j*.118),y,j)
    for(const h of [.349,1.941]){
      rod(body.iron,iron,leaf(0,h),leaf(1.34,h),.037)
      rod(trim.iron,iron,g.pos(x-s*.211,h,0),leaf(.061,h),.047,6)
    }
    for(let i=0;i<9;i++){
      const t=i*.157,top=2.241+.141*Math.cos(t*2.7)
      rod(body.iron,iron,leaf(t,.221),leaf(t,top),.026)
      rod(trim.iron,iron,leaf(t,top),leaf(t,top+.102),.023)
      trim.iron.post(iron,g.point(x-s*(.326+t*.118),t),top+.082,top+.223,.047,.003,5)
    }
    const curl=(a:number)=>{
      const d=.231-.023*a
      return leaf(.451+d*Math.cos(a),2.34+d*Math.sin(a))
    }
    for(let i=0;i<18;i++)rod(trim.iron,iron,curl(i*.398),curl((i+1)*.398),.017,5)
    const start=s<0?0:w
    barrier([g.point(start,0),g.point(x-s*.32,0),g.point(x-s*.485,1.31)])
  }
}
