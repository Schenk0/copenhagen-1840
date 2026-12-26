import {type Frame,random} from '../geometry'
import {elevation,rows,tar,teal} from '../holmen/yard/exterior'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {face,type House} from '../holmen/yard/plan'
import {MarketCloth} from '../marketCloth'
import {arch,archFace,legend,sides,wall} from '../mason'
import {rod} from '../moulding'
import {pediment} from '../palace/masonry'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {gold,sphere,turnings} from '../trinity/carving'
import {crown} from '../trinity/relief'
import type {YardWork} from '../wing'
import {arsenal,at,barracks,boats,eastTack,frameHouse,hammer,lockers,lofts,lumber,mat,
  material,northStore,offices,park,pavilion,platform,roofs,school,sheds,smithy,split,splitRear,tack,watch,wings,workshop} from './site'

const yellow=0xdeb977,ochre=0xc59357,wash=0xe6d4ac,red=0x9e472d
const pale=0xe9dabc,bronze=0x715031,putty=0xc7b99d,brick=0xb27146

// The two ranges of nineteen bays had already lost their dormers.
// The sculpted royal gate stands across the narrow break in the middle.
export function ordnance(w:YardWork){
  const {body,trim}=w
  for(const h of arsenal){
    const top=7.923
    for(let i=0;i<4;i++){
      const side=face(h,i)
      const n=i%2?3:19
      const lights=rows(side.w,n,[[1.192,1.996],[5.043,1.938]],1.536)
      if(n===19)for(const j of [1,5,9,13,17]){
        lights[j]={x:lights[j].x,y:.066,h:3.021,w:2.556,type:'hatch',tone:0x555343}
      }
      elevation(w,side.f,side.w,{paint:yellow,eave:top,base:.486,sash:0xbcb69e,drain:true},lights)
      body.stone.box(putty,side.f,side.w/2,4.07,.053,side.w,.191,.184)
      if(n===3)continue
      for(let j=0;j<=n;j++)body.stone.box(j%5?yellow:0xe1c38a,side.f,j*side.w/n,3.966,.044,.393,7.156,.128)
    }
    pitched(body,h.p,top,5.439,red)
  }
  for(const h of wings)warehouse(w,h,{bays:9,hatches:[2,6],eave:5.692,rise:5.27,paint:0xcfa45e,tile:0xa35539,ends:true,plaster:true})
  const b=2.384
  const head=archFace(park,0,3.322,b,1.557)
  arch(body.stone,putty,head,0,.373,.312,.264,19)
  arch(body.stone,pale,head,.367,.115,.352,.297,19)
  body.stone.box(pale,park,0,5.384,0,10.33,1.1,.894)
  for(const d of sides){
    body.get('render').box(yellow,park,d*(b+5.109)*.5,2.52,0,5.109-b,5.17,.943)
    for(const x of [2.763,4.374]){
      body.stone.box(putty,park,d*x,2.837,.554,.501,5.731,.347)
      for(let j=0;j<11;j++)trim.stone.box(pale,park,d*x,.333+j*.441,.741,.575,.416,.157)
      body.stone.box(pale,park,d*x,.254,.5,.844,.522,.791)
    }
    for(let j=0;j<9;j++){
      const x=(j+.5)*b/9
      const y=3.322+1.543*Math.sqrt(1-(x/b)**2)
      body.stone.box(0xceba92,park,d*x,(5.146+y)*.5,0,b/9+.008,5.146-y,.931)
    }
    turnings(body.stone,putty,park,d*4.169,0,[[5.674,.543],[5.899,.631],[6.471,.34],[7.231,.54],[7.391,.166]],10)
    sphere(body.stone,pale,park,d*4.169,7.43,0,.183)
  }
  pediment(w,park,0,5.943,10.029,1.662,.952,pale)
  crown(trim,park,0,5.386,.704,2.021)
}

export function artillery(w:YardWork){
  office(w,barracks,{bays:11,eave:6.848,rise:3.453,paint:0xddc695,door:5,chimney:[.5]})
  timberHall(w,boats,11,4.369,3.491,0x684635)
  warehouse(w,mat,{bays:5,eave:3.947,rise:3.367,paint:0xb48960,hatches:[1,3],ends:true})
}
export function magazine(w:YardWork,i:number){
  const h=lofts[i]
  warehouse(w,h,{upper:true,eave:7.426,rise:6.332,paint:0xe3c184,tile:i?0x9a4933:0xa45134,
    hatches:[2,9,16,23,30,37],bays:40,frame:teal,plaster:true})
  office(w,offices[i],{bays:3,one:true,door:1,eave:3.831,rise:3.851,paint:ochre})
  for(const j of [0,2]){
    const {w:width,f}=face(h,j)
    for(let a=0;a<41;a+=2)w.body.stone.box(0xe4c489,f,width*a/40,3.74,.043,.382,7.04,.179)
    for(let a=2;a<40;a+=7){
      const x=width*(a+.5)/40
      for(const d of sides)w.trim.stone.box(putty,f,x+1.434*d,1.78,.114,.215,3.411,.251)
      w.trim.stone.box(pale,f,x,3.519,.103,3.186,.218,.314)
    }
  }
  if(i){
    warehouse(w,northStore,{bays:7,eave:5.318,rise:3.66,paint:yellow,hatches:[1,5]})
    office(w,material,{bays:3,one:true,eave:3.694,rise:3.59,door:1,paint:yellow,wood:true})
    office(w,school,{bays:9,door:4,paint:yellow,eave:6.872,rise:4.074,chimney:[.156,.841]})
    legend(w.trim,school.f,school.w*.5,3.483,.219,3.119,.454,['Takel Contoir'])
  }else{
    office(w,workshop,{bays:9,door:4,paint:yellow,eave:5.672,rise:3.391,wood:true,chimney:[.5]})
    office(w,smithy,{bays:3,door:1,one:true,paint:brick,eave:3.698,rise:4.084,chimney:[.5]})
  }
}

function boards(w:YardWork,h:House,id:number){
  const pine=0x846045
  const {f,depth,w:width}=h
  const rng=random(id*7453+86)
  const eaves=3.611+rng()*.828
  const colour=[0x785131,0x836043,0x6d4e3a,0x684630][id%4]
  const bays=Math.ceil(width/5.744)
  const step=width/bays
  const p=f.pos
  pitched(w.body,h.p,eaves,depth*.316,id%3===1?0x854531:0xa45435,.367)
  for(let i=1;i<4;i++){
    const side=face(h,i)
    wall(w.body.wood,colour,side.f,0,side.w,-.049,eaves)
    const n=i===2?bays:2
    for(let j=0;j<=n;j++)w.body.wood.box(tar,side.f,j*side.w/n,eaves/2,.017,.14,eaves,.141)
    for(const y of [.154,eaves-.387])w.body.wood.box(tar,side.f,side.w/2,y,.049,side.w,.174,.127)
  }
  w.body.wood.box(tar,f,width*.5,eaves-.161,0,width,.291,.232)
  for(let j=0;j<=bays;j++){
    const u=j*step
    w.body.wood.box(0x58402e,f,u,eaves*.5,.027,.194,eaves,.234)
    if(j===bays)break
    for(const s of sides){
      const x=s>0?u:u+step
      beam(w.trim.wood,pine,p(x,eaves-.929,0),p(x+s*.87,eaves-.133,0),.141,.163,0)
    }
    wall(w.body.wood,0x302319,f,u,u+step,0,eaves,-depth*.436)
    const height=2+Math.floor(rng()*6)
    for(let i=0;i<height;i++){
      const len=step-.348-rng()*.311
      w.body.wood.box(i%2?pine:0x9c7653,f,u+step*.5,.154+i*.288,-1.842+.451*rng(),len,.256,2.13)
    }
  }
}
export function lumberYard(w:YardWork){
  for(const [i,h] of [...lumber,...lockers].entries())boards(w,h,i)
  warehouse(w,tack,{bays:23,hatches:[1,8,15,21],upper:true,eave:7.278,rise:5.397,paint:0xe4c899,plaster:true})
}
export function timberStores(w:YardWork){
  for(const [i,h] of sheds.entries())boards(w,h,3+i)
  warehouse(w,eastTack,{bays:31,hatches:[3,9,15,21,27],upper:true,eave:7.134,rise:4.447,paint:yellow,plaster:true})
  warehouse(w,frameHouse,{bays:17,hatches:[1,5,8,11,15],upper:true,eave:7.618,rise:6.213,paint:0xcea26d})
}
export function deals(w:YardWork){
  boards(w,split,4)
  boards(w,splitRear,9)
}
function crest(w:YardWork){
  const {f,w:width,depth}=watch
  const x=width/2,n=-depth*.5
  const c=0x657861
  turnings(w.body.iron,c,f,x,n,[[7.582,2.19],[8.712,2.284],[9.172,1.512],[9.286,1.884],
    [9.551,1.884],[9.962,1.401],[10.136,1.194]],12)
  const p=f.pos
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    const u=x+Math.sin(a),z=n+Math.cos(a)
    w.body.iron.post(bronze,f.point(u,z),9.916,11.774,.126,.112)
    const l=p(x+.516*Math.sin(a),12.469,n+.516*Math.cos(a))
    rod(w.body.iron,gold,p(u,11.796,z),l,.081)
    rod(w.body.iron,gold,l,p(x,12.681,n),.091)
    sphere(w.body.iron,gold,f,u,11.881,z,.132)
  }
  turnings(w.body.iron,gold,f,x,n,[[11.543,1.323],[11.663,1.446],[11.787,1.432]],16)
  sphere(w.body.iron,gold,f,x,12.867,n,.267)
  w.body.iron.box(gold,f,x,13.377,n,.113,.691,.113)
  w.body.iron.box(gold,f,x,13.451,n,.459,.113,.113)
}
function colours(w:YardWork,f:Frame){
  const u=.518,h=22.635
  const g=at(f,0,0,-.572)
  w.body.wood.post(0xb39465,f.point(0,0),-.109,h+.415,.297,.154,12)
  sphere(w.body.iron,gold,g,0,h+.472,0,.228)
  const cloth=new MarketCloth(),red=0xa52320
  for(const [a,b] of [[0,3],[3,4],[4,8.5],[8.5,17]]){
    for(const [l,y] of [[0,3],[3,4],[4,7]]){
      if(a===8.5&&l===3)continue
      const c=l===3||a===3?0xfff0d7:red
      cloth.patch(Math.ceil((b-a)*6),8,(b-a)*u,{field:c,trim:c,braid:0},(t,v)=>{
        const x=a+(b-a)*t,d=x/17
        const height=l+v*(y-l)
        const z=a===8.5?height*(1-t)+(l===0?0:7)*t:height
        return {p:g.pos(.189+x*u*.945,h-u*z-1.11*d,d*.465*Math.sin(x*.816+z*.237)),
          grain:[x*u,z*u],slack:3.412*d,hem:.421}
      })
    }
  }
  cloth.mesh(w.body.group)
}
export function guard(w:YardWork){
  office(w,watch,{bays:9,door:4,paint:0xeecf8e,one:true,eave:4.528,rise:4.941,roof:0x4f5853,chimney:[.156,.845]})
  crest(w)
  const portico=at(watch.f,watch.w/2,2.615)
  for(const x of [-4.431,-1.773,1.773,4.431]){
    turnings(w.body.stone,pale,portico,x,0,[[0,.472],[.31,.473],[.495,.337],[3.673,.268],[3.816,.418],[4.146,.421]],12)
  }
  pediment(w,portico,0,4.188,10.387,2.296,3.562,pale)
  crown(w.trim,portico,0,4.542,.061,1.523,true)
  office(w,hammer,{bays:5,door:2,paint:ochre,eave:4.493,rise:3.676,wood:true,one:true,chimney:[.5]})
  warehouse(w,pavilion,{eave:5.783,rise:4.688,bays:15,paint:yellow,hatches:[2,7,12],plaster:true,frame:teal})
  for(const [i,h] of roofs.entries()){
    if(i>1)office(w,h,{bays:i===2?7:5,door:2,one:true,eave:4.112,rise:4.122,paint:wash})
    else warehouse(w,h,{bays:13,ends:true,eave:5.443,rise:5.127,paint:i?ochre:yellow,hatches:[1,4,8,11]})
  }
  colours(w,platform)
}
