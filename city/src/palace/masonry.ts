import type {Batch, Frame, P} from '../geometry'
import {archFace, bead, sides, wall} from '../mason'
import {course, raised, rod} from '../moulding'
import {dress} from '../models'
import {fanlight, glass, mezzanine, stateRoom} from '../windows'
import type {YardWork} from '../wing'
import {shaft,spandrel} from './dressed'

export const mortar=0xe6d7b8, pink=0xd2a889, sandstone=0xc4b698, pale=0xe1d6be
export const ash=0x8c8275, lead=0x474644, smoke=0x303338, oak=0x52392a
export const copper=0x626b65
const {PI, sin, sqrt}=Math

export type Hole={x:number; y:number; w:number; h:number}

// Cut the face itself away behind each opening. This keeps the reveals
// in the light and shadow maps, even when the small mouldings drop out.
export function pierced(b:Batch, f:Frame, width:number, colour:number, top:number, holes:Hole[], low=-.094){
  const rows=[...new Set([low,top,...holes.flatMap(v=>[v.y,v.y+v.h])])].sort((a,b)=>a-b)
  const sorted=[...holes].sort((a,b)=>a.x-b.x)
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],z=rows[i]
    if(a<low||z>top||z-a<.0001)continue
    let x=0
    for(const v of sorted){
      if(a>=v.y+v.h || z<=v.y)continue
      wall(b,colour,f,x,v.x-v.w/2,a,z)
      x=v.x+v.w/2
    }
    wall(b,colour,f,x,width,a,z)
  }
}

export function recess(b:Batch,f:Frame,{x,y,w,h}:Hole,c:number,depth:number,open=false){
  const {pos:p}=f
  const l=x-w*.5,r=x+w*.5
  for(const a of [l,r])b.quad(c,p(a,y,0),p(a,y+h,0),p(a,y+h,-depth),p(a,y,-depth))
  if(!open)b.quad(c,p(l,y+h,0),p(r,y+h,0),p(r,y+h,-depth),p(l,y+h,-depth))
  b.quad(c,p(l,y,0),p(r,y,0),p(r,y,-depth),p(l,y,-depth))
}

export function lintel({body,trim}:YardWork,f:Frame,x:number,head:number,w:number,c:number,lower=false){
  const hw=w*.5
  const base=lower?head+.372:head+.159
  body.stone.box(c,f,x,base-.072,.057,w+.477,.152,.175)
  const left=x-hw-.229,right=x+hw+.229
  course(body.stone,c,f,left,right,base,[[-.032,.031],[-.026,.152],[.015,.198],[.067,.247],[.071,.366],[.122,.38],[.171,.429],[.223,.43],[.222,-.028]])
  trim.stone.box(ash,f,x,base+.048,.227,w+.528,.018,.051)
  if(!lower)return
  for(const s of sides){
    const u=x+s*(hw+.139)
    raised(trim.stone,c,f,u,head-.021,.011,.26,.787,.183,.034)
    trim.stone.box(c,f,u,head+.284,.149,.303,.146,.271)
    const p=(a:number,v:number)=>f.pos(u+a,base-.146-.583*v,.176+.121*Math.cos(PI*v*.815))
    for(let i=0;i<6;i++)trim.stone.quad(c,p(-.092,i/6),p(-.092,(i+1)/6),p(.092,(i+1)/6),p(.092,i/6))
  }
  for(const i of [-1,0,1]){
    const left=x+(i-.48)*.327,right=x+(i+.48)*.327
    const a=head-(i===0?.134:.058),b=head+.259
    const p=(u:number,h:number,n:number)=>f.pos(x+(u-x)*(h===a?.793:1),h,n)
    const n=i===0?.247:.196
    body.stone.quad(c,p(left,a,n),p(left,b,n),p(right,b,n),p(right,a,n))
    for(const u of [left,right])trim.stone.quad(c,p(u,a,n),p(u,b,n),p(u,b,.081),p(u,a,.081))
    trim.stone.quad(ash,p(left,a,.055),p(left,a,n),p(right,a,n),p(right,a,.055))
  }
}

export type Finish = 'lower'|'upper'|'plain'|'attic'|'pediment'
export function casement(work:YardWork,f:Frame,o:Hole,id:number,finish:Finish='plain',paint=0xddd4bc,clear=false){
  const {x,y,w,h}=o
  const {body,trim}=work
  const {pos}=f
  const l=x-w*.5,r=x+w*.5,top=y+h
  const deep=finish==='attic'?.187:.272
  const low=h<2.1
  const t=-deep+.03
  recess(body.stone,f,o,0xad9d80,deep)
  if(clear)body.get('crownGlass').quad(0xcfdad7,pos(l,y,t),pos(l,top,t),pos(r,top,t),pos(r,y,t),4,low?4:6)
  else glass(body.panes,paint,id,pos(l,y,t),pos(l,top,t),pos(r,top,t),pos(r,y,t),low?mezzanine:stateRoom)
  body.stone.box(sandstone,f,x,y-.067,.005,w+.323,.127,.416)
  const formal=finish!=='attic'
  if(formal){
    for(const s of sides){
      const u=x+s*(w*.5+.068)
      body.stone.box(pale,f,u,y+h*.5,.047,.142,h+.091,.138)
      trim.stone.box(sandstone,f,u+.057*s,y+h*.5,.124,.044,h+.132,.069)
    }
    body.stone.box(pale,f,x,top+.068,.062,w+.402,.135,.162)
    trim.stone.box(ash,f,x,y-.152,.045,w+.245,.032,.271)
  }
  if(formal&&finish!=='plain')lintel(work,f,x,top,w,pale,finish==='lower')
  if(finish==='pediment'){
    const half=w*.5+.35
    const at=(u:number,dy:number,n:number)=>pos(x+u,top+.375+dy,n)
    body.stone.tri(sandstone,at(-half,0,.098),at(0,.66,.098),at(half,0,.098))
    for(const s of sides){
      rod(body.stone,pale,at(s*half,0,.23),at(0,.66,.23),.113,5)
      rod(trim.stone,lead,at(s*half,.092,.259),at(0,.752,.259),.032,5)
    }
  }
  const b=trim.wood
  const m=low?.5:.6667
  for(const [u,thick] of [[l+.04,.08],[x,.094],[r-.04,.08]])
    b.box(paint,f,u,y+h*.5,t+.016,thick,h,.08)
  for(const v of [y+.031,y+h*m,top-.036])b.box(paint,f,x,v,t+.027,w,.076,.087)
  for(const u of [l+w*.25,l+w*.75])b.box(paint,f,u,y+h*.5,t+.021,.024,h,.036)
  if(!low)for(const j of [1,2,3,5])b.box(paint,f,x,y+h*j/6,t+.021,w,.026,.042)
}

// The daylight over a doorway or between two risalits passes through a
// half round window. Clip each diagonal glazing bar to the circle.
export function lunette(work:YardWork,f:Frame,o:Hole,id:number,colour:number,clear=false){
  const {body,trim}=work
  const {x,y,w,h}=o
  const radius=w/2, step=PI/42
  const recess=-.282, p=archFace(f,x,y,radius,h)
  for(let k=0;k<42;k++){
    const a=step*k,b=a+step
    const u=p(a,0,0),v=p(b,0,0)
    spandrel(body.stone,colour,u,v,y+h)
    body.stone.quad(0xad9d89,p(a,0,recess),p(b,0,recess),v,u)
  }
  const l=f.pos(x-radius,y,recess),a=f.pos(x-radius,y+h,recess)
  const b=f.pos(x+radius,y+h,recess),r=f.pos(x+radius,y,recess)
  if(clear)body.get('crownGlass').quad(0xbfc5ba,l,a,b,r,6,3)
  else glass(body.panes,0x686457,id,l,a,b,r,fanlight)
  bead(body.stone,sandstone,p,.015,-.017,.159,42)
  bead(trim.stone,pale,p,.137,.052,.108,38)
  bead(body.wood,0xb5ab93,p,-.126,recess,.124,39)
  for(const sign of sides){
    const gap=h>2?.742:.37
    // v = sign*u + intercept in unit-circle space.
    for(let d=-.994;d<1.414;d+=gap/radius){
      const edge=sqrt(2-d*d)
      const l=Math.max(-d,(-d-edge)/2),r=(-d+edge)/2
      if(r<=l)continue
      const end=(t:number)=>f.pos(x+sign*t*radius,y+(t+d)*h,recess+.061+sign*.012)
      rod(trim.wood,0xcac1ae,end(l),end(r),.029,5)
    }
  }
  rod(body.wood,0xbbaf96,f.pos(x-radius,y,recess+.04),f.pos(x+radius,y,recess+.04),.071,5)
}

export function plinth({body,trim}:YardWork, f:Frame,w:number,h=.879){
  body.stone.box(0x9e8e7c,f,w*.5,h*.47,.029,w,h*1.1,.12)
  course(body.stone,sandstone,f,-.12,w+.12,h,[[-.096,-.019],[-.095,.148],[-.033,.162],[.026,.157],[.115,.063],[.114,-.082]])
  const pieces=Math.ceil(w/1.94)
  for(let i=1;i<pieces;i++)trim.stone.box(ash,f,w*i/pieces,h*.51,.091,.012,h-.131,.012)
}

export function entablature({body,trim}:YardWork, f:Frame,w:number,h:number,c:number){
  const band:P[]=[[-2.615,-.036],[-2.615,.096],[-2.384,.104],[-2.361,.175],
    [-2.119,.174],[-2.019,.259],[-1.972,.338],[-1.857,.337],[-1.813,.206],
    [-.965,.217],[-.913,.303],[-.837,.301],[-.824,.39],[-.739,.427],
    [-.427,.427],[-.421,.856],[-.297,.881],[-.276,.931],[-.227,.961],
    [-.202,.934],[-.141,.963],[-.063,1.121],[.037,1.113],[.048,-.155]]
  course(body.stone,c,f,-.14,w+.14,h,band.slice(0,14))
  course(body.stone,c,f,-.43,w+.43,h,band.slice(13,17))
  course(body.stone,c,f,-.98,w+.98,h,band.slice(16))
  body.stone.box(0x847361,f,w*.5,h-.722,.378,w+.554,.218,.204)
  body.stone.box(lead,f,w*.5,h+.056,.39,w+2.357,.07,1.547)
  const count=Math.round(w/.758)
  for(let i=0;i<count;i++){
    const u=w*(i+.48)/count
    trim.stone.box(c,f,u,h-.577,.549,.306,.316,.436)
    trim.stone.box(pale,f,u,h-.456,.551,.349,.089,.509)
  }
}

export function pediment(work:YardWork,f:Frame,x:number,h:number,width:number,rise:number,depth:number,c:number){
  const {body,trim}=work
  const a=width*.5
  const p=(u:number,y:number,n:number)=>f.pos(x+u,h+y,n)
  body.stone.tri(c,p(-a,0,0),p(0,rise,0),p(a,0,0))
  course(body.stone,c,f,x-a-.05,x+a+.05,h,[[-.151,-.123],[-.151,.253],[-.035,.371],[.055,.401],[.127,.412],[.124,-.112]])
  for(const s of sides){
    const k=a*s
    body.stone.quad(c,p(k,0,0),p(k,0,-depth),p(0,rise,-depth),p(0,rise,0))
    const panel=body.get('sheet')
    panel.quad(copper,p(k*1.061,.177,rise*.23),p(0,rise+.208,rise*.23),
      p(0,rise+.208,-depth-.073),p(k*1.061,.177,-depth-.073),a,depth)
    for(const [dh,dd,r] of [[-.015,.132,.093],[.079,.224,.117],[.231,.305,.092]]){
      const batch=r>.1?body:trim
      rod(batch.stone,pale,p(k*1.045,dh-.09,dd),p(0,rise+dh,dd),r,5)
    }
  }
}

// The porch has plain shafts with a slight swelling. The column heads
// use the carved Ionic model shared with the Ved Stranden houses.
export function column(work:YardWork,f:Frame,x:number,n:number,bottom:number,top:number,r:number,c:number,dressed=false){
  const {body,trim}=work
  const k=r/.393
  const plinth=2.52*r,origin=f.point(x,n)
  const neck=top-.563*k
  body.stone.box(pale,f,x,bottom+.093*k,n,plinth,.186*k,plinth)
  const levels=[[.182,.455],[.209,.482],[.241,.493],[.273,.478],[.304,.427],[.342,.414],[.368,.391],
    [.401,.416],[.43,.451],[.45,.446],[.516,.394]]
  if(dressed)shaft(trim.stone,c,origin,levels.map(([h,a])=>[bottom+h*k,a*k]),32)
  else for(let i=1;i<levels.length;i++){
    const [y,a]=levels[i-1],[t,b]=levels[i]
    trim.stone.post(c,origin,bottom+y*k,bottom+t*k,a*k,b*k,32)
  }
  const low=bottom+.509*k
  body.stone.post(sandstone,origin,bottom+.177*k,low,.419*k,.389*k,24)
  const profile=(s:number)=>r*(1-.149*s+.03*sin(PI*s))
  if(dressed)shaft(body.stone,c,origin,Array.from({length:8},(_,j)=>[low+(neck-low)*j/7,profile(j/7)]),44)
  else for(let j=0;j<7;j++){
    const a=j/7,b=(j+1)/7
    body.stone.post(c,origin,low+(neck-low)*a,low+(neck-low)*b,profile(a),profile(b),44)
  }
  body.stone.post(c,origin,neck-.008,top,.334*k,.437*k,28)
  body.stone.box(c,f,x,top-.082*k,n,.954*k,.162*k,1.004*k)
  dress(f)('ionic',x,neck,n,0,k)
}

// Narrow bevels catch the side light. Skip openings so neither the
// bedding joint nor the lit arris floats across a window reveal.
export function beds({trim}:YardWork,f:Frame,width:number,cuts:Hole[],low:number,pitch:number,rows:number){
  const recesses=[...cuts].sort((a,b)=>a.x-a.w/2-(b.x-b.w/2))
  for(let i=0;i<rows;i++){
    const y=low+i*pitch
    const segment=(l:number,r:number)=>{
      if(r<=l+.003)return
      const {pos:p}=f
      trim.stone.quad(0x887662,p(l,y-.012,.019),p(l,y+.018,.019),p(r,y+.018,.019),p(r,y-.012,.019))
      trim.stone.quad(0xe0c7ab,p(l,y-.041,.001),p(l,y-.012,.02),p(r,y-.012,.02),p(r,y-.041,.001))
    }
    let from=0
    for(const o of recesses){
      if(y<o.y-.04||y>o.y+o.h+.04)continue
      segment(from,o.x-o.w/2)
      from=Math.max(from,o.x+o.w/2)
    }
    segment(from,width)
  }
}
