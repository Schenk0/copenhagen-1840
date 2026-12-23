import type * as T from 'three'
import {frame,type Frame} from '../../geometry'
import {arch,archFace,legend,shifted,sides,wall,Work} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {dress} from '../../models'
import {pitched} from '../../pitched'
import {sentryBox} from '../../sentry'
import {outline,sphere} from '../../trinity/carving'
import type {YardWork} from '../../wing'
import {overheadGate} from '../../world'
import {cream,gilding,iron,lime,sandstone} from '../stonework'
import {archive,drawbridge,frontage,gate,guard,sideReturn,stable,walls} from './gatePlan'
import {ash,clay,elevation,mansard,onDuty,plank,rows,slate,stacks,tar,teal} from './exterior'
import {face,rectangle} from './plan'
import {portersLodge} from './bell'

function guardhouse(work:YardWork){
  const {body,trim}=work
  const eave=6.9
  for(let i=0;i<4;i++){
    const {f,w}=face(guard,i)
    const n=i%2?4:8
    const lights=rows(w,n,[[1.31,1.797],[4.594,1.497]],1.291)
    if(i===2)lights.splice(2,2)
    if(i===0)for(const j of [2,6]){
      const x=lights[j].x
      lights[j]={x,y:.373,w:1.425,h:2.748,rise:.19,type:'door'}
      body.stone.box(sandstone,f,x,3.376,.116,1.958,.192,.295)
      trim.stone.box(cream,f,x,3.517,.134,2.088,.079,.364)
    }
    for(const v of lights)if(v.y===1.31)v.rise=.134
    elevation(work,f,w,{paint:0xe6ddc9,eave,sash:0xa99f8b,drain:true},lights)
    course(body.stone,lime,f,.024,w-.024,3.843,[
      [-.194,-.021],[-.194,.058],[-.143,.127],[-.112,.158],[-.047,.189],[.016,.208],[.063,-.012]
    ])
    for(const y of [3.248,3.617])trim.stone.box(ash,f,w*.5,y,.017,w,.026,.067)
    for(const y of [.824,1.224,1.617,2.043,2.454,2.876]){
      let edge=0
      for(const v of lights.filter(p=>p.y<y)){
        wall(trim.stone,ash,f,edge,v.x-v.w/2,y-.014,y+.014,.008)
        edge=v.x+v.w/2
      }
      wall(trim.stone,ash,f,edge,w,y-.014,y+.014,.008)
    }
    if(i===0)for(const u of [1.812,10.031,21.704]){
      trim.iron.box(iron,f,u,3.364,.363,.061,.071,.754)
      dress(f)('lantern',u,3.096,.731,0,.89)
    }
  }
  mansard(work,guard,eave,3.62,6.097,slate,1.802)
  stacks(work,guard,eave+6.097,[.316,.666],0x9b846c)
  for(const i of [1,2,3]){
    const {f,w}=face(sideReturn,i)
    elevation(work,f,w,{eave:4.198,paint:0xe1d6be},i===2?rows(w,2,[[1.396,1.752]]):[])
  }
  pitched(body,sideReturn.p,4.198,1.453,slate)
}

function charts(work:YardWork){
  const {body,trim}=work
  for(let i=0;i<4;i++){
    const {f,w}=face(archive,i)
    const count=i%2?3:5
    const bays=rows(w,count,[[1.11,2.011],[4.177,2.06],[7.382,1.467]])
    if(i===2||i===0)bays[2]={x:w*.5,y:.401,h:2.815,w:1.681,type:'door',tone:tar}
    elevation(work,f,w,{eave:9.55,paint:0xd9c38b,base:.399,sash:0xe6ddc7,drain:true},bays)
    for(const y of [3.684,6.988])body.stone.box(cream,f,w*.5,y,.033,w,.166,.175)
    if(i%2===0){
      body.stone.box(lime,f,w*.5,3.321,.112,2.26,.242,.395)
      for(const s of sides)raised(trim.stone,sandstone,f,w*.5+s*.947,1.727,0,.226,3.019,.174,.038)
    }
  }
  const fire=pitched(body,archive.p,9.55,4.02,0x897566,.327)
  fire(.127)
  fire(.833)
}

function stables(work:YardWork){
  const {body,trim}=work
  const {f,w}=stable
  trim.drain(f,w,w*2.5/18,1659)
  for(const i of [0,1,3]){
    const {f,w}=face(stable,i)
    const lights=rows(w,i===0?18:2,[[1.741,.862]],1.069)
    if(i===0)for(const j of [2,8,14])lights[j]={x:lights[j].x,y:.109,w:1.853,h:2.508,type:'hatch',tone:0x654534}
    elevation(work,f,w,{paint:0xc2a070,eave:3.34,base:.14,sash:tar,cap:tar},lights)
  }
  for(let j=0;j<=18;j++){
    const x=w*j/18
    body.wood.box(tar,f,x,1.663,.068,.13,3.31,.148)
    if(j===18||j%6===2)continue
    for(let i=0;i<2;i++)rod(trim.wood,tar,f.pos(x+i*.49,.326,.087),f.pos(x+.477+i*.482,1.522,.078),.063,4)
  }
  for(const y of [.253,1.602,3.044])for(let i=0;i<18;i++){
    if(i%6===2&&y<3)continue
    body.wood.box(tar,f,(i+.5)*w/18,y,.074,w/18,.143,.122)
  }
  pitched(body,stable.p,3.344,1.886,clay,.286)
}

function crown({body,trim}:YardWork,f:Frame){
  const c=gilding
  const at=f.pos
  outline(body.iron,c,f,0,6.199,.76,.101,.118,.031,13)
  rod(body.iron,c,at(0,6.133,.75),at(0,5.23,.75),.041)
  rod(body.iron,c,at(-.298,5.966,.75),at(.298,5.966,.75),.036)
  for(const s of sides){
    rod(body.iron,c,at(0,5.23,.75),at(s*.249,5.309,.75),.037)
    rod(body.iron,c,at(s*.249,5.309,.75),at(s*.471,5.521,.75),.037)
    body.iron.tri(c,at(s*.485,5.413,.75),at(s*.35,5.522,.75),at(s*.565,5.698,.75))
    rod(trim.iron,c,at(s*.11,6.432,.61),at(s*.252,6.593,.61),.03)
    rod(trim.iron,c,at(s*.252,6.593,.61),at(0,6.67,.61),.031)
    sphere(trim.iron,c,f,s*.259,6.591,.61,.039)
  }
  rod(trim.iron,c,at(0,6.399,.61),at(0,6.796,.61),.029)
  rod(trim.iron,c,at(-.082,6.729,.61),at(.082,6.729,.61),.028)
  body.iron.box(c,f,0,6.402,.624,.421,.098,.091)
}

function portal(work:YardWork){
  const {body,trim}=work
  const street=frontage
  trim.drain(street,gate-3.18,archive.w*.5,2142)
  trim.drain(shifted(street,gate+3.18,0),94.34-gate-3.18,-1,1858)
  const f=shifted(street,gate,0)
  const span=2.34,rise=.716,spring=3.331
  for(const [l,r] of walls){
    body.get('straw').box(0xc3b393,street,(l+r)*.5,1.552,0,r-l,3.205,.597)
    body.stone.box(ash,street,(l+r)*.5,.219,0,r-l,.489,.693)
    body.stone.box(lime,street,(l+r)*.5,3.147,0,r-l,.143,.76)
    for(const s of sides){
      const p=street.pos
      body.roof.quad(clay,p(l,3.223,s*.45),p(l,3.54,0),p(r,3.54,0),p(r,3.223,s*.45),(r-l)/2.09,.29)
    }
    rod(body.wood,0x994937,street.pos(l,3.522,0),street.pos(r,3.522,0),.083)
    const count=Math.ceil((r-l)/4.362)
    for(let i=0;i<=count;i++){
      const u=l+i*(r-l)/count
      body.stone.box(lime,street,u,1.711,0,.423,2.966,.761)
      body.stone.box(ash,street,u,.213,0,.55,.511,.819)
    }
  }
  overheadGate(rectangle(f,-span,span,.53,-.42),spring)
  const curve=archFace(f,0,spring,span,rise)
  for(const s of sides){
    arch(body.stone,sandstone,curve,0,.343,s*.303,s*.19,17)
    for(let i=0;i<30;i++){
      const a=i/30*Math.PI,b=(i+1)/30*Math.PI
      const p=curve(a,0,s*.342),q=curve(b,0,s*.342)
      body.stone.quad(lime,p,[p[0],4.937,p[2]],[q[0],4.937,q[2]],q)
      if(s>0)body.stone.quad(ash,p,q,curve(b,0,-.342),curve(a,0,-.342))
    }
    const x=s*(span+.416)
    body.stone.box(lime,f,x,2.408,0,.869,4.971,.94)
    for(let j=0;j<7;j++)raised(trim.stone,sandstone,f,x,.673+.394*j,.359,.826,.388,.152,.02)
    raised(body.stone,ash,f,x,.221,-.557,1.032,.527,1.176,.062)
    for(const y of [spring,4.427,4.685])body.stone.box(cream,f,x,y,0,1.073,.155,1.268)
    sphere(body.stone,ash,f,x,5.279,0,.311,12)
    const leaf=frame(f.point(s*2.381,-.329),-f.dz,f.dx)
    plank(work,leaf,{x:1.144,y:.098,w:2.279,h:3.104,tone:teal},0)
    for(const n of [-.103,.091])for(const u of [.067,2.221])trim.wood.box(tar,leaf,u,1.639,n,.098,3.182,.066)
  }
  body.stone.box(lime,f,0,4.952,0,6.563,.233,1.312)
  for(const s of sides){
    const p=f.pos
    body.stone.tri(0xcec1a8,p(-2.659,5,s*.417),p(0,6.689,s*.417),p(2.659,5,s*.417))
    const e=s*2.659
    body.stone.quad(sandstone,p(e,5,-.511),p(0,6.689,-.511),p(0,6.689,.511),p(e,5,.511))
    for(const t of sides)rod(body.stone,cream,p(e,5.036,.488*t),p(0,6.712,.488*t),.102,6)
  }
  legend(body,f,0,4.607,.578,3.514,.449,['KONGELIGT  VÆRFT'])
  body.wood.box(teal,f,0,5.693,.419,1.152,1.192,.264)
  raised(trim.wood,0x283536,f,0,5.693,.546,1.056,1.067,.083,.061)
  crown(work,f)
}

export function buildEntry(parent:T.Group){
  const work={body:new Work(),trim:new Work()}
  guardhouse(work)
  charts(work)
  stables(work)
  portal(work)
  portersLodge(work)
  const {f,w}=guard
  sentryBox(work.body,f.point(w-.936,.829),Math.atan2(f.dz,-f.dx))
  onDuty(f.point(w-1.855,1.374),drawbridge.point(2.4,.33),12,'sentry')
  onDuty(f.point(w*.415,3.143),f.point(w*.478,3.618),4,'talk')
  onDuty(f.point(w*.469,3.611),f.point(w*.406,3.161),2)
  onDuty(frontage.point(gate+3.46,1.31),frontage.point(gate,6.4),13,'sentry')
  work.body.finish(parent,'Kongeligt Værft',frontage.point(gate,-16),468)
  work.trim.finish(parent,'Kongeligt Værft • beslag',frontage.point(gate,-16),123)
}
