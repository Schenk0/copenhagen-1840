import {barrow} from '../carts'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {road} from './verge'

const oak=0x745139,pine=0x9b7751,cord=0x9f8052,iron=0x453e35
const {PI,sin,cos}=Math
const heading=(f:Frame)=>Math.atan2(f.dz,f.dx)
const store=turn(road,-13.751,27.846,PI-.057)
const wagon=turn(road,-18.966,20.756,PI-.129)

// A sail over a pole between two pairs of crossed spars. The two
// halves share a ridge, but only the loose, lower edges can lift.
function sail({body,trim}:YardWork,f:Frame){
  const cloth=new MarketCloth(),pos=f.pos
  const pattern={field:0xe9d5a5,trim:0x725441,braid:3}
  for(const s of sides){
    const x=2.932*s
    for(const k of sides){
      const base=pos(x,.017,k*1.231)
      rod(body.wood,oak,base,pos(x,3.669,-k*.168),.064,8)
      rod(trim.iron,iron,pos(x,.034,k*1.221),pos(x,.224,k*1.153),.071)
    }
    prop(rectangle(f,x,0,.147,2.531))
    for(let i=0;i<5;i++)rod(trim.wood,cord,pos(x-.075,3.183+i*.036,-.104),pos(x+.075,3.131+i*.036,.113),.018)
  }
  rod(body.wood,pine,pos(-3.29,3.281,0),pos(3.29,3.281,0),.077,9)
  for(const s of sides){
    const front=s>0,depth=front?1.763:1.415
    const drop=front?.968:2.749
    const width=5.823
    const edge=(u:number,v:number,hem=0)=>{
      const x=width*(u-.5),slack=sin(PI*u)
      const flare=sin(5.2*u+.286)*.066
      const fold=sin(43*u+7*v)-.541*cos(82*u-5*v)+.326*sin(144*u+14*v)
      const bow=(.191+.021*fold)*sin(PI*v)
      const loose=.058*fold*slack*v
      const n=s*(depth*v+loose+bow*.428+hem*(.022+.041*fold))
      const y=3.361+v*(-drop-.251*slack+flare+loose)-bow-hem*(.203+.031*fold)
      return {p:pos(x,y,n),grain:[u*width,v*Math.hypot(depth,drop)+hem*.211] as [number,number],
        slack:slack*(v*.265+hem*.597),hem:(1-v)*depth+(1-hem)*.211}
    }
    cloth.patch(54,11,width,pattern,edge)
    cloth.patch(54,3,width,pattern,(u,v)=>edge(u,1,v))
    for(const j of [0,1]){
      const x=(j-.5)*width
      const [u,h,n]=edge(j,1).p
      const tip:[number,number,number]=[u,h-.058,n]
      beam(body.wood,pine,pos(x,3.296,0),tip,.083,.086)
      const pin=pos(x,.461,s*1.062)
      rod(trim.wood,cord,pin,tip,.017)
      rod(trim.wood,cord,pos(x+.062,.453,s*1.058),tip,.012)
    }
  }
  cloth.mesh(body.group)
}

function grain({body}:YardWork,f:Frame){
  const put=dress(f),r=random(235)
  for(const s of sides)body.wood.box(oak,f,0,.118,.487*s,4.157,.195,.152)
  for(let i=-6;i<=6;i++)body.wood.box(i%2?pine:0x8c633e,f,i*.316,.252,-.117,.303,.082,1.685)
  prop(rectangle(f,0,-.116,4.083,1.684))
  for(let j=0;j<3;j++)for(let i=0;i<7;i++){
    if(i===6&&j===2||i===4&&j===2)continue
    const x=(i-3)*.569+.046*r()
    const n=(j-1)*.517-.141+.054*r()
    const scale=1.232+r()*.251
    put('sack',x,.287,n,r()*6.283,scale,0,0,i%3?0xfff8dd:0xdfdbca)
  }
  // The folded sheet and grain are kept clear of damp earth on sleepers.
  for(let i=0;i<4;i++)put('bundle',.136-.531*i,1.028,-.138,.231*i,1.052,.326,-.114,0xe7d5be)
  put('case',1.883,.026,1.018,-.133)
  prop(rectangle(f,1.873,1.022,.799,.409,-.133))
  groundContact(f.point(0,0),heading(f),5.176,2.597,.716)
}

// A timber weighing frame with a steelyard, sliding poise and sack in
// a rope sling. The side facing the road stays open for the worker's hands.
function steelyard({body,trim}:YardWork,f:Frame){
  const p=f.pos
  for(const s of sides){
    const x=1.389*s
    body.wood.box(oak,f,x,.111,0,.179,.172,1.799)
    for(const k of sides)beam(body.wood,oak,p(x,.153,k*.699),p(x,2.695,-k*.051),.121,.119)
    beam(body.wood,pine,p(x,1.631,0),p(x*.48,2.586,0),.059,.087)
    prop(rectangle(f,x,0,.18,1.795))
  }
  beam(body.wood,oak,p(-1.61,2.578,0),p(1.61,2.578,0),.171,.184)
  rod(trim.iron,iron,p(-.214,2.612,0),p(-.214,2.135,0),.028)
  ring(trim.iron,iron,f,-.214,2.151,0,.127,.019)
  rod(body.iron,iron,p(-.679,2.074,0),p(1.114,1.917,0),.034)
  for(let j=0;j<21;j++){
    const x=.056+j*.046
    trim.iron.box(0xc69b63,f,x,2.011-x*.088,.033,.011,j%5?.033:.057,.004)
  }
  rod(trim.iron,iron,p(.733,1.977,0),p(.733,1.626,0),.023)
  body.iron.post(0x705038,f.point(.733,0),1.473,1.743,.156,.074,10)
  const x=-.613
  for(const s of sides){
    for(const k of sides){
      rod(trim.wood,cord,p(x,2.072,0),p(x+s*.366,.433,k*.258),.016)
    }
    body.wood.box(pine,f,x,.409,s*.171,.816,.069,.341)
  }
  dress(f)('sack',x,.443,0,.319,1.693)
  prop(rectangle(f,x,0,.81,.688))
  onDuty(f.point(.361,.631),f.point(.713,.028),4,'tend')
  onDuty(f.point(-.662,1.133),f.point(.329,.596),3,'talk')
}

export function grainTraffic(w:YardWork){
  sail(w,store)
  grain(w,store)
  steelyard(w,turn(road,-8.311,26.95,PI+.094))
  marketCart(wagon.point(0,0),heading(wagon),2,'bundles')
  const p=road.point
  onDuty(p(-16.836,20.653),wagon.point(-.896,0),5,'stoop')
  onDuty(p(-21.694,19.259),wagon.point(3.872,0),17,'watch')
  onDuty(p(-15.251,25.489),store.point(1.421,.711),2,'tend')
  onDuty(p(-13.762,25.184),p(-15.251,25.489),9,'talk')
  const skids=turn(road,-31.781,20.912,-.248)
  barrow(skids.point(0,0),heading(skids),'cargo')
  onDuty(skids.point(-1.783,.279),skids.point(0,0),3,'stoop')
  stand(skids)('cask',.277,1.783,.821)
}

// A runner stone on edge between two cheeks. Dress the open face with
// curved furrows running out from the eye, leaving the lands between.
export function millstone({body,trim}:YardWork){
  const f=turn(road,50.571,20.931,PI-.432),p=f.pos
  const stone=body.get('honed'),r=.881
  const at=(a:number,radius:number,n:number)=>p(radius*sin(a),1.297+radius*cos(a),n)
  for(let i=0;i<48;i++){
    const a=PI*i/24,b=a+PI/24
    const dye=i%4?0xc2b495:0xb8ae96
    stone.quad(dye,at(a,r,-.184),at(a,r,.184),at(b,r,.184),at(b,r,-.184))
    stone.quad(0x736451,at(a,.145,.184),at(a,.145,-.184),at(b,.145,-.184),at(b,.145,.184))
    stone.quad(0x9d8e74,at(a,r,-.184),at(a,.145,-.184),at(b,.145,-.184),at(b,r,-.184))
    for(const [low,high,t,u] of [[.145,.527,0,.103],[.527,r,.103,.293]]){
      const offset=i%4?.012:.031
      stone.quad(dye,at(a+t,low,.184),at(a+u,high,.184),at(b+u,high,.184),at(b+t,low,.184))
      trim.stone.quad(0x776b59,at(a+t,low,.188),at(a+u,high,.188),at(a+u+offset,high,.188),at(a+t+offset,low,.188))
    }
  }
  for(const s of sides){
    const x=1.644*s
    for(const k of sides)beam(body.wood,oak,p(x,.013,k*1.316),p(x,3.892,-k*.087),.16,.192)
    beam(body.wood,pine,p(x,2.374,0),p(x*.528,3.267,0),.121,.122)
    beam(body.wood,oak,p(x,.418,-1.132),p(x,.418,1.132),.118,.119)
    beam(trim.iron,iron,p(.069*s,2.794,.214),p(.961*s,1.58,.214),.072,.081)
    beam(trim.iron,iron,p(.961*s,1.58,.214),p(.811*s,.937,.214),.087,.097)
    rod(trim.iron,iron,p(.817*s,1.023,-.163),p(.817*s,1.023,.245),.048)
    body.wood.box(oak,f,0,.149,s*.162,2.06,.269,.213)
  }
  body.wood.box(oak,f,0,3.311,0,3.933,.233,.231)
  rod(body.wood,oak,p(0,3.196,-.195),p(0,3.196,.294),.157,12)
  ring(trim.iron,iron,f,0,2.851,.216,.139,.023)
  for(const s of sides)rod(trim.iron,iron,p(s*.071,3.207,.193),p(s*.071,2.949,.211),.024)
  prop(rectangle(f,0,0,3.513,2.669))
  const put=dress(f)
  put('ladder',1.609,.029,-1.481,Math.PI,.961)
  stand(f)('waterPail',-2.156,.467,-.112)
  onDuty(f.point(-.579,1.962),f.point(.104,.181),3,'browse')
  onDuty(f.point(.811,2.096),f.point(-.743,1.587),24,'watch')
}
