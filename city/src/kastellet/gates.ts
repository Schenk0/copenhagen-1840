import type {Group} from 'three'
import {through} from '../archway'
import {deck} from '../defence/topography'
import type {Frame} from '../geometry'
import {arch,archFace,shifted,sides} from '../mason'
import {approach,towerBack} from '../frederik77/gates'
import {rod} from '../moulding'
import {pitched} from '../pitched'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {crossing,depth,gates,half,king,norway,opening,rise,spring} from './banks'
import {box,houses,rear} from './plan'
import {project} from './buildings'

const red=0x9f3e29,ash=0xd6c6a9,sand=0xc3ac8a,lead=0x4b4339,green=0x526555

export function drawbridge({body,trim}:YardWork,f:typeof norway,n:number){
  // Use Købke’s northern bridge as a reference for the lifting gear
  // marked at both crossings of Sjællands Ravelin on the 1841 plate.
  const p=f.pos,x=f.width/2-.16
  body.wood.box(red,f,0,5.08,n,2*x+1.3,.31,.36)
  const bow=archFace(f,0,3.54,x,1.15)
  arch(body.wood,red,bow,0,.14,n-.09,.18,12)
  for(const s of sides){
    const u=s*x
    body.wood.box(red,f,u,2.52,n,.34,5.4,.34)
    body.wood.box(0xa34b32,f,u,5.46,n+1.52,.25,.38,8.52)
    // The thin outer cheeks cradle the lever axles. Carry their feet
    // back to the main post where the frame overhangs the deck.
    body.wood.box(red,f,u*1.22,3.713,n,.19,3.461,.18)
    body.wood.box(red,f,u*1.11,2.13,n,.22*x+.342,.21,.23)
    beam(body.wood,red,p(u,.472,n),p(u*1.22,1.98,n),.158,.158)
    trim.iron.box(lead,f,u*1.22,5.25,n,.225,.289,.262)
    beam(body.wood,red,p(u,3.84,n),p(u*.52,5.04,n),.22,.21)
    for(const k of sides){
      beam(body.wood,red,p(u,.1,n+1.94*k),p(u,3.52,n),.216,.205)
      const station=n+1.45+k*3.94
      rod(body.iron,lead,p(u,.23,station),p(u,5.53,station),.027)
      trim.iron.box(0x5d4535,f,u,5.43,station,.302,.44,.096)
    }
    rod(body.iron,lead,p(u*.87,5.25,n),p(u*1.296,5.25,n),.062)
    for(let i=0;i<11;i++){
      const n0=n-i*.21
      body.wood.box(red,f,u,1.12,n0,.16,2,.157)
      body.wood.post(red,f.point(u,n0),2.09,2.25,.107,.005,4)
    }
  }
  body.wood.box(red,f,0,5.7,n+4.8,2*x+.41,.27,.25)
}

function bastion(work:YardWork,f:Frame,royal:boolean){
  const {body,trim}=work
  const p=box(f,0,-depth/2,2*half,depth)
  through(body,trim,{p,gate:[half,half,2*opening]},spring,rise,royal,green)
  const roofLevel=spring+rise
  body.stone.box(sand,f,0,(deck+roofLevel)/2,-depth/2,2*half,deck-roofLevel,depth)
  for(const s of sides){
    const w=half-opening-.02
    body.stone.box(sand,f,s*(half-w/2),roofLevel/2,-depth/2,w,roofLevel,depth-.048)
    for(const v of [f,rear(f)]){
      const h=roofLevel
      body.stone.box(v===f?ash:sand,v,s*(half+opening)/2,h/2,-.038,half-opening,h,.076)
      if(v===f&&royal)continue
      body.stone.box(sand,v,s*(half-.48),h/2,.081,.693,h,.218)
      for(let j=0;j<10;j++)
        trim.stone.box(j<2?0xa9987f:ash,v,s*(half-.48),h*(j+.5)/10,.218,.76,h/10-.014,.203)
      body.stone.box(ash,v,0,4.961,.129,2*half+.31,.255,.423)
    }
    const n=crossing+s*3
    body.stone.box(lead,f,0,deck+.094,n,2*half,.173,.247)
    for(let j=-3;j<=3;j++)body.iron.box(lead,f,j*half/3,deck+.557,n,.06,1.04,.061)
    for(const h of [.59,1.14])body.iron.box(lead,f,0,deck+h,n,2*half+.21,.066,.067)
  }
  const inside=rear(f)
  for(const v of [f,inside]){
    const tall=royal||v===inside
    const h=v===inside?8.82:royal?9.447:5.58
    const d=v===f?6.7:8.61
    body.get('straw').box(tall?0xc7ac7d:ash,v,0,(deck+h)/2,-d/2,2*half,h-deck,d)
    body.stone.box(ash,v,0,h-.136,-d/2,2*half+.24,.25,d+.25)
    if(v===f)approach(work,f,h)
    if(tall){
      towerBack(work,v,d,h)
      pitched(body,box(v,0,-d/2,half*2,d),h,2.53,0xa15439)
      if(v===inside){
        for(let i=-1;i<=1;i++){
          const x=i*2.182
          body.wood.box(green,v,x,7,.055,1.41,2.19,.162)
          body.wood.box(0x3f4339,v,x,7,.143,1.23,1.99,.031)
          for(const j of [-1,0,1])body.wood.box(green,v,x+j*.594,7,.194,.053,2.046,.072)
          for(let j=-2;j<=2;j++)body.wood.box(green,v,x,7+j*.482,.192,1.26,.051,.07)
          body.stone.box(ash,v,x,5.95,.16,1.52,.104,.364)
        }
      }
    }
  }
}

export function gatesAndBridge(parent:Group){
  for(const f of gates){
    const kingGate=f===king
    project(parent,kingGate?'Kongeporten':'Norgesporten',[f.x,f.z],work=>{
      bastion(work,f,kingGate)
      drawbridge(work,f,kingGate?39.72:10.4)
      for(const b of houses){
        if(b.gate!==f)continue
        const face:Exterior={family:'straw',colour:0xbba477,wood:green,sash:0xd9ccb4,cap:ash,
          bays:3,rows:[[.86,2.41]],door:[1]}
        buildWing(work,{p:b.p},{front:face,back:{...face,door:[]},end:{...face,bays:2,door:[]},
          roof:{high:3.47,rise:kingGate?3.11:2.33,tile:0xa64e33,stacks:[.45]}},156)
        if(!kingGate)continue
        const g=shifted(b.f,0,b.d/2+2.67),w=b.w/2
        work.body.roof.quad(0xa95336,g.pos(-w,2.96,.21),g.pos(-w,3.55,-2.8),g.pos(w,3.55,-2.8),g.pos(w,2.96,.21),4.8,1.28)
        work.body.wood.box(red,g,0,2.88,0,b.w,.21,.22)
        for(let i=0;i<=3;i++){
          const x=(b.w-.33)*(i/3-.5)
          work.body.stone.box(0x948571,g,x,.21,0,.38,.42,.4)
          work.body.wood.box(red,g,x,1.64,0,.23,2.58,.23)
          for(const s of sides)if((i===0&&s>0)||(i===3&&s<0)||i===1||i===2)
            beam(work.body.wood,red,g.pos(x,2.19,0),g.pos(x+s*.74,2.92,0),.128,.128)
        }
      }
    })
  }
}
