import type {Frame} from '../geometry'
import {arch,archFace,bead,sides} from '../mason'
import {course,raised} from '../moulding'
import {spandrel} from '../palace/dressed'
import {recess,type Hole} from '../palace/masonry'
import {fanlight,glass,mezzanine,stateRoom} from '../windows'
import type {YardWork} from '../wing'

const ivoire=0xf2e5ce,ash=0x9b896f,sand=0xcfbfa2,frame=0x463b32
const {cos,sin,PI}=Math

// One architrave wraps the whole opening. The deep grille over a double
// door has a semicircular fan, the flanking ground floor lights a low arc.
export function archedLight({body,trim}:YardWork,f:Frame,o:Hole,id:number,rise:number,door:boolean){
  const {x,y,w,h}=o,p=f.pos,half=w/2,l=x-half,r=x+half
  const head=y+h,top=head+rise,n=-.318,round=rise>.5,sash=door?frame:ivoire
  const arc=archFace(f,x,head,half,rise),parts=round?22:14
  const border=round?.284:.194
  recess(body.stone,f,o,ash,-n+.016,true)
  for(let i=0;i<parts;i++){
    const a=PI*i/parts,b=PI*(i+1)/parts,u=arc(a,0,0),v=arc(b,0,0)
    spandrel(body.stone,sand,u,v,top)
    body.stone.quad(ash,u,v,arc(b,0,n),arc(a,0,n))
  }
  if(door){
    arch(body.stone,0xdec7a4,arc,.052,.319,-.019,.188,11)
    bead(trim.stone,0xe5d6b3,arc,.311,.128,.071,20)
  }else bead(body.stone,sand,arc,.036,-.006,border-.041,parts)
  bead(trim.stone,ivoire,arc,0,.101,.079,parts)
  bead(body.wood,sash,arc,-.091,n,.102,parts)

  const bottom=door?y+.951:y
  glass(body.panes,sash,id,p(l,bottom,n),p(l,head,n),p(r,head,n),p(r,bottom,n),stateRoom)
  glass(body.panes,sash,id+2,p(l,head,n),p(l,top,n),p(r,top,n),p(r,head,n),fanlight)
  for(const s of sides){
    const u=x+s*(half+border/2)
    raised(body.stone,sand,f,u,(y+head)/2,-.019,border+.071,h+.083,door?.212:.165,.029)
    trim.stone.box(ivoire,f,x+s*(half+.037),y+h/2,.132,.075,h,.098)
    if(door){
      body.stone.box(ash,f,u,y+.174,.103,.461,.376,.271)
      body.stone.box(sand,f,u,head,.094,.537,.131,.322)
    }
  }
  for(const t of [-1,-.5,0,.5,1]){
    const u=x+t*(half-.041),b=Math.abs(t)===.5?.036:.096
    trim.wood.box(sash,f,u,(bottom+head)/2,n+.036,b,head-bottom,.102)
  }
  for(const i of [0,1,2,3,4,5,6]){
    const v=bottom+(head-bottom)*i/6
    trim.wood.box(sash,f,x,v,n+.046,w,i===0||i===4||i===6?.084:.031,.096)
  }
  if(round){
    for(let i=1;i<8;i++){
      const a=i*PI/8
      const ray=(t:number,s:number)=>p(x+half*(t*cos(a)-.023*s*sin(a)),head+rise*(t*sin(a)+.023*s*cos(a)),n+.083)
      trim.wood.quad(sash,ray(.281,-1),ray(.957,-1),ray(.957,1),ray(.281,1))
    }
    bead(trim.wood,sash,arc,-.741,n+.057,.046,16)
  }
  if(!door){
    course(body.stone,sand,f,l-.267,r+.267,y,[[-.193,-.382],[-.182,.157],[-.126,.297],[-.049,.318],[.02,-.358]])
    trim.stone.box(ash,f,x,y-.204,.021,w+.413,.069,.271)
    return
  }
  for(const s of sides){
    const u=x+s*half/2
    raised(body.wood,frame,f,u,y+.456,n-.026,half,.993,.147,.053)
    raised(trim.wood,0x776451,f,u,y+.481,n+.113,.839,.675,.063,.052)
    raised(trim.wood,0x584637,f,u,y+.483,n+.164,.703,.537,.05,.041)
    trim.iron.box(0xc29e59,f,x+s*.121,1.493,n+.146,.054,.364,.152)
  }
  body.stone.box(0x96836e,f,x,.097,.214,2.702,.193,.814)
  body.stone.box(sand,f,x,.274,.14,2.416,.164,.587)
}

export function cellar({body,trim}:YardWork,f:Frame,o:Hole,id:number){
  const {x,y,h,w}=o,p=f.pos,n=-.253,a=x-w*.5,b=x+w*.5
  recess(body.stone,f,o,0x80715d,-n+.017)
  glass(body.panes,0xd1c4aa,id,p(a,y,n),p(a,y+h,n),p(b,y+h,n),p(b,y,n),mezzanine)
  for(let j=-5;j<=5;j++)trim.iron.box(frame,f,x+j*.157,y+h/2,-.092,.029,h,.032)
  trim.iron.box(frame,f,x,y+h/2,-.076,w,.057,.061)
  body.stone.box(ash,f,x,y-.054,.069,w+.233,.117,.231)
}
