import {type Batch,type Frame,type P} from '../geometry'
import {type Chapel} from '../latin/craft'
import {standing} from '../latin/drapery'
import {Figure,Studio} from '../latin/studio'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {outline,sphere,tongue} from '../trinity/carving'
import {high,ivoryGold} from './altar'
import {at,axis,pt,side,tau} from './site'

const oak=0x6a3924,pale=0x946043,dark=0x43281c,tin=0xe6e1d7,gilt=0xd49d47
const lower=high+9.04
function pipe(w:Chapel,x:number,n:number,y:number,r:number,foot:number,top:number){
  const b=w.body.iron,t=w.trim.iron,p=pt(x,n)
  b.post(tin,p,y,y+foot,r*.192,r,9)
  b.post(tin,p,y+foot,y+top,r,r,9)
  t.box(0x463f33,axis,x,y+foot+.04,n+r*.984,r*1.217,.079,.03)
  rod(t,0xaaa49b,at(x-r*.633,y+foot+.086,n+r),at(x+r*.649,y+foot+.086,n+r),.013,5)
}
function pipes(w:Chapel){
  const {body,trim}=w
  const p=body.wood
  const hi=lower+3.263
  p.box(dark,axis,0,lower+1.663,-9.538,2.035,3.319,.339)
  for(let i=-5;i<=5;i++){
    const u=i*.142,k=Math.abs(i/5)
    pipe(w,u,-8.868-k*.322,lower+.066,.067,.229+.493*k,3.099-.217*k*k)
  }
  for(const s of sides){
    const u=s*2.186
    p.box(oak,axis,s*.943,lower+1.681,-9.125,.216,3.349,.779)
    p.box(oak,axis,u,lower+1.032,-9.448,.914,2.147,.506)
    for(let i=0;i<9;i++){
      const k=i/8,x=s*(1.106+.076*i),h=1.996+.612*(1-k)**2
      pipe(w,x,-9.229,lower+.119,.036,.506+.159*k,h-.14)
      p.box(dark,axis,x,lower+h*.5,-9.591,.081,h,.119)
      trim.wood.box(pale,axis,x,lower+h,-9.201,.12,.246,.433)
    }
    for(let i=-3;i<=3;i++){
      const t=i/3
      for(const row of [0,1])pipe(w,u+i*.073,-8.919+t*t*.201,lower+.141+row*.953,.035,.149+t*t*.113,.887-.104*t*t)
    }
    for(const v of [u-.364,u+.364])p.box(oak,axis,v,lower+1.046,-9.05,.159,2.066,.472)
    for(const k of [.096,1.039,2.033])p.box(oak,axis,u,lower+k,-9.124,.858,.134,.528)
    const f=side(u,-9.033,1,0)
    course(trim.wood,pale,f,-.513,.513,lower+2.142,[[-.081,-.144],[-.046,.341],[.041,.404],[.118,.391],[.167,-.231]])
    for(const [a,b,y,z] of [[.096,.167,2.562,2.679],[.174,.166,2.287,2.144],[.281,.074,2.211,2.128]]){
      const f=side(s*(2.344+a),-8.966,1,0)
      outline(trim.wood,pale,f,0,lower+y,.116,a,b,.027,13)
      rod(trim.wood,pale,f.pos(0,lower+y,.108),f.pos(-s*.193,lower+2.199,.015),.044)
      sphere(trim.wood,pale,f,.047,lower+z,.131,.045,7)
    }
    for(const k of [-1,1]){
      const root=at(u+.011*k,lower+2.247,-8.893),tip=at(u+s*(.532+k*.182),lower+2.761+.247*k,-8.934)
      rod(trim.wood,pale,root,tip,.037)
      trim.wood.post(oak,pt(u+s*(.532+k*.182),-8.934),tip[1]-.061,tip[1]+.079,.039,.096,7)
    }
    tongue(trim.wood,pale,axis,0,lower,-8.896,[[s*1.016,2.937],[s*1.192,2.699],[s*1.401,2.402],
      [s*1.689,2.243],[s*2.037,2.244],[s*2.492,2.297],[s*2.789,2.438]],.063)
  }
  for(const [h,c] of [[lower+.016,oak],[hi-.113,dark],[hi,pale]]){
    course(p,c,axis,-1.198,1.198,h,[[-.11,-9.692],[-.082,-8.614],[-.032,-8.567],[.013,-8.493],[.071,-8.494],[.104,-9.668]])
  }
  p.box(oak,axis,0,lower+.031,-9.121,5.457,.093,1.051)
}
function scroll(b:Batch,f:Frame,x:number,h:number,n:number,s:number,r:number){
  const path:P[]=Array.from({length:18},(_,j)=>{
    const a=1.67+j*.514,k=(1-j/21)*r
    return [s*k*Math.cos(a),k*Math.sin(a)]
  })
  tongue(b,pale,f,x,h,n,path,r*.137)
}
function crest(w:Chapel){
  const {body,trim}=w,y=lower+3.811,n=-8.569
  for(const s of sides){
    for(let i=0;i<3;i++){
      const z=lower+.152+i*1.347
      scroll(trim.wood,axis,s*.918,z,-8.719,s,.164)
      if(i<2)scroll(trim.wood,axis,s*1.754,z-.082,-8.944,-s,.142)
    }
    for(let j=0;j<6;j++){
      const u=.117+.143*j
      scroll(trim.wood,axis,s*u,lower+3.058-.202*u*u,-8.722,s,.123)
      scroll(trim.wood,axis,s*u,lower+.11+.211*u*u,-8.668,-s,.096)
    }
    for(let j=0;j<5;j++)scroll(trim.wood,axis,s*(1.124+.141*j),lower+.298,-9.064,s,.103)
    tongue(body.wood,oak,axis,0,y,n,[[s*.064,.503],[s*.264,.611],[s*.526,.39],[s*.661,-.08],
      [s*.928,-.37],[s*1.169,-.301],[s*1.274,-.123]],.092)
    scroll(trim.wood,axis,s*.286,y+.666,n,s,.286)
    scroll(trim.wood,axis,s*.817,y-.078,n,-s,.271)
  }
  for(let i=0;i<26;i++){
    const p=(j:number)=>at(.384*Math.sin(j*tau/26),y+.384*Math.cos(j*tau/26),n)
    body.iron.tri(0x245450,at(0,y,n),p(i),p(i+1))
  }
  outline(body.iron,gilt,axis,0,y,n+.027,.381,.381,.034,26)
  for(let i=0;i<12;i++){
    const p=(r:number)=>at(r*Math.sin(tau*i/12),y+r*Math.cos(tau*i/12),n+.033)
    rod(trim.iron,ivoryGold,p(.264),p(.331),.014,4)
  }
  for(const [a,r] of [[.75,.302],[8.75/12,.211]])rod(trim.iron,ivoryGold,at(0,y,n+.043),
    at(-r*Math.sin(a*tau),y+r*Math.cos(a*tau),n+.053),.019)
}
function virtues(w:Chapel){
  const pair=new Studio()
  for(const s of sides){
    const x=s*2.886
    const f=new Figure(pair,axis,lower+.076,.701,x,-9.057,-s*.379)
    standing(f,{lean:s*.051,lead:-s,wrap:s,sash:.029,turn:.217*s,inclination:.129,beard:0,hair:'curls',
      left:[[.278,1.086,.072],[.334,1.223,.341]],right:[[-.297,1.218,.108],[-.381,1.069,.316]]})
    if(s<0){
      outline(w.fine.wood,pale,axis,x-.256,lower+1.02,-8.817,.079,.127,.014,14)
      rod(w.fine.wood,pale,at(x-.256,lower+.943,-8.816),at(x-.221,lower+.761,-8.831),.013)
    }else{
      w.trim.wood.post(pale,pt(x+.242,-8.937),lower,lower+.817,.083,.061,10)
      outline(w.trim.wood,pale,axis,x-.24,lower+.804,-8.786,.131,.153,.031,14)
    }
  }
  pair.finish(w.fine,'Frederiks · Prudentia og Constantia',0x875138)
}
export function organ(w:Chapel){
  pipes(w)
  crest(w)
  virtues(w)
}
