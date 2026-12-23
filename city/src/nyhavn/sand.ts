import {marketCart} from '../farm'
import {along,random,type Frame} from '../geometry'
import {iron} from '../holmen/stonework'
import {onDuty,pine,tar} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {quay as g} from './fronts'

const {sin,cos,PI}=Math
const edge=along(g(1.75,-30.63),g(0,0))
const larch=0x9b7856,pitch=0x554435

function pile({body}:YardWork,f:Frame,x:number,y:number,n:number,w:number,depth:number,high:number){
  const at=(i:number,j:number)=>{
    const a=PI*i/11,t=j/7
    const radius=(1+.083*cos(3*a+x)+.069*sin(7*a+n))*(1-t*t)
    const h=high*(t*(1+.067*cos(4*a+x)*radius)-.084)
    return f.pos(x+radius*w*cos(a)+.11*t*w,y+h,n+radius*depth*sin(a)-.101*t*depth)
  }
  for(let j=0;j<7;j++)for(let i=0;i<22;i++){
    const a=at(i,j),b=at(i+1,j),c=at(i,j+1),d=at(i+1,j+1)
    body.stone.tri(0xe4cfa1,a,b,c,[i*.069,j*.06],[(i+1)*.069,j*.06],[i*.069,(j+1)*.06])
    if(j<6)body.stone.tri(0xe4cfa1,b,d,c,[(i+1)*.069,j*.06],[(i+1)*.069,(j+1)*.06],[i*.069,(j+1)*.06])
  }
}

// Sand was bought for scrubbing wooden floors. A low retaining wall and a
// raised cabin at one end follow a view reproduced in København før og nu.
function sandBox(work:YardWork,x:number,dir:number,colour:number){
  const {body,trim}=work,rand=random(Math.round(x*1981))
  const f=edge,p=f.pos,span=8.643
  const side=x+dir*2.52,low=.835,head=2.761,top=3.724
  const reach=2.356,mid=1.327
  const shade=()=>[tar,larch,pitch,pine,0x92745a][Math.floor(rand()*5)]
  prop(rectangle(f,x,mid,span,2.127))
  groundContact(f.point(x,mid),Math.atan2(f.dz,f.dx),span,2.446,.728)
  body.wood.box(tar,f,x,.356,mid,span-.071,.831,2.011)
  for(const s of sides){
    const n=mid+s*(reach-mid)
    for(let i=0;i<5;i++){
      const y=.077+i*.168
      beam(body.wood,shade(),p(x-span*.5,y,n),p(x+span*.5,y,n),.091,.161,.008)
    }
    for(let j=0;j<=5;j++){
      const u=x+span*(j*.2-.5)
      beam(body.wood,pitch,p(u,-.033,n+s*.064),p(u,.919,n+s*.064),.136,.119,.012,f)
      for(const h of [.147,.628])rod(trim.iron,iron,p(u,h,n+s*.112),p(u,h,n+s*.151),.021)
    }
    const a=side+s*1.323
    for(let i=0;i<14;i++){
      const v=.351+i*.148
      beam(body.wood,colour,p(a,low,v),p(a,head,v),.15,.095,.005,f)
    }
    const b=side+s*1.558
    body.wood.quad(colour,p(b,head-.037,.04),p(side,top,.04),p(side,top,2.619),p(b,head-.037,2.619),.712,1.21)
    for(let i=0;i<12;i++){
      const u=(i+.5)/12
      const t=side+(b-side)*u,y=top-1.003*u+.023
      beam(body.wood,dir>0?shade():pitch,p(t,y,.02),p(t,y,2.633),.128,.074,.009)
    }
    for(const z of [.273,reach+.013]){
      const n=z>.7?z+.028:z-.047
      body.wood.tri(colour,p(a,head,n),p(side,top,n),p(side,head,n))
      beam(body.wood,0xb0936c,p(b,head-.019,z),p(side,top+.033,z),.133,.118)
      beam(body.wood,colour,p(a,low,z),p(a,head,z),.162,.166,.012,f)
      for(let j=0;j<8;j++){
        const u=(j+.5)*.167
        if(u<.545&&z>.7)continue
        beam(body.wood,j%3===0?0x89664b:colour,p(side+s*u,low,z),p(side+s*u,head,z),.099,.171,.007,f)
      }
    }
  }
  // An open plank door has a dark recess and bright worn threshold.
  const jamb=side-dir*.564
  for(let i=0;i<6;i++)body.wood.box(0x3e483c,f,jamb-dir*(i+.5)*.167,1.751,reach+.152,.163,1.764,.073)
  for(const h of [1.124,2.369]){
    beam(trim.wood,0x535846,p(jamb,h,reach+.204),p(jamb-dir*.977,h,reach+.204),.064,.108)
    trim.iron.box(iron,f,jamb-dir*.219,h,reach+.242,.543,.089,.028)
  }
  body.wood.box(0x261d17,f,side,1.778,1.916,1.476,1.892,.105)
  body.wood.box(0x392919,f,side,2.719,reach,2.804,.153,.127)
  beam(body.wood,larch,p(side-.657,low,reach+.282),p(side+.657,low,reach+.282),.578,.091)
  for(const s of sides){
    const u=side+s*.557
    body.wood.box(pitch,f,u,1.743,reach+.047,.118,1.861,.21)
    body.wood.box(0x483a2d,f,u,1.744,reach-.219,.084,1.851,.582)
    beam(body.wood,tar,p(u,low,reach+.207),p(u,.085,reach+1.273),.101,.152)
  }
  for(let i=0;i<4;i++){
    const n=reach+.491+.228*i,y=low*(1-(i+1)*.2)
    beam(body.wood,i%2?pine:larch,p(side-.681,y,n),p(side+.681,y,n),.271,.071,.008)
  }
  prop(rectangle(f,side,reach+.751,1.291,1.254))
  body.stone.box(0xc9ae87,f,x-dir*.878,.784,mid,5.171,.068,1.976)
  for(let i=0;i<4;i++)pile(work,f,x+dir*(.314-i*1.179),.821,mid,1.113,.908,.422+rand()*.291)
  const put=dress(f)
  put('pail',x-dir*3.858,.814,mid+.655,dir*.314)
  put('lantern',side+.974*dir,2.097,reach+.134,.491,.706)
  const q=x-dir*1.613
  const a=p(q,1.028,mid+.34),b=p(q+.427,2.117,mid+.277)
  rod(body.wood,pine,a,b,.027)
  beam(trim.wood,pine,p(q+.287,2.161,mid+.277),p(q+.551,2.036,mid+.277),.058,.061)
}

// These short timber steps face the open stretch between the two sand bins.
// Their landing and the skiffs stay outside the player's walking surface.
function steps({body,trim}:YardWork){
  const f=edge,p=f.pos,x=13.273,w=1.002
  for(let i=0;i<5;i++){
    const n=-(.178+i*.213),h=-.079-i*.161
    beam(body.wood,i%2?pine:larch,p(x-w,h,n),p(x+w,h,n),.269,.097)
  }
  for(let i=0;i<4;i++){
    const n=-(1.26+i*.216)
    beam(body.wood,pine,p(x-w-.163,-.891,n),p(x+w+.163,-.891,n),.211,.113)
  }
  for(const s of sides){
    const u=x+w*s
    beam(body.wood,tar,p(u,-.062,.026),p(u,-.983,-1.341),.149,.192)
    beam(body.wood,tar,p(u,-.998,-1.183),p(u,-.998,-2.047),.261,.237)
    for(const n of [-.198,-1.879]){
      const y=n<-.5?-.303:.931
      beam(body.wood,pitch,p(u,-1.669,n),p(u,y,n),.155,.162,.015,f)
      trim.iron.box(iron,f,u,y-.069,n,.179,.061,.179)
    }
    rod(body.wood,pine,p(u,.866,-.149),p(u,-.107,-1.398),.058)
    beam(body.wood,pitch,p(u,-1.529,-1.363),p(u,-.116,-1.363),.132,.124,.013,f)
  }
}

export function sandMarket(work:YardWork){
  steps(work)
  sandBox(work,6.859,-1,0x786456)
  sandBox(work,24.037,1,0x854639)
  const at=edge.point,set=stand(edge)
  marketCart(at(7.337,7.811),Math.atan2(edge.dz,edge.dx)-.147,3,'tubs')
  onDuty(at(7.364,6.478),at(7.511,5.553),3,'talk')
  onDuty(at(7.547,5.448),at(7.364,6.478),8,'watch')
  onDuty(at(10.941,6.047),at(10.414,7.237),3,'tend')
  set('tub',7.774,2.968,.081,1.257)
  set('pail',8.628,2.914,.037)
  onDuty(at(8.367,3.717),at(7.826,2.941),11,'stoop')
  onDuty(at(23.694,3.097),at(23.713,2.296),3,'browse')
  set('sack',22.573,2.977,1.067)
  onDuty(at(21.241,3.173),at(21.819,1.137),7,'wait')
  onDuty(at(18.053,1.101),at(16.527,.982),4,'talk')
  onDuty(at(16.841,.962),at(18.157,1.106),5,'watch')
}
