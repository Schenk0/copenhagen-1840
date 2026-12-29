import * as T from 'three'
import {prop,overheadGate} from './world'
import {Batch,type Frame,frame} from './geometry'
import {type Work,wall,sides,shifted,archFace,arch,bead} from './mason'
import {ashlar,cream,red,umber,shield,curl,light,herm,sill} from './renaissance'
import {type YardWork} from './wing'
import {course,raised,rod} from './moulding'
import {dress} from './models'
import {ionicColumn,pediment} from './order'
import {porticoHeight} from './boursePlan'
import {paint} from './materials'
import {cornerFlue,shoulder} from './bourseStone'

const marble=0x6a726f
const bronze=0xac8548
const oak=0x523626
const slate=0x443938

// Abridged lettering from the old west tablet in Den Danske Vitruvius.
function inscription(b:Work,f:Frame){
  const map=paint(1024,640,g=>{
    g.fillStyle='#31333e'
    g.fillRect(0,0,1024,640)
    g.lineWidth=4
    g.strokeStyle='#ad8953'
    g.strokeRect(17,17,990,606)
    g.lineWidth=1.5
    g.strokeRect(28,27,968,584)
    g.fillStyle='#ead7a4'
    g.textBaseline='middle'
    g.textAlign='center'
    for(const [text,y,size] of [
      ['✦',85,42],['BYRSAM QVAM VIDES DANICAM',169,48],
      ['CHRISTIANVS IV',263,94],['DANORVM NORVEGORVM SLAVORVM GOTHORVMQVE',352,32],
      ['REX POTENTISSIMVS',406,37],['SACRATAM DICATAMQVE VOLVIT',484,31],
      ['ANNO A CHRISTO NATO  1 6 2 4',552,42]
    ] as const){
      g.font=size+'px "Times New Roman",serif'
      g.fillText(text,512,y,905)
    }
  },23)
  const face=new Batch()
  const at=f.pos
  face.quad(0xffffff,at(1.233,10.717,.579),at(1.233,12.328,.579),at(-1.233,12.328,.579),at(-1.233,10.717,.579))
  face.mesh(b.group,new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.693}),false)
  const monogram=paint(512,512,g=>{
    g.fillStyle='#283555'
    g.fillRect(0,0,512,512)
    g.font='bold 434px Georgia, serif'
    g.textBaseline='middle'
    g.textAlign='center'
    g.fillStyle='#e7c284'
    g.fillText('C',246,283)
    g.font='bold 276px Georgia, serif'
    g.fillText('4',260,291)
  },12)
  const disk=new Batch()
  const y=13.611
  for(let i=0;i<36;i++){
    const a=2*Math.PI*i/36,d=2*Math.PI*(i+1)/36
    const p=(t:number)=>at(-.331*Math.cos(t),y+.331*Math.sin(t),.697)
    const uv=(t:number):[number,number]=>[.5+.5*Math.cos(t),.5+.5*Math.sin(t)]
    disk.tri(0xffffff,at(0,y,.697),p(a),p(d),[.5,.5],uv(a),uv(d))
    rod(b.iron,bronze,p(a),p(d),.032)
  }
  disk.mesh(b.group,new T.MeshStandardMaterial({map:monogram,side:T.DoubleSide,roughness:.499}),false)
  for(const s of sides)curl(b,f,s*.595,13.479,.621,s,.206)
  b.iron.box(bronze,f,0,y+.34,.738,.518,.103,.119)
  for(let j=0;j<5;j++){
    const x=(j-2)*.116
    rod(b.iron,bronze,at(x,y+.379,.733),at(x*1.416,y+.489,.735),.041,8)
  }
}

function door(work:YardWork,f:Frame,y:number,opening:number){
  const {body,trim}=work
  const head=y+2.807
  const {pos}=f
  const at=archFace(f,0,head,opening,opening)
  const wallColour=0x332820
  // Curved fanlight above the panelled leaves.
  const at0=pos(0,head,.172)
  for(let i=0;i<30;i++){
    const a=Math.PI*i/30,b=Math.PI*(i+1)/30
    body.wood.tri(0x454648,at0,at(a,0,.172),at(b,0,.172))
    if(i%3===0)rod(trim.wood,0xa39378,at0,at(a,0,.218),.021)
  }
  bead(trim.wood,0xad9776,at,-opening*.47,.193,.038)
  bead(body.stone,cream,at,0,.151,.117)
  arch(trim.stone,ashlar,at,.148,.241,.15,.348,13)
  bead(trim.stone,cream,at,.34,.394,.071)
  const v=head+opening+1.059
  body.stone.box(ashlar,f,0,v-.299,.361,5.128,.544,.636)
  shield(trim,f,0,v-.246,.718,1.291,.318)
  for(const s of sides){
    const u=opening*.5
    const leaf=frame(f.point(s*opening,.193),-f.dz,f.dx)
    const face=s<0?leaf:frame(leaf.point(opening,0),-leaf.dx,-leaf.dz)
    body.wood.box(wallColour,leaf,u,(head+y)*.5,0,opening,head-y,.124)
    for(const [h,height] of [[.453,.571],[1.37,.812],[2.297,.778]]){
      const size=opening*.751
      raised(trim.wood,oak,face,u,y+h,.059,size,height,.064,.036)
      raised(trim.wood,slate,face,u,y+h,.122,size-.144,height-.141,.016,.009)
      raised(trim.wood,0x67452e,face,u,y+h,.136,size-.213,height-.192,.028,.019)
    }
    for(const x of [.051,opening-.048])trim.wood.box(oak,face,x,(head+y)*.5,.072,.095,head-y,.099)
    const x=s*(opening+.195)
    body.stone.box(ashlar,f,x,(head+y)*.5,.229,.353,head-y,.611)
    trim.stone.box(cream,f,x,head,.259,.449,.162,.713)
    if(s<0)dress(face)('latch',opening-.088,y+1.05,.132,0,1.243)
    else dress(face)('knocker',u,y+1.721,.166,0,1.34)
    body.stone.box(ashlar,f,s*(opening+.109),y+1.402,-.436,.199,2.805,.881)
  }
  body.stone.box(umber,f,0,head+.031,-.427,opening*2+.317,.123,.988)
  body.stone.box(ashlar,f,0,y-.037,-.312,2*opening+.11,.084,1.174)
  body.wood.box(slate,f,0,head,.154,opening*2,.124,.258)
  return v
}

function portal(work:YardWork,f:Frame,west:boolean){
  const {body,trim}=work
  const y=west?porticoHeight:.067
  const top=door(work,f,y,1.041)
  const footprint=(a:number,b:number,n:number)=>[f.point(a,0),f.point(b,0),f.point(b,n),f.point(a,n)]
  overheadGate(footprint(-1.197,1.197,-1.102),y+2.691)
  for(const s of sides)prop(footprint(s*1.206,s*3.212,1.023))
  overheadGate(footprint(-3.221,3.221,1.163),y+2.691)
  const c=body.stone
  for(const s of sides){
    const x=s*2.444
    c.box(ashlar,f,x,y+.657,.406,1.049,1.328,.861)
    raised(trim.stone,cream,f,x,y+.69,.779,.599,.814,.099,.034)
    for(const u of [1.617,2.822]){
      const n=u>2?.334:.599
      c.box(ashlar,f,s*u,y+.625,n,.742,1.276,.817)
      c.box(cream,f,s*u,y+1.218,n,.827,.198,.89)
      ionicColumn(body,trim,f,s*u,n,y+1.292,top-y-1.785,u>2?ashlar:marble,.659)
    }
    const a=archFace(f,x*.893,y+2.704,.326,.409)
    bead(trim.stone,cream,a,0,.714,.088)
    for(let i=0;i<15;i++){
      const v=i*Math.PI/15,w=(i+1)*Math.PI/15
      trim.stone.tri(umber,f.pos(x*.893,y+2.704,.723),a(v,0,.723),a(w,0,.723))
    }
    for(const d of sides)trim.stone.box(cream,f,x*.893+.371*d,y+1.983,.749,.092,1.441,.127)
  }
  c.box(ashlar,f,0,top-.099,.281,6.311,.242,1.596)
  course(c,cream,f,-3.304,3.304,top+.018,[[0,-.183],[0,1.072],[.099,1.156],[.182,1.156],[.224,-.017]])
  if(!west){
    // Koch's 1830s stair leaves a light in the old first-floor opening.
    // Return the jambs to the window and close the gap above its lintel.
    for(const [a,d] of [[top,6.137],[8.693,10.034]])wall(body.get('red'),red,f,-1.041,1.041,a,d)
    for(const s of sides){
      const x=2.274*s
      c.box(ashlar,f,x,5.63,.304,.897,.908,.813)
      raised(trim.stone,cream,f,x,5.634,.673,.632,.581,.121,.043)
      ionicColumn(body,trim,f,x,.455,6.074,3.271,ashlar,.661)
      c.box(ashlar,f,x,9.49,.324,.944,.374,.932)
    }
    c.box(ashlar,f,0,9.71,.222,5.832,.176,.861)
    course(c,cream,f,-3.024,3.024,9.849,sill)
    pediment(trim,f,0,8.805,.212,1.811,.499,ashlar)
  }
  c.box(ashlar,f,0,10.122,.421,4.661,.424,.887)
  course(c,cream,f,-2.433,2.433,10.364,[[-.093,-.035],[-.086,.874],[-.018,.967],[.049,.975],[.077,.059]])
  c.box(cream,f,0,11.44,.274,4.212,2.541,.543)
  for(const s of sides){
    ionicColumn(body,trim,f,s*1.907,.732,10.42,2.249,marble,.454)
    curl(trim,f,2.306*s,10.898,.406,s,.369)
    for(let j=0;j<7;j++){
      const x=1.432*s
      const h=10.881+j*.232
      raised(trim.stone,ashlar,f,x,h,.551,.181,.151,.096,.029)
      for(const d of sides)rod(trim.stone,cream,f.pos(x,h-.063,.681),f.pos(x+d*.122,h+.059,.602),.032)
    }
  }
  c.box(ashlar,f,0,12.821,.373,4.781,.287,1.171)
  raised(c,cream,f,0,12.961,.011,4.897,.184,1.091,.055)
  const a=archFace(f,0,12.996,1.113,1.102)
  for(let i=0;i<25;i++){
    c.tri(cream,f.pos(0,12.993,.503),a(i*Math.PI/25,0,.503),a((i+1)*Math.PI/25,0,.503))
  }
  arch(trim.stone,ashlar,a,0,.172,.291,.419,11)
  bead(trim.stone,cream,a,.154,.521,.183)
  // Keep the side ornaments in relief even in the shade of the trees.
  for(const s of sides){
    const x=s*1.903
    c.box(cream,f,x,13.139,.591,.466,.242,.55)
    c.post(ashlar,f.point(x,.598),13.227,13.817,.186,.061,4)
    c.post(cream,f.point(x,.598),13.808,13.936,.106,.064,8)
    c.box(umber,f,s*1.255,11.522,.564,.049,1.697,.057)
    c.box(ashlar,f,s*1.301,11.522,.562,.052,1.761,.094)
    c.box(ashlar,f,0,11.522+s*.864,.564,2.638,.077,.098)
    for(let i=0;i<5;i++){
      const u=s*(1.584-i*.128)
      c.box(cream,f,u,13.038,.638,.123,.19,.175)
    }
  }
  if(west)inscription(trim,f)
  else {
    // The inscription on this face is uncertain. Retain the framed
    // tablet without repeating the west dedication.
    raised(c,umber,f,0,11.522,.553,2.46,1.598,.088,.038)
    raised(c,0x645f56,f,0,11.522,.639,2.313,1.452,.037,.016)
  }
}

export function endWall(work:YardWork,f:Frame,west:boolean,eave:number){
  const {body,trim}=work
  const wallBrick=body.get('red')
  // Windows along the two flanks and the first tier.
  const threshold=west?porticoHeight:.067
  const cut=(l:number,r:number,y:number,n:number)=>{
    if(west)wall(wallBrick,red,f,l,r,y,eave,n)
    else {
      wall(wallBrick,red,f,l,r,y,6.137,n)
      wall(wallBrick,red,f,l,r,8.693,eave,n)
      wall(wallBrick,red,f,l,Math.min(r,-1.671),6.137,8.693,n)
      wall(wallBrick,red,f,Math.max(l,1.671),r,6.137,8.693,n)
    }
  }
  cut(-1.041,1.041,threshold+2.807,-.312)
  wall(wallBrick,red,f,-1.041,1.041,-.083,threshold-.039,-.314)
  if(west)wall(body.stone,ashlar,f,-1.041,1.041,-.083,1.304,-.153)
  for(const s of sides){
    const x=s*5.997
    const w=2.138
    wall(wallBrick,red,f,s<0?-9.5:x+w,s<0?x-w:9.5,-.046,eave)
    cut(s<0?x+w:1.04,s<0?-1.04:x-w,-.051,0)
    cut(s<0?-9.5:1.041,s<0?-1.041:9.5,-.083,-.423)
    wall(body.stone,ashlar,f,s<0?-9.5:1.041,s<0?-1.041:9.5,-.083,1.304,-.153)
    for(const [y,h] of [[1.071,2.836],[5.331,3.929]]){
      for(let j=0;j<4;j++)light(work,f,x+(j-1.5)*1.063,y,.974,h,1387+17*j+Math.round(x),3)
    }
    for(const [y,b] of [[-.071,1.071],[3.907,5.331],[9.26,eave]])wall(wallBrick,red,f,x-w,x+w,y,b)
    pediment(trim,f,x,4.024,.07,w,.573,cream)
    for(const u of [3.672,8.314])for(const [y,h] of [[.417,4.355],[5.201,4.519]]){
      herm(work,f,s*u,y,h,Math.round(u+h))
    }
  }
  for(const s of sides)body.stone.box(umber,f,s*5.324,.232,.021,8.558,.467,.186)
  for(const y of [1.008,1.895,2.951,4.769,5.192,6.477,8.028,9.753]){
    if(y===4.769||y===5.192||y===9.753){
      if(west&&y<6){
        for(const s of sides)course(body.stone,cream,f,s<0?-9.649:1.034,s<0?-1.034:9.649,y,sill)
      }else course(body.stone,cream,f,-9.649,9.649,y,sill)
      if(y===4.769){
        if(west)for(const s of sides)body.stone.box(ashlar,f,s*5.336,y+.168,.046,8.633,.386,.216)
        else body.stone.box(ashlar,f,0,y+.168,.046,19.294,.386,.216)
      }
    }else{
      for(const s of sides)body.stone.box(ashlar,f,s*8.796,y,.017,1.408,.137,.106)
    }
  }
  // The stepped shoulders and strong horizontal bands are visible against
  // the sky from the bridge even when the interior carving is culled.
  const span=[9.506,6.204,3.117,1.864]
  const ys=[eave,13.302,16.371,19.425,21.123]
  for(let i=0;i<4;i++){
    const y=ys[i],t=ys[i+1],w=span[i]
    wallBrick.box(red,f,0,(y+t)*.5,-.242,w*2,t-y+.036,.497)
    const edge=body.stone
    course(edge,cream,f,-w-.13,w+.13,y,sill)
    edge.box(ashlar,f,0,t-.126,-.181,w*2+.181,.254,.662)
    for(const s of sides){
      const x=s*(w-.141)
      if(i<3)herm(work,shifted(f,0,.019),x,y+.039,t-y-.224,i)
      else edge.box(ashlar,f,x,(t+y)*.5,.052,.273,t-y,.281)
      if(i>0)shoulder(work,f,s,w,span[i-1],y)
      if(i<2){
        const u=(span[i+1]+w)*.5*s
        shield(trim,f,u,(y+t)*.5,.074,2.216,1.276)
      }
    }
    for(let j=1;j<=2;j++)edge.box(ashlar,f,0,y+(t-y)*j/3,.036,w*2,.111,.069)
    if(i===2)shield(trim,f,0,y+1.458,.091,3.313,1.714)
    if(i===3){
      for(const s of sides)curl(trim,f,s*.861,y+.427,.08,s,.526)
      dress(f)('urn',0,t-.063,-.192,0,2.19)
    }
  }
  for(const s of sides)cornerFlue(work,f,s)
  portal(work,f,west)
  if(!west){
    const l=1.671,b=6.137,t=8.693,p=f.pos
    body.get('crownGlass').quad(0xc8d7ce,p(-l,b,-.189),p(-l,t,-.189),p(l,t,-.189),p(l,b,-.189),10,8)
    for(const s of sides){
      const x=l*s,v=s<0?b:t
      body.stone.quad(ashlar,p(x,b,-.861),p(x,t,-.861),p(x,t,.014),p(x,b,.014))
      body.stone.box(ashlar,f,x,(b+t)/2,.063,.111,t-b+.167,.156)
      body.stone.box(ashlar,f,0,v,-.312,3.546,.122,1.087)
    }
    for(let i=-5;i<=5;i++)body.wood.box(0x88745a,f,l*i/5,(b+t)/2,-.18,i%2?.089:.032,t-b,.097)
    for(let j=0;j<=8;j++)body.wood.box(0x88745a,f,0,b+(t-b)*j/8,-.174,3.347,j%4?.03:.117,.092)
  }
}
