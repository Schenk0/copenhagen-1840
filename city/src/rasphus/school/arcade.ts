import {face} from '../../frelsers/site'
import {type Frame,type P,along} from '../../geometry'
import {legend,sides,shifted,wall} from '../../mason'
import {beam} from '../../timbers'
import {course,raised,rod} from '../../moulding'
import {head,line,panel,reveal,surround} from '../../nikolaj/masonry'
import {mezzanine} from '../../windows'
import {type Works,base,elevation,iron} from '../building'
import {dormer,pitch,stack} from '../tile'
import {
  arcade,archRadius,bench,depth,dwelling,forge,front,gates,gateWidth,half,
  smithyDepth,span,spring,stable,step,street,
} from './site'

const plaster=0xe6d09f,lime=0xded1b7,stone=0xaf9e85,green=0x51604e
const top=4.716,eave=8.097
const yard=forge,outside=face(street,0,street,-1)

function passage(w:Works,g:Frame,l:number,r:number,x:number,radius:number,shoulder:number,height:number,d:number,entry=false){
  const opening={x,r:radius,y:-.053,spring:shoulder}
  const chain=line(opening)
  const strip:P[]=[[l,-.053],...chain,[r,-.053],[r,height],[l,height]]
  panel(w.main.get('render'),entry?0xe1cfac:plaster,g,strip)
  panel(w.main.get('render'),entry?0xd4be9b:0xab987c,g,strip,-d)
  reveal(w.main.stone,entry?0xb3a081:stone,g,chain,0,chain,-d)
  for(const s of sides){
    const u=x+radius*s
    if(s<0)base(w,g,l,u,0x897865,.397)
    else base(w,g,u,r,0x897865,.397)
    w.main.stone.box(stone,g,u+s*.084,shoulder*.5,.014,.168,shoulder+.031,.083)
    w.joinery.stone.box(0xb9a68c,g,u+s*.127,shoulder-.071,.026,.29,.145,.165)
    w.joinery.iron.post(iron,g.point(u+s*.066,.097),.073,.241,.056,.067)
    w.joinery.stone.post(0x88796b,g.point(u+s*.066,.097),.019,.481,.106,.066)
  }
  head(w.joinery.stone,entry?stone:0xc2b39b,g,opening,.019,entry?.284:.192,0,.056,entry?19:13)
  surround(w.joinery.stone,entry?0x9b8a73:0xb8a789,g,opening,0,[[.031,0],[.031,.057],[.079,.121],[.124,.121],[.124,-.012]])
}

function gate(w:Works,c:number){
  const left=c<0?stable:half,right=c<0?-half:dwelling,h=5.023
  const r=gateWidth*.5
  passage(w,outside,-right,-left,-c,r,2.844,h,.651,true)
  const f=shifted(outside,-c,0)
  course(w.main.stone,0xb3a284,f,c-right,c-left,h,[
    [-.213,0],[-.194,.127],[-.074,.167],[.027,.272],[.033,-.857],[-.11,-.812],[-.191,-.652]
  ])
  w.main.roof.quad(0x8c5841,f.pos(c-right,h,.237),f.pos(c-right,h+.21,-.831),
    f.pos(c-left,h+.21,-.831),f.pos(c-left,h,.237),(right-left)*.428,.51)
  for(const s of sides){
    const angle=c<0?.132:-.043
    const a=f.point(s*(r-.04),-.594)
    const b=f.point(s*(r+.048+angle),-.594-r)
    const door=along(a,b)
    for(let i=0;i<8;i++){
      const u=r*(i+.5)/8
      const t=2.709+Math.sqrt(1-(1-u/r)**2)*r
      w.main.wood.box(i%2?green:0x475243,door,u,t*.5+.052,0,r/8-.005,t-.137,.097)
    }
    for(const y of [.311,1.58,2.714]){
      w.main.wood.box(0x4d5744,door,r*.5,y,0,r,.134,.18)
      w.joinery.iron.box(iron,door,r*.284,y,0,r*.593,.079,.208)
      rod(w.trim.iron,iron,door.pos(.152,y-.014,-.122),door.pos(.152,y-.014,.132),.024)
    }
    beam(w.joinery.wood,0x584e39,door.pos(.089,1.45,.055),door.pos(r-.093,.424,.055),.127,.075)
  }
  if(c>0)legend(w.joinery,f,0,4.604,.142,3.349,.523,['Kgl. Veterinairskole'])
  else raised(w.main.stone,0xcbbb9f,f,0,4.308,.061,.446,.519,.136,.041)
}

// Lower casements are transparent and pass direct sunlight. The upper
// storey is closed to the player and uses the ordinary inhabited windows.
function light(w:Works,f:Frame,x:number,width:number,thickness:number){
  const p=f.pos,y=1.177,t=3.519,n=-thickness*.42
  const l=x-width*.5,r=x+width*.5
  for(const u of [l,r])w.main.stone.quad(0xae9e88,p(u,y,0),p(u,t,0),p(u,t,-thickness),p(u,y,-thickness))
  w.main.stone.quad(0xb39f81,p(l,t,0),p(r,t,0),p(r,t,-thickness),p(l,t,-thickness))
  w.main.stone.box(0xb8a68b,f,x,y-.068,-thickness*.5,width+.217,.136,thickness+.254)
  w.main.get('crownGlass').quad(0xc0ad87,p(l,y,n),p(l,t,n),p(r,t,n),p(r,y,n),4,6)
  for(let i=0;i<=4;i++)w.joinery.wood.box(0x76644b,f,l+width*i*.25,(y+t)*.5,n,i%2?.024:.071,t-y,.089)
  for(let i=0;i<=6;i++)w.joinery.wood.box(0x8b7557,f,x,y+(t-y)*i/6,n,width,i%3?.024:.061,.091)
}

function workroom(w:Works,g:Frame,length:number,bays:number,thickness:number,side=false){
  const gap=length/bays,width=side?1.187:1.291
  const b=w.main.get('render')
  for(const n of [0,-thickness]){
    const c=n?0xc2ac8b:plaster
    wall(b,c,g,0,length,-.05,1.177,n)
    wall(b,c,g,0,length,3.519,top,n)
    for(let i=0;i<bays;i++){
      const x=gap*(i+.5)
      const blank=side&&i===0
      wall(b,c,g,i*gap,blank?x:x-width*.5,1.177,3.519,n)
      wall(b,c,g,blank?x:x+width*.5,(i+1)*gap,1.177,3.519,n)
      if(!n&&!blank)light(w,g,x,width,thickness)
    }
  }
  base(w,g,0,length,0x998474,.377)
  loft(w,g,length,bays)
}

function loft(w:Works,g:Frame,width:number,count:number){
  elevation(w,g,width,count,{eave,tone:plaster,foot:top,plinth:false,
    rows:[{bottom:5.329,height:1.519,width:1.41,palette:0x705841,room:mezzanine}],trim:lime})
  course(w.main.stone,0xc7b99f,g,0,width,4.707,[
    [-.045,-.029],[-.03,.044],[.061,.077],[.072,-.018]
  ])
}

// Six low segmental barrel vaults spring from the arcade and continue
// across the workshop. A tie bar links each pair of imposts.
function vaults(w:Works){
  const y=3.418
  for(let j=0;j<6;j++){
    const u=-half+step*(j+.5)
    const x=(i:number)=>u-.5*step*Math.cos(Math.PI*i/16)
    const at=(i:number,d:number)=>yard.pos(x(i),y+.998*Math.sin(Math.PI*i/16),-d)
    for(let i=0;i<16;i++){
      w.main.get('whitewash').quad(0xc4b49a,at(i,.523),at(i+1,.523),at(i+1,smithyDepth),at(i,smithyDepth),.143,4.278)
    }
    for(const d of [arcade,smithyDepth-.012]){
      const arch=Array.from({length:17},(_,i):P=>[x(i),y+.998*Math.sin(Math.PI*i/16)])
      panel(w.main.stone,0xa58f72,yard,[[x(0),top],...arch,[x(16),top]],-d)
    }
    rod(w.joinery.iron,0x5c4a3c,yard.pos(u-step*.5,3.266,-1.031),yard.pos(u+step*.5,3.266,-1.031),.022)
    if(j){
      const k=u-step*.5
      w.main.stone.box(0x988367,yard,k,y-.043,-depth*.5,.216,.281,depth-.971)
      for(const d of [arcade,smithyDepth])w.main.stone.box(0x927c66,yard,k,y-.22,-d,.313,.279,.398)
    }
  }
  w.main.get('graniteSetts').quad(0xb9a99a,yard.pos(-half,.031,0),yard.pos(-half,.031,-depth),
    yard.pos(half,.031,-depth),yard.pos(half,.031,0),span*.314,depth*.316)
}

export function smithy(w:Works){
  for(const c of gates)gate(w,c)
  for(let i=0;i<6;i++){
    const l=-half+step*i
    passage(w,yard,l,l+step,l+step*.5,archRadius,spring,top,arcade)
    if(i>0)raised(w.main.stone,0x9e8d73,yard,l,4.294,.014,.239,.237,.061,.027)
  }
  loft(w,shifted(yard,-half,0),span,6)
  workroom(w,shifted(outside,-half,0),span,6,depth-smithyDepth)
  workroom(w,face(front,half,street,half),depth,4,.492,true)
  workroom(w,face(street,-half,front,-half),depth,4,.492,true)
  vaults(w)
  pitch(w,shifted(yard,0,.324),{x:-half-.327,length:span+.654,depth:depth+.648,
    eave,rise:3.951,hip:4.758,tile:0x7d4838})
  for(const s of sides)stack(w,yard,s*bench,-depth*.5,eave+3.951,0xd7c59f,.897)
  dormer(w,yard,0,eave+.49,-.694,0xae9b77,true)
  dormer(w,outside,0,eave+.49,-.694,0xa59275,true)
}
