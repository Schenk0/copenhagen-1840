import {type Frame,random} from '../../geometry'
import {archFace,bead,shifted,sides,wall} from '../../mason'
import {course,raised,rod} from '../../moulding'
import {pediment,pilaster} from '../../order'
import {dormer,pitched} from '../../pitched'
import {beam,ring} from '../../timbers'
import type {YardWork} from '../../wing'
import {iron,cream,lime,sandstone} from '../stonework'
import {admiralty,ancient,modern,pavilion,stores} from './grounds'
import {ash,clay,elevation,gabled,mansard,onDuty,oxblood,pine,rows,slate,soot,stacks,tar,teal} from './exterior'

import {face,house,type House} from './plan'

const buff=0xccae7a, chalk=0xe1d5b9, ox=0x9e5035

function cornice(work:YardWork,f:Frame,w:number,y:number){
  course(work.body.stone,lime,f,-.057,w+.057,y,[
    [-.461,-.041],[-.461,.106],[-.344,.121],[-.296,.217],
    [-.226,.216],[-.142,.305],[-.108,.398],[-.024,.409],[.073,.426],[.073,-.089]
  ])
  const blocks=Math.round(w/.357)
  for(let i=0;i<blocks;i++)work.trim.stone.box(cream,f,w*(i+.5)/blocks,y-.264,.184,.146,.119,.161)
}

function officerDoor({body,trim}:YardWork,f:Frame,x:number,canopy:boolean){
  if(canopy){
    for(const s of sides){
      const u=x+s*1.173
      body.wood.box(0x706b5f,f,u,1.763,1.163,.226,3.54,2.38)
      for(let j=0;j<7;j++)trim.wood.box(0x918777,f,u,1.734,.231+.295*j,.245,3.451,.282)
      beam(body.wood,tar,f.pos(u,4.104,.018),f.pos(u,3.431,2.476),.182,.198)
    }
    body.get('sheet').quad(0x675f51,f.pos(x-1.42,3.488,2.55),f.pos(x-1.42,4.263,0),
      f.pos(x+1.42,4.263,0),f.pos(x+1.42,3.488,2.55),1.44,1.34)
    body.wood.box(ash,f,x,3.419,2.469,2.779,.194,.166)
  }else{
    for(const s of sides){
      raised(body.stone,sandstone,f,x+s*1.031,2.697,0,.291,3.46,.223,.047)
      for(let i=0;i<=7;i++){
        const n=.161+i*.225,y=2.14-i*.146
        trim.iron.box(iron,f,x+s*1.073,y-.48,n,.047,1.068,.046)
      }
      rod(body.iron,iron,f.pos(x+s*1.073,2.32,.081),f.pos(x+s*1.073,1.057,1.878),.046,8)
    }
    pediment(body,f,x,4.601,.267,1.457,.581,cream)
  }
}

export function admiral(work:YardWork){
  const {body,trim}=work
  const high=10.4
  for(let i=0;i<4;i++){
    const {w,f}=face(admiralty,i)
    const n=i%2?4:13
    const lights=rows(w,n,[[2.161,2.514],[6.201,2.794]],1.613)
    for(let j=0;j<n;j++){
      const v=lights[j]
      if((!i&&(j===2||j===10))||(i===3&&j===2)||(i===2&&j===6)){
        lights[j]={...v,y:1.381,w:1.756,h:3.102,type:'door',tone:teal}
        officerDoor(work,f,v.x,!i&&j===10)
        continue
      }
      lights.push({x:v.x,y:.538,w:1.413,h:.712,type:'cellar'})
    }
    elevation(work,f,w,{paint:0xe9e2d4,eave:high,sash:0x9b947e,drain:true},lights)
    for(const y of [1.525,5.356])body.stone.box(chalk,f,w*.5,y,.068,w,.196,.275)
    for(const u of [.371,w-.371]){
      for(let j=0;j<18;j++)raised(trim.stone,lime,f,u,.812+j*.513,-.027,
        .617+(j%2)*.283,.509,.139,.028)
    }
    cornice(work,f,w,high)
    if(i===2||i===0){
      const q=w/n
      for(const j of [5,6,7,8])pilaster(body,trim,f,j*q,1.621,high-.35,cream)
      const x=w*.5,half=q*1.5+.386
      body.stone.box(lime,f,x,high-.251,.146,half*2,.596,.399)
      pediment(body,f,x,high+.047,.411,half,2.429,0xd3c6ac)
      for(const s of sides){
        // Folded leaves step down towards either shoulder of the tympanum.
        for(let j=0;j<7;j++){
          const u=x+s*(.668+.308*j),h=high+.89-j*.06
          rod(trim.stone,cream,f.pos(u,h,.49),f.pos(u+s*.501,h+.253-j*.022,.59),.111-j*.007,5)
          rod(trim.stone,chalk,f.pos(u,h,.49),f.pos(u+s*.303,h-.249+j*.021,.579),.112-j*.007,5)
        }
      }
      const at=archFace(f,x,high+1.088,.616,.584)
      bead(body.stone,cream,at,.027,.421,.123)
      raised(body.stone,sandstone,f,x,high+.935,.413,1.219,1.057,.184,.081)
    }
  }
  mansard(work,admiralty,high,3.176,5.909,slate,1.624)
  stacks(work,admiralty,high+5.909,[.183,.397,.639,.811])
  for(const i of [0,2]){
    const {f,w}=face(admiralty,i)
    for(const j of [1,3,9,11])dormer(body,f,w*(j+.5)/13,high,-.197,374+j+i,true,slate)
  }
  const g=admiralty.f.point
  onDuty(g(7.23,2.394),g(6.11,3.76),4,'talk')
  onDuty(g(6.23,3.63),g(7.23,2.394),2,'watch')
}

function models(work:YardWork){
  const {body,trim}=work
  const h=15.379
  for(let i=0;i<4;i++){
    const {f,w}=face(pavilion,i)
    const count=i%2?7:4
    const windows=rows(w,count,[[1.691,2.873],[6.146,2.471],[10.592,3.712]],1.783)
    const visible=i%2?windows.filter(v=>v.y>10):windows
    if(i%2===0)for(let j=0;j<count;j++){
      const v=windows[count*2+j]
      v.rise=.763
      const ring=archFace(f,v.x,v.y+v.h-v.rise,v.w/2,v.rise)
      bead(body.stone,cream,ring,.09,.019,.167)
      body.stone.box(chalk,f,v.x,v.y+v.h+.192,.144,.271,.314,.294)
      for(const s of sides)body.stone.box(chalk,f,v.x+s*1.081,v.y+1.397,.088,.163,3.081,.167)
    }
    elevation(work,f,w,{paint:0xd9bf88,eave:h,sash:0xa99e85,drain:true},visible)
    for(const y of [1.244,5.316,9.638])body.stone.box(chalk,f,w*.5,y,.108,w+.211,.272,.314)
    for(const u of [.315,w-.315]){
      body.stone.box(sandstone,f,u,h*.5,.091,.698,h-.289,.233)
      for(let j=0;j<24;j++)raised(trim.stone,chalk,f,u,.412+j*.621,.144,.683,.603,.121,.023)
    }
    if(i%2===0){
      pediment(body,f,w*.5,h+.138,.382,w*.5+.197,3.125,chalk)
      for(const s of sides)rod(body.stone,cream,f.pos(w*(s+1)*.5,h+.142,.309),f.pos(w*.5,h+3.157,.289),.164,7)
      ring(body.iron,soot,f,w*.5,h+1.376,.428,.689,.143,0,24)
      body.wood.box(oxblood,f,w*.5,h+1.273,.443,.139,1.109,.147)
    }
    cornice(work,f,w,h)
  }
  pitched(body,pavilion.p,h+.098,5.069,slate,.416)
}

// A timber loading lantern in the lower roof slope.
export function hoist(work:YardWork,f:Frame,x:number,eave:number,tile:number){
  const {body,trim}=work
  const g=shifted(f,x,.335)
  const {pos:p}=g
  const base=eave+.023,top=base+2.274,peak=top+1.332
  body.wood.box(tar,g,0,base+1.082,-.028,2.819,2.405,.137)
  body.wood.tri(tar,p(-1.419,top,0),p(0,peak,0),p(1.419,top,0))
  for(const s of sides){
    const u=s*1.399
    body.wood.quad(tar,p(u,base,0),p(u,top,0),p(u,top,-3.52),p(u,base,-3.52))
    body.wood.box(pine,g,u,base+1.174,.043,.14,2.37,.142)
    body.roof.quad(tile,p(s*1.534,top,-3.835),p(0,peak,-3.835),p(0,peak,.384),p(s*1.534,top,.384),2.02,.994)
    beam(body.wood,ash,p(s*1.528,top,.337),p(0,peak,.337),.142,.183)
    raised(body.wood,0x64503a,g,s*.553,base+1.069,.016,1.057,2.097,.105,.032)
    for(const y of [.222,1.774])trim.iron.box(iron,g,s*.747,base+y,.141,.87,.084,.093)
  }
  body.wood.box(soot,g,0,top+.033,.897,.243,.224,2.114)
  rod(trim.iron,iron,p(0,top-.073,1.844),p(0,top-.337,1.844),.033)
  ring(trim.iron,iron,g,0,top-.369,1.844,.131,.029)
  rod(body.wood,oxblood,p(0,peak,.448),p(0,peak,-3.834),.089)
  rod(trim.iron,iron,p(0,top+.124,1.716),p(0,peak-.279,.016),.02)
}

function storehouse(work:YardWork,h:House,first:boolean){
  const {body}=work
  const high=7.894
  for(const i of [0,2]){
    const {w,f}=face(h,i)
    const count=h===stores?34:14
    const range=w-(first?7.46:8.327)
    const offset=i===(first?0:2)?0:w-range
    const g=shifted(f,offset,0)
    const lights=rows(range,count,[[1.324,1.677],[4.991,1.836]],1.305)
    const rng=random(6681+i+count)
    for(let j=0;j<count;j++){
      const pair=j%8===3||j%8===4
      const x=lights[j].x
      if(pair){
        lights[j]={x,y:.152,w:2.039,h:2.971,type:'hatch',tone:teal}
        lights[j+count]={x,y:4.096,w:1.887,h:2.736,type:'hatch',tone:teal}
        if(j%8===3)hoist(work,g,x+.13,high,ox)
      }else{
        for(const v of [lights[j],lights[j+count]]){
          v.type=rng()<.274?'hatch':'store'
          v.tone=v.type==='hatch'?0x65533d:0x918472
        }
        if(j%4===0)dormer(body,g,x,high,-.131,j+462,true,ox)
      }
    }
    elevation(work,g,range,{paint:buff,eave:high,drain:true},lights)
    body.stone.box(sandstone,g,range*.5,3.912,.048,range,.151,.208)
    // The skewed junction disappears inside the pavilion's masonry.
    wall(body.get('render'),buff,f,offset?0:range,offset||w,-.046,high)
  }
  const end=face(h,first?3:1)
  const lights=rows(end.w,5,[[1.308,1.627],[4.876,1.872]],1.313)
  if(first)lights[2]={x:end.w*.5,y:.184,w:2.379,h:3.055,type:'hatch',tone:teal}
  elevation(work,end.f,end.w,{eave:high,paint:buff},first?lights:[])
  mansard(work,h,high,3.294,6.723,ox,1.824,false)
  const {f,w}=end
  const p=f.pos
  body.stone.quad(buff,p(0,high,0),p(1.824,high+3.294,0),p(w-1.824,high+3.294,0),p(w,high,0))
  body.stone.tri(buff,p(1.824,high+3.294,0),p(w*.5,high+6.723,0),p(w-1.824,high+3.294,0))
  for(const s of sides){
    const a=w*(s+1)*.5,b=a-s*1.824
    beam(body.wood,ash,p(a,high,.107),p(b,high+3.294,.107),.133,.182)
    beam(body.wood,ash,p(b,high+3.294,.107),p(w*.5,high+6.723,.107),.133,.182)
  }
  for(const x of [w*.25,w*.5,w*.75]){
    body.wood.box(soot,f,x,high+1.648,.028,1.023,1.463,.133)
    for(let j=0;j<7;j++)work.trim.wood.box(teal,f,x,high+1.099+j*.182,.093,.982,.133,.107)
  }
}

function painters(work:YardWork){
  for(const i of [0,1,2]){
    const {w,f}=face(ancient,i)
    const n=i===1?5:18
    const lights=rows(w,n,[[1.433,2.777]],1.551)
    for(const [j,g] of lights.entries()){
      if(i===1&&j===2||i===2&&j%6===1)lights[j]={x:g.x,y:.112,w:2.366,h:3.573,type:'hatch',tone:oxblood}
      else g.type='store'
    }
    elevation(work,f,w,{paint:0xc2a581,eave:5.43,sash:0x72583e,drain:true},lights)
  }
  gabled(work,ancient,5.43,5.942,clay,0xc2a581)
  // In 1839 the theatre took a hundred feet for scene painting. Its
  // enclosed gangway runs over the canal, clear of the pedestrian quay.
  const walk=house([464.66,-177.01],[459.56,-194.92],2.373)
  work.body.wood.box(tar,walk.f,walk.w*.5,3.017,-1.187,walk.w,.337,2.543)
  for(const i of [0,2]){
    const {f,w}=face(walk,i)
    work.body.wood.box(0x6a5942,f,w*.5,3.815,0,w,1.354,.162)
    for(let j=0;j<=7;j++){
      const u=w*j/7
      work.body.wood.box(tar,f,u,4.132,0,.15,2.185,.198)
      if(!j)continue
      beam(work.body.wood,tar,f.pos(u-w/7,3.192,.114),f.pos(u,4.412,.114),.096,.113)
    }
  }
  pitched(work.body,walk.p,5.113,.908,0x715342,.181)
}

export function magazines(work:YardWork){
  models(work)
  storehouse(work,stores,true)
  storehouse(work,modern,false)
  painters(work)
}
