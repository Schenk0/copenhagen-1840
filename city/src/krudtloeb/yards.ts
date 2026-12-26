import {hull} from '../gammelholm/boatyard'
import {box} from '../gammelholm/layout'
import {contact,iron,oak,pine,rope,tar} from '../gammelholm/timber'
import {type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam,ring} from '../timbers'
import type {YardWork} from '../wing'
import {overheadGate,prop} from '../world'
import {boards,causeway,loft,roll,wingEnds} from './site'

const red=0x8c3323,teal=0x46584f,cream=0xe7d2a3
const {sin,PI}=Math

function partition({body,trim}:YardWork,f:Frame,width:number){
  for(let i=0;i<22;i++){
    const u=(i-10.5)*width/22
    body.wood.box(i%3?0x795235:0x68472c,f,u,1.24,0,width/22-.009,2.426+.049*sin(i*1.651),.064)
  }
  for(const s of sides){
    body.wood.box(tar,f,s*width*.484,1.344,.037,.182,2.66,.214)
    body.wood.box(oak,f,0,1.311+s*.892,.073,width,.117,.086)
    beam(trim.wood,oak,f.pos(s*width*.484,.414,.156),f.pos(0,2.215,.156),.119,.081)
  }
}

// Bauer records plank fences with central gates between the stores.
export function dealYard(w:YardWork){
  const b=w.body.wood
  for(const [i,x] of wingEnds.entries()){
    const f=at(boards,x,-15.425,i?PI/2:-PI/2)
    for(const s of sides){
      partition(w,at(f,s*3.418,0),5.18)
      b.box(teal,f,s*.941,1.639,0,.248,3.376,.259)
      b.box(cream,f,s*.941,3.319,0,.358,.169,.397)
    }
    b.box(teal,f,0,3.077,0,2.822,.441,.272)
    b.box(tar,f,0,3.379,0,3.031,.153,.544)
    legend(w.body,f,0,3.074,.211,2.364,.426,['DELEHAVEN'])
    overheadGate(box(f,0,0,2.596,.422),2.875)
  }
  const set=stand(boards)
  set('lumber',35.493,-11.755,-.16)
  set('case',38.862,-11.024,.317)
  set('stool',39.921,-11.664,.481)
  set('roundwood',31.59,-19.67,-.032)
  set('ladder',49.397,-10.316,.11)
  const put=dress(boards)
  put('saw',35.291,.954,-11.743,.083)
  put('axe',36.166,.956,-11.968,.527)
  put('lantern',38.017,2.117,-9.327,PI)
  put('lantern',15.948,2.234,-9.32,PI)
  onDuty(boards.point(35.122,-12.794),boards.point(35.288,-11.852),3,'tend')
  onDuty(boards.point(13.762,-12.911),boards.point(13.062,-11.117),4,'watch')
  onDuty(boards.point(9.436,-17.682),boards.point(10.726,-17.592),2,'talk')
  onDuty(boards.point(10.726,-17.592),boards.point(9.436,-17.682),4,'watch')
  onDuty(boards.point(54.648,-13.598),boards.point(54.633,-11.672),1,'stoop')
}

// Temporary awnings. The hems sag and flutter between the uprights.
function tilt(w:YardWork,f:Frame,l:number,d:number,h:number,tint:number){
  const q=f.pos,b=w.body.wood
  const cloth=new MarketCloth(),k=l*.5
  const rise=d*.271
  for(const x of [-k,-k/3,k/3,k]){
    for(const s of sides){
      const v=d*.5*s
      b.box(oak,f,x,h*.5,v,.152,h+.081,.169)
      b.box(tar,f,x,.226,v,.232,.511,.241)
      contact(f,x,v,.622,.621)
      prop(box(f,x,v,.228,.226))
      beam(b,tar,q(x,h,v),q(x,h+rise,0),.122,.132)
      beam(b,pine,q(x,h-.827,v),q(x,h,v-.984*s),.113,.123)
      if(Math.abs(x)===k)beam(w.trim.wood,oak,q(x,h-.693,v),q(x-Math.sign(x)*.92,h,v),.099,.123)
    }
    beam(b,oak,q(x,h,-d*.5),q(x,h,d*.5),.126,.133)
    b.box(tar,f,x,h+rise/2,0,.154,rise+.512,.151)
  }
  for(const s of [-1,0,1]){
    const y=h+(s?0:rise)
    beam(b,tar,q(-k-.39,y,s*d*.5),q(k+.39,y,s*d*.5),.136,.126)
    if(!s)continue
    for(let i=0;i<3;i++){
      const span=l/3
      cloth.patch(18,9,span,{field:tint,trim:s>0?red:oak,braid:1},(u,v)=>{
        const x=-k+span*(i+u)
        const slack=sin(PI*u)
        const y=h+.136+rise*(1-v)+.057*sin(u*37+.473*i)*slack-.186*slack*v-.201*sin(PI*v)
        return {p:q(x,y,s*d*v/2),grain:[u*span,v*d*.5],hem:(1-v)*d/2,slack:slack*(v+.23)*.411}
      })
      cloth.patch(18,3,span,{field:tint,trim:red,braid:2},(u,v)=>{
        const x=-k+span*(i+u)
        const slack=sin(PI*u)
        const y=h+.136+.057*sin(u*37+.473*i)*slack-.186*slack-v*(.454+.036*sin(u*41))
        return {p:q(x,y,s*(d*.5+v*(.07*sin(PI*11*u)+.106))),grain:[u*span,v*.478],hem:(1-v)*.478,slack:slack*.506+.193*v}
      })
    }
  }
  cloth.mesh(w.body.group)
  overheadGate(box(f,0,0,l,d),h-.574)
}

export function sketches(w:YardWork){
  tilt(w,loft,17.92,9.23,4.088,0xd4b982)
  hull(w,{f:loft,x:0,n:0,l:12.822,b:3.532,framed:true})
  const put=stand(loft)
  put('lumber',3.937,-3.212)
  put('wheel',-6.637,-2.899)
  put('stool',-.839,3.536)
  put('pail',-1.715,3.846)
  dress(loft)('saw',4.077,.954,-3.267,.522)
  onDuty(loft.point(1.982,2.776),loft.point(1.333,1.411),1,'tend')
  onDuty(loft.point(-5.84,1.967),loft.point(-5.045,1.263),3,'stoop')
  onDuty(loft.point(3.55,-4.08),loft.point(4,-3.087),3,'watch')
}

export function spars(w:YardWork){
  tilt(w,roll,20.84,9.52,4.742,0xc3b28e)
  const p=roll.pos,b=w.body.wood
  for(const x of [-6.11,-2.137,2.168,6.11]){
    beam(b,oak,p(x,.894,-2.08),p(x,.894,2.08),.199,.204)
    for(const s of sides){
      beam(b,tar,p(x-.271,.107,1.844*s),p(x+.114,.918,1.452*s),.161,.164)
      beam(b,tar,p(x+.271,.107,1.844*s),p(x-.114,.918,1.452*s),.161,.164)
    }
  }
  for(const v of [-1.514,-.593,.351,1.376]){
    const r=v>0?.317:.263
    rod(b,v>0?pine:oak,p(-8.387,1+r,v),p(8.486,1+r,v),r,10)
    for(const x of [-7.621,-7.42,5.43])for(let i=0;i<2;i++){
      const band=at(roll,x+i*.094,v,PI/2)
      ring(w.trim.wood,i?rope:iron,band,0,1+r,0,r+.011,.042)
    }
  }
  // One finished spar hangs clear of the paired trestles.
  rod(b,pine,p(-7.821,2.683,.331),p(7.826,2.683,.331),.231,12)
  for(const x of [-3.418,3.418]){
    for(const s of sides){
      rod(b,rope,p(x,2.543,.331+s*.212),p(x,4.632,.331),.031)
      rod(w.trim.iron,iron,p(x-.224,4.427,.331),p(x+.224,4.427,.331),.164)
    }
    ring(b,rope,at(roll,x,.331,PI/2),0,2.683,0,.23,.033)
  }
  const set=stand(roll)
  set('tub',4.034,3.683,.224)
  set('lumber',-5.139,3.99,.031)
  set('chest',-9.418,2.947,.274)
  set('hawser',9.17,2.98,0,1.24)
  set('ladder',9.856,-2.814)
  onDuty(roll.point(4.272,2.565),roll.point(4.442,1.258),3,'tend')
  onDuty(roll.point(-5.183,2.942),roll.point(-5.041,3.79),1,'watch')
  onDuty(roll.point(-3.286,-2.627),roll.point(-3.144,-1.052),3,'stoop')
  onDuty(roll.point(8.387,3.942),roll.point(9.204,2.921),4,'watch')
}

// The far side remains military ground. Keep the towpath continuous
// and the sentry off the crest walk and clear of the powder magazines.
export function verge(w:YardWork){
  const f=causeway,p=f.pos,b=w.body.wood
  sentryBox(w.body,f.point(1.24,2.174),-1.751)
  onDuty(f.point(.69,.893),f.point(-.783,-2.835),12,'sentry')
  const set=stand(f)
  set('hawser',-6.261,-2.621)
  set('case',-5.613,-1.19,.233)
  set('case',-6.372,-1.252)
  set('pail',-7.123,-1.842)
  onDuty(f.point(-6.526,-.353),f.point(-6.19,-1.053),1,'stoop')
  onDuty(f.point(-11.432,.827),f.point(-6.84,-1.417),4,'watch')
  for(const x of [-24.386,-9.057,11.317,23.165]){
    b.post(tar,f.point(x,-3.584),-1.674,.784,.168,.132)
    for(let i=0;i<4;i++)ring(w.trim.wood,rope,f,x,.391+i*.066,-3.584,.159,.033,PI/2)
    beam(b,oak,p(x,-.313,-3.565),p(x+.461,-1.625,-4.215),.143,.164)
  }
  for(let j=0;j<20;j++){
    const x=-7.554+j*.214
    b.box(j%2?oak:tar,f,x,.036,-2.288,.199,.071,2.186)
  }
}
