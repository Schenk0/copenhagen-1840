import type {Group} from 'three'
import {box,turn} from '../faelled/site'
import {dray,floor,iron,oak,pile,rail,split,stand,tar,tether,type Yard} from '../faelled/yard'
import {contact} from '../gammelholm/timber'
import {Batch,random,type Frame,type P,type V} from '../geometry'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {straw,thatch} from '../udenfor/rural'
import {overheadGate,prop} from '../world'
import {waysideYards} from './waysidePlan'

// The load swells out over the sides and tapers at both ends. Two
// bindings press into the surface, just inside the corner stakes.
function load(w:Yard,f:Frame,b:Batch){
  const y=floor(f),p=f.pos,next=random(105),ends=w.trim.get('chips')
  const point=(x:number,t:number,extra=0)=>{
    const c=Math.cos(t),s=Math.sin(t)
    const rope=.091*Math.exp(-52*(Math.abs(x)-.908)**2)
    const fringe=.029*Math.sin(9*x+2*t)+.024*Math.sin(7*t-4*x)
    const r=(1-rope+fringe)*Math.max(0,1-(x/1.816)**6)**.386+extra
    return p(x,y+1.588+(s>0?1.197:.557)*s*r+.061*Math.cos(4*x),1.061*c*r)
  }
  const rows=Array.from({length:25},(_,i)=>Array.from({length:16},(_,j)=>
    point((i-12)*1.816/12,j*Math.PI/8)))
  // Keep the stalks aligned across the ends, where the surface closes.
  const end=([x,h,z]:V):P=>[((x-f.x)*f.dz-(z-f.z)*f.dx)*.913,h*.869]
  for(let i=0;i<24;i++)for(let j=0;j<16;j++){
    const a=rows[i],b1=rows[i+1],k=(j+1)%16
    const col=j<9?0xf9dc94:0xe9c17b
    if(!i)b.tri(col,a[j],b1[k],b1[j],end(a[j]),end(b1[k]),end(b1[j]))
    else if(i===23)b.tri(col,a[j],a[k],b1[j],end(a[j]),end(a[k]),end(b1[j]))
    else b.quad(col,a[j],a[k],b1[k],b1[j],.188,.286)
  }
  for(let j=0;j<544;j++){
    const x=(next()-.5)*3.619,t=next()*5.086-.987
    const a=point(x,t),c=point(x,t,.028)
    const [u,h,n]=point(x,t,.048+next()*.098)
    ends.tri(next()<.5?0xc79950:0xe2c37b,a,c,[u+.362*next()-.18,h-.146*next(),n])
  }
  for(const s of sides){
    for(const x of [-1.219,-.167,1.203])
      rod(w.body.wood,oak,p(x,y+.951,s*.632),p(x,y+2.251,s*1.058),.044)
    const x=s*.908,rope=(i:number)=>point(x,i*Math.PI/12,.014)
    for(let i=-2;i<14;i++)rod(w.body.wood,0x765633,rope(i),rope(i+1),.019,5)
    for(const t of sides)rod(w.body.wood,tar,rope(t<0?14:-2),p(x,y+.838,t*.677),.019,5)
  }
}

// A loose mow fills the left bay almost up to the tie beam. The
// depression in the front edge is where the carter forks down a load.
function mow(w:Yard,f:Frame,b:Batch){
  const y=floor(f),ends=w.trim.get('chips'),next=random(106)
  const width=[.937,1,1.036,.944,.793],height=[-.088,.445,1.767,2.273,2.736]
  const crest=f.pos(0,y+3.187,0)
  const at=(i:number,j:number)=>{
    const a=i*Math.PI/14
    const r=width[j]*(1+.033*Math.sin(a*7+j))
    const x=1.844*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.61
    const n=2.635*Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.61
    const reach=1-.225*Math.exp(-((x-.51)**2))*Math.max(0,n*.379)
    return f.pos(x*r,y+height[j]*(.712+.288*reach)+.095*Math.sin(a*5)*r,n*r*reach)
  }
  for(let i=0;i<28;i++)for(let j=0;j<5;j++){
    const a=at(i,j),k=at(i+1,j)
    const c=j<2?0xd9b772:0xf7de9a
    if(j===4)b.tri(c,a,k,crest,[0,0],[.5,0],[.26,1.4])
    else b.quad(c,a,k,at(i+1,j+1),at(i,j+1),.491,.724)
    if(j&&i<14)for(let l=0;l<4;l++){
      const u=next(),x=a[0]+u*(k[0]-a[0]),z=a[2]+u*(k[2]-a[2])
      ends.tri(0xdac182,[x,a[1],z],[x+.013,a[1]+.029,z],[x+.237*next(),a[1]-.183,z-.097])
    }
  }
  contact(f,0,0,4.52,5.24)
  prop(box(f,0,-.099,3.662,4.953))
}

function hayloft(w:Yard,fodder:Batch){
  const {f,w:width,d}=waysideYards[0]
  const {body,trim}=w,b=body.wood,y=floor(f),eave=y+3.423
  const span=width/2,edge=d/2,p=f.pos
  thatch(w,f,span,edge,eave,2.347)
  for(const u of [-span,0,span]){
    b.box(tar,f,u,eave-.348,0,.187,.219,2*edge+.692)
    for(const s of sides){
      const n=edge*s
      b.box(tar,f,u,y+1.542,n,.214,3.318,.211)
      body.stone.box(0x88765e,f,u,y+.086,n,.321,.359,.317)
      beam(b,oak,p(u,eave-1.11,n),p(u,eave-.323,n-.782*s),.16,.159,0)
      for(const d of sides)if(Math.abs(u+d)<span)
        beam(b,oak,p(u,eave-1.011,n),p(u+d*.761,eave-.397,n),.125,.129,0)
      if(s>0)prop(box(f,u,n,.25,.25))
    }
  }
  for(const s of sides){
    b.box(tar,f,0,eave-.342,edge*s,2*span+.326,.199,.241)
    b.box(oak,f,span*s,y+1.461,0,.143,3.102,2*edge)
    prop(box(f,s*span,0,.19,2*edge))
  }
  for(let j=0;j<15;j++){
    const h=y+.031+j*.21
    b.box(j%3?oak:0x7d5433,f,0,h,-edge,2*span,.205,.135)
  }
  prop(box(f,0,-edge,2*span+.204,.219))
  overheadGate(box(f,0,0,span*2,edge*2),eave-.447)
  const side=-span-.098
  for(const n of [-1.617,0,1.617]){
    b.box(tar,f,side,y+1.411,n,.131,3.051,.139)
    if(n)beam(b,oak,p(side,y+.24,n),p(side,y+2.909,0),.097,.151,0)
  }
  for(const h of [.194,1.46,2.788])b.box(tar,f,side,y+h,0,.113,.155,2*edge)
  b.box(0x263528,f,side,eave+.49,0,.087,1.106,1.234)
  for(const s of sides){
    b.box(0x4c5844,f,side-.014,eave+.49,s*.643,.089,1.189,.109)
    b.box(oak,f,side-.029,eave+.49+s*.578,0,.123,.119,1.426)
    trim.wood.box(0x46523d,f,side-.077,eave+.49,s*.291,.056,1.071,.568)
    for(const t of sides)
      trim.iron.box(iron,f,side-.124,eave+.49+t*.349,s*.395,.041,.046,.404)
  }
  mow(w,turn(f,-span*.5,.249),fodder)
  // The fork and the ladder stand just inside the open bay.
  const g=turn(f,.586,1.976)
  const t=floor(g),r=g.pos
  rod(b,split,r(0,t+.421,0),r(-.471,t+2.53,.751),.036)
  for(const s of [-1,0,1])
    rod(trim.iron,iron,r(0,t+.447,0),r(s*.184,t+.031,-.171),.014)
  pile(f,'ladder',2.146,-1.813,.139,1.731)
  for(const [x,n] of [[3.31,.619],[3.57,1.158],[3.231,1.692],[2.748,1.201]])
    pile(f,'sack',x,n,n*3,1.427)
}

export function fodderYard(w:Yard,parent:Group,f:Frame){
  const fodder=new Batch(),dry=straw.clone()
  dry.color.setRGB(1.822,1.631,1.423)
  hayloft(w,fodder)
  const cart=turn(f,-10.947,4.297,.421)
  dray(w,cart,'field')
  // The loose shafts rest across the two short support posts.
  w.body.wood.box(oak,cart,3.616,floor(cart)+.774,0,.129,.124,1.253)
  load(w,cart,fodder)
  fodder.mesh(w.body.group,dry)
  stand(cart,-.29,1.492,-.463,.607,4,'tend')
  rail(w,f.point(-19.625,-3.38),f.point(-19.625,5.398))
  rail(w,f.point(-19.625,-3.38),f.point(-17.54,-3.38))
  tether(parent,f,-17.811,4.106,Math.PI-.091,3)
  stand(f,-18.54,5.191,-18.982,4.073,1,'tend')
  const tally=turn(f,-4.653,4.175,-.087)
  const h=pile(tally,'table',0,0)+.798
  const put=dress(tally)
  put('balance',-.213,h,0)
  put('ledger',.274,h,.081,.178)
  pile(tally,'barrelBasket',-1.238,.148)
  pile(tally,'sack',-1.349,.644,-.286,1.202)
  stand(tally,.212,1.001,-.034,0,7,'tend')
  stand(tally,1.197,.529,.239,.648,6,'talk')
  rail(w,f.point(8.783,-3.414),f.point(8.783,5.523),'hurdle')
  rail(w,f.point(8.783,5.523),f.point(4.541,5.523),'hurdle')
}
