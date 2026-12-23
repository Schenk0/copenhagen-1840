import {DoubleSide,MeshBasicMaterial} from 'three'
import {Batch,type Frame,type P,random} from '../geometry'
import {type Chapel,cream,cutArch,pier,plaster,shadow} from '../latin/craft'
import {shifted,sides} from '../mason'
import {dress} from '../models'
import {course,raised,rod} from '../moulding'
import {fold,mould,pointed} from '../trinity/carving'
import {at,axis,back,ceiling,eave,flank,floor,front,frontDoor,landing,marches,porch,side,spring,
  stair,steps,tower,wing} from './site'
import {base,cornice,drip,face,granite,infill,lead,light,olive,pale,panes,plinth,sandstone} from './lights'

const breakY=5.144
const portalSide=2.108
const stepStone=0xac9785

function stairs(w:Chapel){
  const {body,trim}=w
  const flights=[{...stair,x:0,back:porch-.084},...sides.map(s=>({...flank,x:s*flank.centre,back:steps-.09}))]
  for(const {half,n,run,rise,count,x,back:behind} of flights){
    const dh=rise/count
    for(let i=0;i<count;i++){
      const d=(i+1)*run/count,y=rise-i*dh,edge=n+d
      let x0=x-half-d,x1=x+half+d
      if(x>0)x0=tower-.009
      if(x<0)x1=-tower+.009
      body.stone.box(stepStone,axis,(x0+x1)*.5,y-.542*dh,(behind+edge)*.5,x1-x0,1.093*dh,edge-behind)
      trim.stone.box(base,axis,(x0+x1)*.5,y-.041,(edge+behind)*.5,x1-x0+.089,.073,edge-behind+.088)
      trim.stone.box(drip,axis,(x0+x1)*.5,y-.061,edge+.047,x1-x0+.074,.031,.034)
      const tiles=2*Math.ceil((x1-x0)/4)+i%2
      for(let j=1;j<tiles;j++){
        const a=x0+(x1-x0)*j/tiles
        trim.stone.box(0x736b61,axis,a,y-.032,(edge+behind)*.5,.008,.075,edge-behind+.084)
      }
    }
  }
  for(const s of sides){
    const f=flank.centre*s
    const low=at(s*4.466,.917,porch+.144),high=at(s*1.873,2.273,porch+.144)
    rod(trim.iron,lead,low,high,.035)
    for(const [x,y] of [[4.466,.917],[1.873,2.273]]){
      rod(trim.iron,lead,at(s*x,y,porch+.144),at(s*x,y,porch-.011),.043)
    }
    body.stone.box(stepStone,axis,f,.447,steps+.147,2.947,.906,.79)
  }
}
function pilaster(w:Chapel,f:Frame,x:number){
  const high=eave-1.583
  const {body,trim}=w
  body.stone.box(base,f,x,1.313,.041,1.555,2.678,.438)
  body.stone.box(sandstone,f,x,3.664,.073,1.434,2.085,.417)
  course(body.stone,drip,f,x-.819,x+.819,3.111,[[-.56,.158],[-.424,.351],[-.32,.353],
    [-.232,.409],[-.094,.405],[-.053,.299],[.184,.292],[.231,.401],[.335,.401],[.418,.269]])
  const k=3.529
  body.stone.box(face,f,x,.5*(high+k),.159,1.127,high-k+.014,.493)
  course(trim.stone,cream,f,x-.673,x+.673,k,[[0,.364],[.051,.543],[.121,.574],[.186,.565],[.227,.512],
    [.286,.487],[.382,.473],[.403,.526],[.474,.524],[.516,.478],[.547,.404]])
  trim.stone.box(drip,f,x,high-.704,.131,1.237,.093,.691)
  trim.stone.box(face,f,x,high-.244,.144,1.485,.485,.702)
  trim.stone.box(sandstone,f,x,high-.06,.147,1.561,.154,.851)
  dress(f)('ionic',x,high-.829,.298,0,[1.459,1.448,.866],0,0,0xffedde)
}
function ashlars(w:Chapel,f:Frame,x0:number,x1:number,y:number,high:number,seed:number){
  const tones=[0xd4c4a8,0xc8b69d,sandstone,0xbfae98,0xd3c2a5,0xcab496]
  const rng=random(seed),rows=Math.ceil((high-y)/.641),dh=(high-y)/rows
  for(let i=0;i<rows;i++){
    let x=x0
    while(x<x1-.013){
      const size=.943+.634*rng(),v=x1-x<size+.531?x1:x+size
      const c=tones[Math.floor(rng()*tones.length)]
      const projection=.017+.012*rng()
      w.trim.stone.box(c,f,(x+v)*.5,y+(i+.5)*dh,projection*.5,v-x-.012,dh-.011,projection)
      x=v
    }
  }
}
function sideDoor(w:Chapel,f:Frame,x:number){
  const {body,trim}=w,low=flank.rise,h=3.983,r=1.173
  const arch=pointed(f,x,h,r,.349)
  const path:P[]=[[.252,-.037],[.264,.138],[.224,.178],[.046,.179],[.021,.151],[.014,.054]]
  mould(body.stone,face,arch,path)
  for(const s of sides)fold(body.stone,face,f,x+s*r,low,h,path.map(([v,n])=>[s*v,n]))
  body.wood.box(olive,f,x,(low+h)*.5,.02,r*2,h-low,.055)
  for(let i=0;i<16;i++)body.wood.tri(olive,f.pos(x,h,.052),arch(i/8-1,0,.052),arch((i+1)/8-1,0,.052))
  trim.stone.box(sandstone,f,x,h+.457,.154,.269,.367,.175)
  for(const s of sides){
    const u=x+s*r*.5
    for(const a of [-1,1])trim.wood.box(olive,f,u+a*(r*.5-.092),.5*(low+h),.081,.162,h-low,.093)
    for(const y of [low+.092,2.328,h-.056])trim.wood.box(olive,f,u,y,.084,r-.012,.166,.101)
    for(const [a,b] of [[low+.23,2.168],[2.491,h-.237]])raised(trim.wood,olive,f,u,(a+b)*.5,.042,r-.362,b-a,.083,.05)
    trim.iron.box(0x95764b,f,x+s*.101,2.519,.144,.069,.178,.035)
  }
}
function upperFoyer(w:Chapel){
  const {body,trim}=w,b=body.get('whitewash')
  const h=12.868
  b.box(plaster,axis,0,h,(front+steps)*.5,2*wing,.383,steps-front-1.833)
  for(const s of sides){
    const x=s*7.853
    for(let i=0;i<3;i++){
      const y=4.61+i*3.082
      b.box(shadow,axis,x,y,13.553,5.483,.153,2.378)
      trim.wood.box(0x938776,axis,x,y+.842,14.689,5.434,.113,.156)
      for(let j=0;j<=16;j++)trim.wood.box(0xa19581,axis,x-2.612+.321*j,y+.45,14.689,.071,.891,.081)
    }
    const f=side(s*portalSide,14.473,0,s)
    const r=1.163,y=4.617,d=tower-portalSide
    cutArch(b,plaster,f,0,stair.rise,r,y,ceiling,0,-d)
    for(const t of sides){
      const a=t>0?r:-3.418,k=t>0?3.418:-r
      pier(b,plaster,f,a,k,-.071,ceiling,-d*.5,d)
      fold(trim.wood,pale,f,t*r,stair.rise,y,[[0,.023],[t*.127,.064],[t*.224,.027],[t*.259,-.013]])
    }
    mould(trim.wood,pale,pointed(f,0,y,r,r),[[0,.023],[.127,.064],[.224,.027],[.259,-.013]])
    panes(w,f,0,3.572,r,y,-.132,false,true)
    body.wood.box(0x8c8274,f,0,2.123,-.193,r*2,2.914,.114)
    for(const t of sides){
      const u=t*r*.5
      for(const q of [2.236,3.114])raised(trim.wood,0xb6b0a2,f,u,q,-.138,.934,.73,.081,.034)
      trim.wood.box(shadow,f,t*.072,2.195,-.098,.094,2.817,.103)
    }
  }
}
function surround(w:Chapel){
  const g=side(0,porch,1,0),d=porch-steps
  const {body,trim}=w
  const flankDepth=1.023
  for(const s of sides){
    const a=s<0?-tower:frontDoor,b=s<0?-frontDoor:tower
    infill(w,g,a,b,-.138,eave,d,true)
    plinth(w,g,a,b)
    pilaster(w,g,s*2.617)
    pilaster(w,g,s*4.443)
    const cheek=side(s*tower,steps,0,-s)
    const l=s<0?0:-d,u=s<0?d:0
    body.stone.box(sandstone,cheek,(l+u)*.5,8.94,.014,u-l,17.988,.065)
    pilaster(w,cheek,s*-.776)
    cornice(w,cheek,l,u)
    const f=side(0,steps,1,0)
    const x=s<0?-wing:tower,z=s<0?-tower:wing
    light(w,f,x,z,{u:s*flank.centre,depth:flankDepth,low:4.778,r:1.248,stone:true},-.143)
    sideDoor(w,f,s*flank.centre)
    cornice(w,f,x,z)
    const wall=side(s*wing,(steps+front)*.5,0,-s),half=(steps-front)*.5
    light(w,wall,-half,half,{u:0,r:1.061,depth:1.176,low:5.186,stone:true},-.147)
    cornice(w,wall,-half,half)
    plinth(w,wall,-half,half)
    ashlars(w,f,s<0?-wing:tower,s<0?-9.62:6.469,.06,16.407,s+18)
    ashlars(w,f,s<0?-6.469:9.62,s<0?-tower:wing,.06,16.407,s+41)
    ashlars(w,g,a,b,.484,2.654,s+671)
    ashlars(w,g,s<0?-tower:1.839,s<0?-1.839:tower,3.531,16.417,s+78)
  }
  light(w,g,-frontDoor,frontDoor,{u:0,r:1.042,depth:d,head:spring,low:9.112,stone:true},6.433)
  cornice(w,g,-tower,tower)
  const round=body.stone
  cutArch(round,face,g,0,stair.rise,frontDoor,breakY,6.486,.006,-d)
  const arch=pointed(g,0,breakY,frontDoor,frontDoor)
  const profile:P[]=[[.641,-.038],[.652,.131],[.616,.224],[.588,.264],[.551,.231],[.499,.217],
    [.416,.302],[.349,.332],[.299,.297],[.269,.176],[.058,.173],[0,.087],[0,-.041]]
  mould(round,face,arch,profile,24)
  for(const s of sides){
    fold(round,face,g,s*frontDoor,stair.rise,breakY,profile.map(([x,z])=>[x*s,z]))
    for(const [y,h] of [[1.576,.514],[4.969,.351],[5.131,.111]]){
      trim.stone.box(drip,g,s*(frontDoor+.353),y,.128,.813,h,.573)
    }
  }
  const i=shifted(g,0,-d)
  trim.wood.box(olive,i,0,breakY,-.029,2.687,.126,.132)
  for(let j=0;j<20;j++){
    const a=j/10-1,c=a+.1
    const l=arch(a,0,-.196),r=arch(c,0,-.196),o=g.pos(0,breakY,-.196)
    body.get('crownGlass').tri(0xd1dad6,o,l,r)
    w.windows.tri(0xf8f8fb,o,l,r)
  }
  for(const k of [.255,.719,frontDoor-.056]){
    mould(trim.iron,lead,arch,[[k-frontDoor-.029,-.186],[k-frontDoor+.029,-.132],
      [k-frontDoor+.055,-.187],[k-frontDoor+.055,-.242]],24)
  }
  for(let i=0;i<=8;i++)rod(trim.iron,lead,arch(i/4-1,.737-frontDoor,-.149),arch(i/4-1,-.078,-.149),.019,5)
  // Daylight admitted through the fully open central door.
  const source=new Batch()
  source.quad(0xffffff,g.pos(-frontDoor,stair.rise,-.154),g.pos(-frontDoor,breakY,-.154),
    g.pos(frontDoor,breakY,-.154),g.pos(frontDoor,stair.rise,-.154))
  const aperture=source.mesh(body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(aperture){aperture.visible=false;aperture.name='Christians door'}
}

export function portico(w:Chapel){
  stairs(w)
  surround(w)
  upperFoyer(w)
  const {body,trim}=w,b=body.get('whitewash')
  for(const s of sides){
    const a=s<0?-wing:frontDoor,z=s<0?-frontDoor:wing
    pier(b,plaster,axis,a,z,0,ceiling,(back+front)*.5,front-back)
  }
  cutArch(b,plaster,axis,0,floor,frontDoor,5.311,ceiling,back,front)
  b.box(shadow,axis,0,17.046,(steps+front)*.5,wing*2,1.168,steps-front)
  body.stone.box(granite,axis,0,stair.rise*.5-.011,(porch+front)*.5,2*tower,stair.rise+.019,porch-front)
  b.box(shadow,axis,0,landing-.491,(marches[1].n+front)*.5,portalSide*2,.977,marches[1].n-front)
  b.box(shadow,axis,0,floor-.516,(marches[0].n+back)*.5,frontDoor*2,1.027,marches[0].n-back)
  for(const [i,{top,n,run,rise,count}] of marches.entries()){
    const width=i===0?frontDoor:portalSide
    for(let j=0;j<count;j++){
      const y=top-j*rise/count,a=n+j*run/count
      body.stone.box(base,axis,0,y-.178,a+run/count*.5,width*2,.356,run/count+.012)
      trim.stone.box(drip,axis,0,y-.048,a+run/count*.5+.013,width*2,.096,run/count+.056)
    }
  }
}
