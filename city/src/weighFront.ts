import {bond} from './ashlar'
import {along,dist,type Frame} from './geometry'
import {legend,sides} from './mason'
import {dress} from './models'
import {course,raised,rod} from './moulding'
import {compound} from './quayPlan'
import {ring} from './timbers'
import {fanlight,glass} from './windows'
import type {YardWork} from './wing'

const ivory=0xefe6ce,lead=0x56574c,iron=0x3e382f,green=0x324d45,gilt=0xd4a151

// The broad, curved hoods in Neubourg's 1840 plate. Carry the lead
// back to the tile slope and turn the front edge down over the timber.
function hood({body,trim}:YardWork,f:Frame,x:number){
  const at=(i:number,dy:number,n?:number)=>{
    const t=i/8-1,y=10.461-.617*t*t+dy
    return f.pos(x+t*.951,y,n??.331-(y-7.894)*3.006/3.461)
  }
  for(let i=0;i<16;i++){
    body.iron.quad(lead,at(i,0,-.074),at(i,0),at(i+1,0),at(i+1,0,-.074))
    body.wood.quad(green,at(i,-.121,-.086),at(i,0,-.086),at(i+1,0,-.086),at(i+1,-.121,-.086))
    body.wood.tri(0x756d59,f.pos(x,9.792,-.147),at(i,-.018,-.147),at(i+1,-.018,-.147))
    rod(trim.wood,0xd3c39f,at(i,-.096,-.071),at(i+1,-.096,-.071),.026,5)
  }
  for(const s of sides){
    body.wood.box(ivory,f,x+s*.544,9.217,-.343,.093,1.103,.104)
    body.wood.box(green,f,x+s*.681,9.243,-.365,.154,1.184,.143)
    trim.wood.box(ivory,f,x+s*.243,9.213,-.379,.023,1.008,.043)
  }
  body.wood.box(ivory,f,x,9.213,-.377,.054,1.019,.051)
  for(const y of [8.994,9.355])body.wood.box(ivory,f,x,y,-.365,1.069,.038,.049)
  body.wood.box(ivory,f,x,8.678,-.343,1.261,.096,.217)
  body.wood.box(ivory,f,x,9.735,-.337,1.232,.101,.146)
}

// A pale, unevenly lowered linen shade sits behind the meeting rails.
function shade({body,trim}:YardWork,f:Frame,x:number,low:number,high:number,hem:number){
  const fold=(u:number,y:number)=>f.pos(x+u,y,-.084+.009*Math.sin(52*u))
  for(let i=0;i<12;i++){
    const a=(i-6)*.093,b=a+.093
    body.get('chips').quad(0xdacdb0,fold(a,hem),fold(a,high),fold(b,high),fold(b,hem))
  }
  trim.wood.box(0xb29871,f,x,hem,-.078,1.122,.046,.026)
  for(const u of [-.565,0,.565])body.wood.box(ivory,f,x+u,(high+low)*.5,-.043,.061,high-low,.052)
  for(const t of [.342,.659,.983])body.wood.box(ivory,f,x,low+(high-low)*t,-.036,1.16,t===.342?.027:.068,.048)
}

function openLight({body,trim}:YardWork,f:Frame,x:number,s:number,angle:number){
  const u=x+s*.56,base=2.139,head=3.123
  const leaf=along(f.point(u,-.047),f.point(u-s*Math.cos(angle),Math.sin(angle)-.047))
  const p=leaf.pos
  const l=Math.min(x,u),r=Math.max(x,u)
  glass(body.panes,ivory,827+s,f.pos(l,base,-.071),f.pos(l,head,-.071),
    f.pos(r,head,-.071),f.pos(r,base,-.071),fanlight)
  body.get('crownGlass').quad(0xc9d2cc,p(0,base,0),p(0,head,0),p(.535,head,0),p(.535,base,0),1,2)
  for(const d of [0,.535])body.wood.box(ivory,leaf,d,(base+head)*.5,0,.053,head-base,.059)
  for(const y of [base,(base+head)*.5,head])body.wood.box(ivory,leaf,.267,y,0,.575,y===head||y===base?.064:.031,.058)
  rod(trim.iron,iron,p(.399,base,0),f.pos(u-s*.19,2.025,.088),.009,5)
}

// A conjectural gilt anchor on a projecting iron bracket. The old
// Pram-Contoir was already described as former on the c. 1839 plan.
function anchorSign({body,trim}:YardWork,f:Frame){
  const p=(x:number,y:number,n=0)=>f.pos(x,y,n-.87)
  body.iron.box(iron,f,-.04,3.994,-.87,.089,.924,.134)
  rod(body.iron,iron,p(0,4.35),p(-1.713,4.35),.043)
  rod(body.iron,iron,p(0,3.644),p(-.836,4.35),.032)
  ring(trim.iron,iron,f,-.29,4.151,-.87,.177,.019)
  const x=-1.071,y=3.414
  for(const s of sides){
    rod(body.iron,iron,p(x+s*.321,4.352),p(x+s*.321,3.795),.022)
    ring(trim.iron,iron,f,x+s*.321,3.841,-.87,.062,.015)
  }
  // Two painted faces share one solid rim, readable from both approaches.
  const point=(i:number,r:number,n:number)=>p(x+r*Math.sin(i*Math.PI/12),y+r*Math.cos(i*Math.PI/12),n)
  for(let i=0;i<24;i++){
    body.wood.quad(0x695030,point(i,.569,-.055),point(i,.569,.055),point(i+1,.569,.055),point(i+1,.569,-.055))
    for(const s of sides){
      const a=.055*s
      body.wood.tri(green,p(x,y,a),point(i,.526,a),point(i+1,.526,a))
      body.wood.quad(gilt,point(i,.526,a),point(i,.569,a),point(i+1,.569,a),point(i+1,.526,a))
    }
  }
  for(const s of sides){
    const q=(u:number,h:number)=>p(x+u,y+h,s*.079)
    ring(body.wood,gilt,f,x,y+.327,-.87+s*.079,.076,.022,0,10)
    rod(body.wood,gilt,q(0,.27),q(0,-.351),.041)
    rod(body.wood,gilt,q(-.221,.16),q(.221,.16),.037)
    for(const d of sides){
      rod(body.wood,gilt,q(0,-.351),q(.217*d,-.269),.037)
      rod(body.wood,gilt,q(.217*d,-.269),q(.321*d,-.112),.034)
      body.wood.tri(gilt,q(.188*d,-.124),q(.342*d,-.041),q(.367*d,-.226))
    }
  }
}

export function weighFront(w:YardWork){
  const {body,trim}=w
  const [a,b,,d]=compound.office,f=along(a,b),width=dist(a,b)
  const north=along(d,a),depth=dist(d,a)
  const bay=(i:number)=>width*(i+.5)/5
  const door=bay(3)
  const holes=[0,1,2,4].map(i=>({x:bay(i),w:1.101,y:.224,top:1.243}))
  const granite=[0x948571,0x9f907c,0xa69881,0xa3937d]
  bond(trim.stone,f,0,width,0,1.47,5,granite,holes,.057)
  bond(trim.stone,north,0,depth,0,1.47,5,granite,
    [.25,.75].map(t=>({x:t*depth,w:1.101,y:.224,top:1.243})),.057)
  course(body.stone,0x998266,f,0,width,1.473,[[0,-.02],[0,.124],[.059,.159],[.096,.088]])
  course(body.stone,0xcbb291,f,0,width,4.404,[[-.079,.004],[-.052,.119],[.006,.17],[.065,.169],[.089,0]])
  for(const face of [f,north]){
    const length=face===f?width:depth
    course(body.wood,lead,face,-.336,length+.336,7.828,[[-.157,.126],[-.117,.326],[-.083,.436],[.018,.447],[.052,.369],[.049,.307]])
  }
  for(const s of sides){
    const edge=s<0?.153:width-.144
    for(const y of [.27,1.475,4.36,6.192,7.563])body.iron.post(lead,f.point(edge,.121),y,y+.105,.074)
    body.iron.post(lead,f.point(edge,.19),7.449,7.76,.062,.149)
    rod(trim.iron,lead,f.pos(edge,.32,.121),f.pos(edge,.177,.309),.063)
    for(let i=0;i<5;i++){
      raised(body.stone,i%2?0xc4ad8b:0xd9c5a5,f,door+s*.724,1.604+i*.342,.024,i%2?.307:.393,.321,.171,.026)
    }
  }
  for(let i=0;i<5;i++){
    const x=bay(i)
    for(const top of [3.73,7.208]){
      if(i===3&&top===3.73)continue
      course(body.stone,0xc7ae8a,f,x-.704,x+.704,top,[[.008,0],[.008,.081],[.102,.099],[.138,-.008]])
      for(const s of sides)trim.stone.box(0xdac6a6,f,x+s*.653,top-.074,.049,.097,.192,.141)
    }
    if(i===3)continue
    for(const k of [-1,0,1])trim.iron.box(iron,f,x+.257*k,.731,.016,.026,1.016,.031)
    trim.iron.box(iron,f,x,.713,.033,1.103,.039,.037)
  }
  for(const t of [.31,.69])hood(w,f,width*t)
  hood(w,north,depth*.5)
  shade(w,f,bay(0),5.193,7.208,5.384)
  shade(w,f,bay(1),5.193,7.208,5.217)
  shade(w,f,bay(1),2.031,3.73,2.426)
  openLight(w,f,bay(2),-1,2.201)
  openLight(w,f,bay(2),1,1.959)
  openLight(w,f,bay(4),-1,2.12)
  // Plot 55 is documented in KBM 3828, §3.3.4.3. The shop board and
  // its wording interpret the later mention of a publican here.
  legend(body,f,door,4.072,.165,2.944,.426,['ØL  ·  BRÆNDEVIIN'])
  for(const s of sides)body.wood.box(green,f,door,4.072+s*.243,.118,3.126,.074,.211)
  dress(f)('oil',door+1.018,3.515,.031,0,.88)
  anchorSign(w,f)
}
