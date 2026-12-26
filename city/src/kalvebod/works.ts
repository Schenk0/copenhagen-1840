import type {Frame} from '../geometry'
import {elevation,gabled,rows,stacks,tar} from '../holmen/yard/exterior'
import {office,timberHall,warehouse} from '../holmen/yard/houses'
import {face,type House} from '../holmen/yard/plan'
import {MarketCloth} from '../marketCloth'
import {legend,sides} from '../mason'
import {rod} from '../moulding'
import {winch} from '../nyhavn/storehouse'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {artillery,bleach,depot,forge,gatehouse,goods,huts,hutsArmy,lodge,loft,northWall,
  oil,oilEnd,refinery,sand,soap,still,toll,warehouse as waterside,workshop,yardStore} from './site'

const buff=0xcdad75,cream=0xe0ceaa,red=0x77402e,green=0x37493d,oak=0x775637

export function bomhus(w:YardWork){
  const h=toll,f=h.f,cloth=new MarketCloth()
  for(let i=0;i<4;i++){
    const {w:width,f:a}=face(h,i)
    const lights=rows(width,i%2?3:4,[[.876,1.416]],1.127)
    if(i===1||i===2)lights[i===1?1:2]={x:width*(i===1?.5:.625),w:1.381,h:2.017,y:.136,type:'door'}
    elevation(w,a,width,{paint:0xc2b286,eave:3.331,sash:0x5d634e,drain:!i},lights)
    if(i%2){
      w.body.wood.box(green,a,width*.5,4.598,.054,1.264,1.371,.136)
      for(const s of sides)w.trim.wood.box(cream,a,width*.5+.317*s,4.598,.119,.404,.946,.059)
    }
  }
  gabled(w,h,3.331,3.548,0x965138,0xd1bb93)
  stacks(w,h,6.879,[.5],0x72594b)
  for(const x of [.27,5.384,10.48]){
    w.body.wood.box(oak,f,x,1.154,2.426,.137,2.396,.146)
    beam(w.body.wood,tar,f.pos(x,2.924,.171),f.pos(x,2.301,2.582),.091,.131)
  }
  w.body.wood.box(tar,f,5.414,2.327,2.397,10.685,.119,.116)
  cloth.patch(38,9,10.681,{field:0xd9c8a9,trim:0x4e5143,braid:2},(u,v)=>{
    const y=3.032-.609*v-.115*Math.sin(2*Math.PI*u)**2-.031*Math.sin(u*48)
    return {p:f.pos(.058+u*10.681,y,.044+v*2.675),grain:[u*10.681,v*2.675],slack:.472*v,hem:2.675*(1-v)}
  })
  cloth.mesh(w.body.group)
  const front=face(h,1)
  legend(w.body,front.f,front.w/2,2.667,.136,2.225,.464,['BOMHUSET'])
  const g=front.f
  for(const s of sides){
    const u=front.w*.5+1.471*s
    w.body.wood.box(cream,g,u,.78,.296,.251,1.672,.283)
    for(let i=0;i<4;i++)w.trim.wood.box(red,g,u,.14+.419*i,.296,.262,.18,.293)
  }
}

function chimney(w:YardWork,f:Frame,x:number,n:number,bottom:number,top:number){
  const b=w.body.get('red')
  for(let j=0;j<5;j++){
    const width=1.673-.142*j,h=(top-bottom)/5
    b.box(j>3?0x83573f:0x975335,f,x,bottom+h*(j+.5),n,width,h+.031,width)
  }
  for(const [a,d] of [[-.722,1.229],[-.256,1.344],[-.061,1.291]]){
    w.body.stone.box(0x714f3d,f,x,top+a,n,d,.181,d)
  }
  b.box(0x2d281f,f,x,top+.034,n,.921,.026,.923)
}

export function workshops(w:YardWork){
  timberHall(w,bleach,13,4.364,2.931,0x64492f)
  warehouse(w,sand,{paint:0xb08863,bays:5,eave:4.614,rise:3.532,hatches:[1,3],ends:true})
  office(w,gatehouse,{paint:buff,bays:3,eave:3.321,rise:2.787,door:1,one:true,wood:true})
  timberHall(w,workshop,7,3.593,2.877,oak)
  timberHall(w,goods[3],7,4.984,3.135,0x62503b)
  warehouse(w,goods[0],{paint:0xb6865f,bays:7,eave:6.533,rise:3.642,hatches:[1,4],upper:true})
  office(w,goods[1],{paint:cream,bays:3,eave:6.717,rise:2.634,door:1})
  office(w,goods[2],{paint:0xcc9b5b,bays:7,eave:3.527,rise:3.137,door:3,one:true,chimney:[.5]})
  office(w,still,{paint:0xd5b772,bays:5,eave:3.446,rise:2.528,door:2,one:true,wood:true})
}

function highStore(w:YardWork,h:House){
  for(let j=0;j<4;j++){
    const {f,w:width}=face(h,j)
    const n=j%2?5:11
    const lights=rows(width,n,[[1.136,1.681],[4.228,1.792],[7.285,1.735],[10.155,1.418]],1.317)
    for(const [k,v] of lights.entries()){
      if(k%n===Math.floor(n/2)){
        v.y=k<n?.154:v.y-.682
        v.w=k<n?2.283:1.842
        v.h=k<n?2.938:2.302
        v.type='hatch'
        v.tone=red
      }else v.type=k%8===0?'hatch':'store'
    }
    elevation(w,f,width,{paint:0xc8b183,eave:12.314,sash:green,drain:true},lights)
    for(const y of [3.324,6.426,9.389])w.body.stone.box(0xcab691,f,width*.5,y,.04,width,.112,.129)
    if(j%2){
      winch(w,f,width*.5,12.827,1.366)
      rod(w.trim.wood,oak,f.pos(width*.5,12.528,1.499),f.pos(width*.5,1.25,1.499),.026)
    }
  }
  gabled(w,h,12.314,5.719,0x794435,0xccb58b)
  for(const k of [0,2])for(const x of [6.8,16.943,27.114]){
    dormer(w.body,face(h,k).f,x,12.687,-.911,341+k+x,true,0x834c38)
  }
}

export function mills(w:YardWork){
  // The gabled, four-storey range on the right of H.G.F. Holm's
  // harbour view. Behind it the engine chimney rises above the ridges.
  highStore(w,oilEnd)
  warehouse(w,oil,{bays:17,paint:0xd1a265,eave:8.77,rise:5.786,frame:green,upper:true,hatches:[2,8,14],ends:true})
  chimney(w,oil.f,45,-oil.depth*.5,10,24.161)
  warehouse(w,yardStore,{bays:21,paint:0xa4714a,eave:6.566,rise:4.216,upper:true,hatches:[1,7,13,18],ends:true})
  for(const [i,h] of huts.entries()){
    if(i===1)timberHall(w,h,2,3.384,2.116,oak)
    else office(w,h,{bays:i?5:3,eave:3.722,rise:2.763,door:1,one:true,paint:i?cream:buff,wood:!i})
  }
  warehouse(w,forge,{bays:4,eave:4.672,rise:4.318,hatches:[0,2],paint:0xb58257})
  chimney(w,forge.f,3.5,-forge.depth*.5,5.6,14.18)
}

export function strand(w:YardWork){
  warehouse(w,soap,{bays:15,paint:0xd1b47b,frame:red,eave:7.526,rise:5.17,upper:true,hatches:[1,6,12],plaster:true})
  stacks(w,soap,12.696,[.285,.5,.807])
  warehouse(w,refinery,{bays:11,paint:0xc19668,eave:8.259,rise:4.87,upper:true,hatches:[1,5,8],ends:true})
  office(w,northWall,{paint:cream,eave:8.316,rise:4.6,bays:15,door:4,backdoor:7,chimney:[.176,.464,.832]})
  office(w,lodge,{paint:buff,eave:7.571,rise:3.414,bays:5,door:2})
  timberHall(w,loft,11,4.386,3.793,0x644833)
  warehouse(w,waterside,{bays:11,paint:0xc09a6b,eave:7.238,rise:4.204,upper:true,hatches:[1,5,9],ends:true})
}

export function laboratory(w:YardWork){
  const h=artillery
  for(let j=0;j<4;j++){
    const {f,w:width}=face(h,j)
    const count=j%2?3:49
    const lights=rows(width,count,[[.978,1.763]],1.309)
    for(let i=1;i<count;i+=6)lights[i]={x:lights[i].x,y:.219,h:2.443,w:1.585,type:'door',tone:green}
    for(let i=3;i<count;i+=6){lights[i].type='hatch';lights[i].tone=green}
    elevation(w,f,width,{paint:0xcdbb93,eave:3.717,drain:true,sash:0x716e59},lights)
  }
  pitched(w.body,h.p,3.717,3.744,0x9f4d36,.389)
  stacks(w,h,7.461,[.081,.271,.473,.637,.817,.942])
  for(const [i,a] of depot.entries()){
    warehouse(w,a,{paint:[0xc79568,0xba8d5f,0xcbaa71][i],bays:i?9:7,eave:4.487,rise:3.788,
      frame:green,hatches:i?[1,4,7]:[1,5],tile:0x86422d,plaster:true})
  }
  for(const [i,a] of hutsArmy.entries()){
    office(w,a,{paint:i%2?buff:cream,bays:i===3?5:3,door:1,one:true,eave:3.452,rise:2.793,wood:!!i})
  }
  const a=face(h,2)
  legend(w.body,a.f,23.57,3.053,.168,3.216,.491,['LABORATORIET'])
}
