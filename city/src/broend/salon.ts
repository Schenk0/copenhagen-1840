import type {Group} from 'three'
import {face,type House} from '../holmen/yard/plan'
import {Work,cornice,legend,shifted,wall} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {lintel,pediment,pierced,recess,type Hole} from '../palace/masonry'
import {pitched} from '../pitched'
import {lights} from '../soelvgade/masonry'
import {beam} from '../timbers'
import {buildWing,type Exterior,type YardWork} from '../wing'
import {furnish} from './waters'
import {brass,green,ivory,panes,pier,soot,wood} from './joinery'
import {annexe,at,axis,base,bay,depth,door,entry,lab,left,light,opens,outer,pass,
  pt,right,rise,rooms,signs,surgery,wing} from './site'

const cream=0xe0cfa8,almond=0xc6ad82,slate=0x5b5750,teal=0x46635c
const lofty=7.613,span=right-left

function glazed(w:YardWork){
  const {body,trim}=w
  const f=shifted(axis,0,depth),p=f.pos
  for(let i=0;i<16;i++){
    const x=light(i),open=opens.includes(x)
    const bottom=open?3.189:.934
    panes(w,f,{x,y:bottom,w:1.886,h:4.261-bottom},-.111,green,4,open?2:6)
    if(!open){
      body.wood.box(0x697261,f,x,.434,-.121,bay,.936,.228)
      body.stone.box(0xccb697,f,x,.136,-.144,bay,.204,.374)
      for(const s of signs){
        const u=x+s*.472
        for(const n of [.016,-.257]){
          trim.wood.box(teal,f,u,.517,n,.871,.606,.048)
          for(const d of signs)
            beam(trim.wood,0xb7b096,p(u+.421*d,.222,n),p(u-.421*d,.804,n),.047,.048,.005)
        }
      }
    }else{
      for(const s of signs){
        const leaf=at(x+s*.986,depth,x+s*1.012,depth+.86)
        const u=.458
        body.wood.box(green,leaf,u,.499,0,.918,.881,.123)
        for(const d of signs)raised(trim.wood,0x758271,leaf,u,.521,d*.07,.781,.639,.054,.021)
        panes(w,leaf,{x:u,y:.943,w:.802,h:2.068},0,green,2,4)
        for(const d of signs)body.wood.box(green,leaf,u+d*.428,1.614,0,.094,3.051,.146)
        dress(leaf)('latch',.801,1.183,.098)
      }
    }
    body.wood.box(0xaa9b7d,f,x,4.479,-.074,bay,.427,.261)
    for(const y of [.873,4.331])if(!open||y>4)body.wood.box(ivory,f,x,y,-.101,bay,.091,.336)
  }
  for(let i=0;i<=16;i++){
    const x=left+i*bay
    pier(w,f,x,rise,-.117)
    trim.wood.box(green,f,x,2.351,.061,.137,3.796,.047)
    trim.wood.box(teal,f,x,2.351,-.301,.144,3.796,.061)
  }
  cornice(body,shifted(f,left,0),span,rise,ivory)
  // The Gothersgade elevation admits light well above passers-by.
  const g=at(right,0,left,0)
  const lights:Hole[]=[]
  for(let i=0;i<16;i++){
    const o={x:(i+.5)*bay,y:2.863,w:1.522,h:1.149}
    lights.push(o)
    recess(body.stone,g,o,almond,.231)
    panes(w,g,o,-.08,teal,3,2)
    if(i%4===0)pier(w,g,i*bay,rise,-.017)
  }
  pierced(body.get('render'),g,span,cream,rise,lights)
  pierced(body.get('whitewash'),shifted(g,0,-.226),span,0xe5d6b7,rise,lights)
  cornice(body,g,span,rise,ivory)
  body.stone.box(0x907e68,g,span/2,.196,.03,span,.526,.131)
  for(let i=0;i<16;i++){
    const x=light(i)
    body.wood.box(0x708477,axis,x,.578,.253,bay-.004,1.052,.064)
    raised(trim.wood,0x536e66,axis,x,.621,.28,bay-.161,.864,.038,.023)
    raised(trim.wood,0x7f9182,axis,x,.619,.319,bay-.22,.799,.032,.013)
  }
  course(body.wood,green,axis,left,right,1.073,[[0,.211],[0,.352],[.096,.361],[.129,.422],[.159,.422],[.167,.227]])
}

function canopy({body,trim}:YardWork){
  const p=axis.pos,m=depth/2,peak=rise+1.858
  const panel=(x:number,t:number,s:number)=>p(x,rise+1.858*t,m*(1+s*(1-t)))
  for(const s of signs){
    const lower=s>0?depth:0
    for(let i=0;i<16;i++){
      const a=left+i*bay,b=a+bay
      const strip=(l:number,r:number,glass=false)=>{
        const wood=glass?body.get('crownGlass'):body.get('sheet')
        wood.quad(glass?0xc1cfcd:slate,panel(a,l,s),panel(a,r,s),panel(b,r,s),panel(b,l,s),2.1,2.163)
        if(glass){
          for(let j=1;j<=2;j++){
            const x=a+bay*j/3
            rod(trim.iron,soot,panel(x,l,s),panel(x,r,s),.026)
          }
          return
        }
        const under=(x:number,t:number)=>p(x,rise+1.858*t-.121,m*(1+s*(1-t)))
        body.get('whitewash').quad(0xefdbbd,under(a,l),under(a,r),under(b,r),under(b,l),1.136,1.626)
      }
      strip(0,.433)
      strip(.433,.886,i%2===0)
      strip(.886,1)
      if(i%2===0)for(const t of [.433,.886])beam(body.wood,green,panel(a,t,s),panel(b,t,s),.127,.254)
    }
    body.wood.box(0x334f49,axis,left+19,rise-.112,lower,span,.213,.468)
    for(let i=0;i<=16;i++){
      const x=left+i*bay
      beam(body.wood,green,p(x,rise-.071,lower),p(x,peak-.077,m),.161,.266)
      if(i%2===0){
        beam(trim.wood,ivory,p(x,rise-.113,lower),p(x,peak-.15,m),.172,.076)
        beam(body.wood,green,p(x,3.539,lower-s*.199),p(x,rise-.084,lower-1.189*s),.125,.149)
      }
    }
  }
  for(let i=0;i<=16;i+=2){
    const x=left+i*bay
    body.wood.box(green,axis,x,rise-.143,m,.177,.177,depth)
    rod(trim.iron,brass,p(x,rise-.191,m),p(x,peak-.106,m),.03)
    if(!i||i===16)continue
    for(const u of [2.023,6.968]){
      rod(trim.iron,brass,p(x,rise-.233,u),p(x,3.319,u),.021)
      dress(axis)('lantern',x,2.752,u,.713,1.153)
    }
  }
  body.wood.box(green,axis,left+19,peak-.044,m,span,.357,.293)
  body.iron.box(slate,axis,left+19,peak+.166,m,span,.086,.371)
}

function portals(w:YardWork){
  const {body,trim}=w
  const width=outer-right
  const partition=at(right,0,right,entry)
  const within={x:pass,y:-.09,w:2.558,h:3.421}
  pierced(body.get('whitewash'),partition,entry,cream,lofty,[within])
  pierced(body.get('whitewash'),shifted(partition,0,-.207),entry,cream,lofty,[within])
  recess(body.wood,partition,within,wood,.207)
  for(const s of signs){
    const x=pass+1.373*s
    body.wood.box(teal,partition,x,1.691,-.103,.194,3.417,.384)
    trim.wood.box(ivory,partition,x,1.62,.104,.116,3.254,.064)
  }
  body.wood.box(teal,partition,pass,3.399,-.104,3.124,.197,.457)
  body.wood.box(ivory,partition,pass,3.516,-.108,3.231,.053,.492)
  for(const s of signs){
    const f=s>0?at(right,entry,outer,entry):at(outer,0,right,0)
    const gate={x:width/2,w:2.222,y:-.094,h:3.322}
    const upper={x:width/2,w:s>0?4.186:3.878,y:5.091,h:2.025}
    pierced(body.get('render'),f,width,cream,lofty,[gate,upper])
    pierced(body.get('whitewash'),shifted(f,0,-.255),width,0xe4d8c0,3.946,[gate])
    recess(body.stone,f,gate,0xc0ad8e,.258)
    recess(body.stone,f,upper,almond,.241)
    panes(w,f,upper,-.131,teal,8,4)
    for(const d of signs){
      const u=width/2+d*1.319
      body.stone.box(ivory,f,u,1.626,.016,.379,3.391,.353)
      body.wood.box(teal,f,u-d*.175,1.61,-.129,.076,3.239,.299)
      body.stone.box(ivory,f,u,3.18,.107,.479,.178,.389)
      dress(f)('lantern',width/2+d*2.211,2.294,.158,0,1.043)
      if(s>0){
        body.wood.box(teal,f,width/2+d*1.844,1.621,-.368,1.031,3.137,.113)
        for(let i=0;i<3;i++)raised(trim.wood,0x727d6a,f,width/2+d*1.844,.63+i,-.477,.879,.816,.046,.039)
      }
    }
    lintel(w,f,width/2,3.362,2.71,ivory)
    cornice(body,f,width,lofty,ivory)
    if(s<0)legend(body,f,width/2,4.359,.166,5.808,.741,['ROSENBORG BRØNDANSTALT'])
    pediment(w,f,width/2,lofty,width+.137,1.407,entry*.51,0xd1bb93)
  }
  body.get('whitewash').box(0xdbccaf,axis,door,4.023,entry*.5,width,.155,entry)
  body.get('whitewash').box(cream,axis,outer-.023,lofty/2,entry*.5,.204,lofty,entry)
}

function pavilion(w:YardWork,h:House){
  const {body}=w
  const labSide=h===lab
  const k=labSide?lofty:8.622
  for(const j of [0,1,2,3]){
    const {w:width,f}=face(h,j)
    if(labSide&&j===0){
      const holes:Hole[]=[{x:width/2,y:.877,w:5.915,h:3.294},{x:width/2,y:5.133,w:5.915,h:1.762}]
      pierced(body.get('render'),f,width,cream,k,holes)
      for(const o of holes){
        recess(body.stone,f,o,almond,.317)
        panes(w,f,o,-.146,green,10,o.y<3?6:3)
        body.wood.box(0x453e31,f,width/2,o.y+o.h/2,-.311,o.w,o.h,.022)
      }
      cornice(body,f,width,k,ivory)
      pediment(w,f,width/2,k,width,1.747,h.depth*.5,0xd2c29f)
    }else if(labSide&&j===1){
      wall(body.get('whitewash'),cream,f,0,width,-.071,k)
    }else{
      const blind=labSide?j===3:j===3&&h===surgery
      const bays=blind?0:j%2?Math.round(width/3.691):labSide?3:h===rooms?5:2
      lights(w,h,j,k,{colour:h===rooms?0xd1be99:cream,rows:[[.946,2.216],[4.959,k-5.878]],
        doors:j===2&&h!==rooms?[labSide?1:0]:[],bays,wall:'render',paint:green,cap:ivory})
    }
  }
  const ridge=pitched(body,h.p,k,labSide?2.151:3.561,slate,.24)
  ridge(.736,0xbba990,.682)
}

function outbuildings(w:YardWork){
  for(const h of [wing,annexe]){
    const profile:Exterior={family:'render',bays:h===wing?3:2,rows:[[1.443,2.974]],colour:0xc2aa85,sash:teal,wood:green,door:[1]}
    buildWing(w,h,{front:profile,back:profile,end:{...profile,bays:2,door:[]},otherEnd:{...profile,bays:2,door:[]},
      roof:{high:3.785,rise:1.996,tile:0x9b4831,hip:.391}},417)
  }
}

export function buildSalon(parent:Group){
  const body=new Work(),trim=new Work(),w={body,trim}
  glazed(w)
  canopy(w)
  portals(w)
  for(const h of [lab,rooms,surgery])pavilion(w,h)
  outbuildings(w)
  const p=axis.pos
  body.get('floorboards').quad(0xf7cd97,p(left,base,0),p(left,base,depth),p(right,base,depth),p(right,base,0),12.14,3.066)
  body.get('graniteSetts').quad(0xead8bd,p(right,base,0),p(right,base,entry),p(outer,base,entry),p(outer,base,0),2.08,3.17)
  furnish(w)
  body.finish(parent,'Rosenborg Brøndanstalt',pt(238,6),471)
  trim.finish(parent,'Brøndsalen · indretning',pt(238,6),124)
}
