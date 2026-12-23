import type {Group} from 'three'
import {type Frame} from '../geometry'
import {arch,archFace,shifted,shutters,sides} from '../mason'
import {rod} from '../moulding'
import {Works,elevation,window} from '../rasphus/building'
import {dormer,stack} from '../rasphus/tile'
import {elevation as office, type Bay} from '../holmen/yard/exterior'
import {pierced,type Hole} from '../palace/masonry'
import {panel} from '../nikolaj/masonry'
import {dress} from '../models'
import {beam} from '../timbers'
import {prop} from '../world'
import {rect} from '../frelsers/site'
import {bellHouse,countingHouse,sailmaker} from './site'
import {chalk,finish,hatch,hood,iron,oak,roof,sidesOf} from './joinery'

function door(w:Works,f:Frame,x:number){
  const spring=3.715,reach=1.386
  const p=f.pos
  arch(w.joinery.stone,0xb9a484,archFace(f,x,spring,.663,.321),0,.136,-.011,.127,9)
  for(const s of sides){
    const u=x+s*.872
    w.main.stone.box(0xcbb794,f,x+s*.73,2.462,.039,.159,2.558,.159)
    for(const i of [0,2,5]){
      const n=.196+i*.234,y=1.068-i*.178
      rod(w.joinery.iron,iron,p(u,y-.072,n),p(u,y+.798,n),.023)
      w.trim.iron.post(iron,f.point(u,n),y+.784,y+.895,.04,.063)
    }
    rod(w.joinery.iron,iron,p(u,1.869,.171),p(u,.961,reach),.031)
  }
  prop(rect(f,x-.912,x+.912,0,reach+.12))
}

// Haffner's gouache shows a ten-window upper floor but two entrances
// and an extra light below. The 1873 addition does not belong here.
function officeHouse(w:Works){
  const r=countingHouse,eave=8.67,rise=5.694
  for(const [side,{f,width,end}] of sidesOf(r).entries()){
    const n=end?4:11,up=end?4:10
    const bays:Bay[]=[]
    for(let i=0;i<n;i++){
      const x=width*(i+.5)/n
      if(!side&&(i===2||i===7)){
        bays.push({x,y:1.068,w:1.312,h:2.965,rise:.318,tone:0x493227,type:'door'})
        door(w,f,x)
        continue
      }
      bays.push({x,y:.316,w:.947,h:.718,type:'cellar'})
      bays.push({x,y:1.831,w:1.179,h:2.175})
      if(!side&&[0,4,9].includes(i))shutters(w.joinery,f,x,1.831,1.179,2.175,0x717c66)
    }
    for(let i=0;i<up;i++)bays.push({x:width*(i+.5)/up,y:5.584,w:1.134,h:1.902})
    office({body:w.main,trim:w.joinery},f,width,{eave,paint:0xe6cc9f,cap:chalk,sash:0xd9d3ba,base:.157,drain:true},bays)
    if(!end)for(const d of [.199,.498,.801])dormer(w,f,width*d,eave+.576,-.817,0x625448,true)
  }
  roof(w,r,eave,rise,0xa65b3b,4.939)
  for(const u of [.243,.501,.763])stack(w,r.face,r.w*u,-r.depth*.5,eave+rise-.19,0xc0ad90)
}

function lattice(w:Works,f:Frame,width:number,count:number,lines:number[],tone:number,braces=false){
  const step=width/count
  const bottom=lines[0],top=lines.at(-1)!
  for(let i=0;i<=count;i++){
    const u=Math.max(.052,Math.min(width-.052,i*step))
    w.main.wood.box(tone,f,u,(bottom+top)*.5,.018,.134,top-bottom,.129)
    if(!braces||i%4!==0||i+1>=count)continue
    for(let j=2;j<lines.length;j+=2){
      const a=i%8?u+step:u,b=i%8?u:u+step
      beam(w.joinery.wood,tone,f.pos(a,lines[j-2],.013),f.pos(b,lines[j],.013),.103,.121)
    }
  }
  for(const y of lines)w.main.wood.box(tone,f,width*.5,y,.023,width,.124,.144)
}

function framedDormer(w:Works,g:Frame,span:number,foot:number,head:number,peak:number,
  reach:number,tone:number){
  const mid=span*.5,y=foot+(head-foot)*.373
  elevation(w,g,span,3,{eave:head-.089,trim:0,foot,tone,plinth:false,
    rows:[{bottom:y,height:head-y-.235,width:span*.231,palette:0x6a4832}]})
  lattice(w,g,span,3,[foot,y-.031,head],0x593a29)
  hood(w,g,span,foot,head,peak,reach,tone,0x9e4c33)
  for(const s of sides){
    beam(w.main.wood,oak,g.pos(mid+s*mid,head,.042),g.pos(mid,peak,.042),.121,.153)
    w.main.wood.box(oak,g,mid+s*.561,head+.406,.036,.119,.903,.113)
  }
  w.main.wood.box(oak,g,mid,(head+peak)*.5,.071,.13,peak-head,.146)
  w.main.wood.box(0x34251a,g,mid,head+.491,.031,.749,.511,.071)
}

function bellLoft(w:Works){
  const r=bellHouse,eave=7.445,rise=6.963,tone=0xceae7c,doors=0x8e4733
  const roofPeak=eave+rise
  for(const [side,{f,width,end}] of sidesOf(r).entries()){
    const n=end?4:6,pitch=width/n
    const cuts:Hole[]=[]
    for(let i=0;i<n;i++){
      const x=pitch*(i+.5)
      const active=!side&&(i===3||i===4)
      const o={x,y:.227,w:pitch*.822,h:3.162}
      cuts.push(o)
      hatch(w,f,o,doors,active?.185:0)
      for(const s of sides){
        const o={x:x+s*pitch*.25,y:4.513,w:pitch*.384,h:2.492}
        cuts.push(o)
        hatch(w,f,o,doors,!side&&i===2&&s>0?.436:0)
      }
    }
    pierced(w.main.get('render'),f,width,tone,eave,cuts)
    for(let i=0;i<=n;i++){
      const u=Math.max(.056,Math.min(width-.056,i*pitch))
      w.main.wood.box(0x613b28,f,u,eave*.5,.076,.193,eave,.207)
    }
    for(const y of [.172,3.54,4.394,eave-.144])w.main.wood.box(0x57412a,f,width*.5,y,.067,width,.185,.182)
    for(let i=0;i<n;i++){
      w.main.wood.box(oak,f,pitch*(i+.5),5.371,.053,.166,3.803,.159)
      w.main.wood.box(oak,f,pitch*(i+.5),.212,.079,pitch*.217,.341,.276)
    }
    if(!end){
      for(const q of [.22,.78]){
        framedDormer(w,shifted(f,width*q-1.947,-.143),3.894,eave-.046,eave+2.831,eave+4.738,4.613,tone)
      }
      framedDormer(w,shifted(f,width*.5-1.897,-2.962),3.794,eave+2.792,eave+5.183,roofPeak-.021,3.704,tone)
    }
  }
  roof(w,r,eave,rise,0x97452d,4.904)
  const f=r.face,x=r.w*.504
  const b=w.main.wood
  for(const s of sides)beam(b,oak,f.pos(x+s*.726,6.886,.151),f.pos(x+s*.217,7.815,.965),.109,.117)
  b.box(oak,f,x,7.888,.497,.955,.188,1.53)
  for(const [a,d,r1,r2] of [[7.35,7.408,.304,.295],[7.408,7.547,.282,.206],[7.547,7.776,.206,.161]])
    w.main.iron.post(0x847345,f.point(x,.934),a,d,r1,r2,14)
  rod(w.joinery.wood,0x957554,f.pos(x,7.644,.931),f.pos(x,3.957,.188),.017)
}

function loftGable(w:Works,g:Frame,span:number,knee:number,top:number,tint:number,timber:number){
  const half=span*.5
  const foot=(y:number)=>half*(y-knee)/(top-knee)
  const b=w.main.get('render')
  let last=knee
  for(const [y,h,count] of [[knee+.771,1.441,2],[knee+2.749,1.081,1]]){
    const z=y+h,u=foot(z)
    panel(b,tint,g,[[foot(last),last],[u,z],[u,last]])
    panel(b,tint,g,[[span-foot(last),last],[span-u,z],[span-u,last]])
    elevation(w,g,span-2*u,count===1?[half-u]:[half-u-1.156,half-u+1.156],{eave:z-.089,
      foot:last,tone:tint,start:u,trim:0,plinth:false,rows:[{bottom:y,height:h,width:.924,palette:0xe1d6b9}]})
    for(const s of sides){
      const x=half+s*(count===2?1.77:.591)
      w.main.wood.box(timber,g,x,(last+z)*.5,.043,.124,z-last,.126)
    }
    for(const v of [y-.036,z+.039])w.main.wood.box(timber,g,half,v,.035,span-2*foot(v),.129,.14)
    last=z
  }
  panel(b,tint,g,[[foot(last),last],[half,top],[span-foot(last),last]])
  w.main.wood.box(timber,g,half,(last+top)*.5,.038,.128,top-last,.142)
  for(const s of sides){
    const u=half+s*.59
    w.main.wood.box(timber,g,u,knee+(last-knee)*.5,.054,.149,last-knee,.122)
    beam(w.main.wood,timber,g.pos(half+s*half,knee,.082),g.pos(half,top,.082),.157,.159)
  }
}

function sailLoft(w:Works){
  const r=sailmaker,eave=6.732,top=13.496,tint=0xe3d6b9,timber=0x503122
  for(const [i,{f,width,end}] of sidesOf(r).entries()){
    const pitch=width/(end?8:10)
    const lights=(end?[1.5,2.5,5.5]:[1.5,2.5,4.5,5.5,7.5,8.5]).map(d=>d*pitch)
    const a=lights.map(x=>({x,y:1.468,w:.937,h:1.727}))
    const holes:Hole[]=[]
    for(const [j,o] of a.entries()){
      if(!i&&j===2){
        holes.push({x:o.x,y:.361,w:.972,h:2.83})
        continue
      }
      holes.push(o)
    }
    holes.push(...a.map(o=>({...o,y:4.513})))
    pierced(w.main.get('render'),f,width,tint,eave,holes)
    for(const [j,o] of holes.entries()){
      if(o.y<1){
        hatch(w,f,o,0x3e463f,0)
        continue
      }
      window(w,f,{x:o.x,y:o.y,h:o.h,width:o.w,colour:0xe3d3b9},i*27+j)
    }
    w.main.stone.box(0x533f31,f,width*.5,.317,.011,width,.778,.161)
    const ks=[.681,1.392,3.266,3.593,4.403,6.331,eave]
    for(const v of ks){
      if(!i&&v<3.23){
        for(const [a,b] of [[0,4*pitch],[5*pitch,width]])w.main.wood.box(timber,f,(a+b)*.5,v,.023,b-a,.151,.148)
      }else w.main.wood.box(timber,f,width*.5,v,.023,width,.129,.15)
    }
    for(let j=0;j<=(end?8:10);j++)w.main.wood.box(timber,f,j*pitch,eave*.5,.018,.133,eave,.124)
    for(const j of [0,1]){
      const m=j?width:0,n=j?-pitch:pitch
      for(const base of [.719,3.627])beam(w.main.wood,timber,f.pos(m+n,base,.051),f.pos(m,base+2.647,.051),.122,.13)
    }
    if(end)loftGable(w,f,width,eave,top,tint,timber)
    else{
      const k=shifted(f,2*pitch,.122)
      const width=6*pitch
      lattice(w,k,width,6,[eave,7.223,8.839],timber)
      elevation(w,k,width,6,{eave:8.784,tone:tint,trim:0,plinth:false,foot:eave,
        rows:[{bottom:7.284,height:1.442,width:.91,palette:chalk}]})
      hood(w,k,width,eave-.141,8.856,top-.394,r.depth*.5,tint,0x9d5037)
      for(const s of sides)beam(w.main.wood,timber,k.pos(width*(1+s)*.5,8.807,.041),k.pos(width*.5,top-.431,.041),.199,.181)
      w.main.wood.box(timber,k,width*.5,10.681,.019,.131,3.619,.161)
    }
  }
  roof(w,r,eave,top-eave,0xad5335)
  stack(w,r.face,2.633,-r.depth*.5,top+.318,0xe3d3af)
  dress(r.face)('sconce',4.72,2.67,.22,0,.761)
}

export function lofts(parent:Group){
  const w=new Works()
  officeHouse(w)
  bellLoft(w)
  sailLoft(w)
  finish(parent,w,'Andreas Bjørns Gaard',countingHouse.face.point(10.713,-12.558))
}
