import {along,type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {sphere,tongue} from '../trinity/carving'
import {type Chapel,ash,coffer,copper,cream,doric,iron,limestone,pier,plaster,rake,sandstone} from './craft'
import {bremen,footing,joint,mitre,mortar,nexo,seam} from './frueStone'
import {leaf} from './openings'
import {colonnade,columnFoot,columnsAt,eave,face,half,platform,plinth,porch,portWidth,projection,west} from './site'

const span=10.529,edge=4.624,rt=10.084

function stonework(w:Chapel){
  const {body,trim}=w
  const p=body.get('render')
  const border=half+projection
  for(const s of sides){
    const l=s>0?portWidth:-border,r=s>0?border:-portWidth
    pier(p,mortar,west,l,r,-.044,eave,-.303,.606)
    footing(w,west,s>0?span:l,s>0?r:-span,true)
    // Keep the jointed field behind the six columns. The plain red
    // plaster returns at the ends, flush with the edge of the porch.
    const u=s*(portWidth+span)*.5
    p.box(0xd9baa2,west,u,5.324,.006,span-portWidth,9.474,.096)
    for(let j=1;j<=16;j++){
      const y=plinth+.537*j
      const inner=y>7.398?0:portWidth
      joint(w,west,s>0?inner:-span,s>0?span:-inner,y,.054)
      for(let k=0;k<6;k++){
        const x=1.863*k+.452+(j%2?.944:0)
        if(x<inner||x>span)continue
        seam(w,west,x*s,y+.029,y+.502,.054)
      }
    }
  }
  pier(p,mortar,west,-portWidth,portWidth,7.208,eave,-.303,.606)
  p.box(0xd9baa2,west,0,8.678,.006,2*portWidth,2.966,.096)
  const reds=[0xbc8f78,0xb4836e,0xc0957e,0xb98871,0xaa7c66]
  for(let i=0;i<3;i++){
    const y=plinth*((i+1)/3)
    const l=platform-i*.332
    const n=porch-i*.344
    const count=12+i%2,tread=2*l/count
    body.stone.box(nexo,west,0,y-.151,n*.5,2*l,.207,n)
    for(let j=0;j<count;j++){
      const x=-l+tread*(j+.5)
      const c=reds[(j*3+i*2)%5],a=x-tread/2+.006,b=x+tread/2-.006
      course(trim.stone,c,west,a,b,y,[
        [-.161,n-.026],[-.144,n+.012],[-.047,n+.027],[-.018,n+.036],[0,n+.019],[0,0],
      ])
      trim.stone.box(0x865f4e,west,x,y-.166,n-.011,tread-.006,.076,.047)
    }
    for(const s of sides)trim.stone.box(0xa97a66,west,s*l,y-.074,n/2,.03,.146,n)
  }
}

function garlands(w:Chapel,f:Frame){
  const {trim,fine}=w
  const y=7.996
  for(let j=-1;j<2;j++){
    const x=j*1.396
    for(const s of sides){
      const u=x+s*.373
      const shape:P[]=Array.from({length:20},(_,i)=>{
        const t=Math.PI*(i/8-.5),r=.041+.0082*i
        return [s*r*Math.cos(t),r*Math.sin(t)]
      })
      tongue(fine.stone,cream,f,u,y,.381,shape,.028)
      tongue(trim.stone,limestone,f,x,y,.392,[[s*.127,.067],[s*.322,.223],[s*.481,.162],[s*.597,.061],[s*.633,-.074]],.048)
    }
    for(let i=-3;i<=3;i++){
      const a=i/3
      tongue(fine.stone,cream,f,x,y-.144,.394,[[0,0],[.094*a,.161],[.233*a,.387-.112*a*a]],.042)
      sphere(fine.stone,cream,f,x+.233*a,y+.249-.104*a*a,.393,.047,6)
    }
  }
}

// The carved stone architrave, overlapping fan panes and rose-headed
// double doors are based on Hetsch's drawing of the principal portal.
function entrance(w:Chapel){
  const {body,trim,fine}=w
  const f=west,wid=portWidth,at=f.pos
  const spring=6.112,head=7.328
  for(const s of sides){
    const u=s*(wid+.261)
    body.stone.box(cream,f,u,4.145,.147,.513,7.092,.232)
    trim.stone.box(limestone,f,u+s*.186,4.16,.311,.086,7.085,.102)
    trim.stone.box(sandstone,f,u-s*.133,4.079,.282,.076,7.061,.132)
    trim.stone.box(limestone,f,u,plinth+.153,.226,.669,.346,.462)
    for(let j=0;j<56;j++)sphere(fine.stone,cream,f,u+s*.173,.992+j*.115,.347,.034,5,.048)
    const leafFrame=face(.273,s*(wid-.076),1,0)
    leaf(w,leafFrame,.784,0,plinth,1.596,spring-plinth-.106,0x684b3a)
  }
  body.wood.box(ash,f,0,spring-.092,-.008,wid*2+.123,.198,.386)
  body.stone.box(limestone,f,0,head+.413,.167,4.373,.947,.338)
  body.get('crownGlass').quad(0xcfdeec,at(-wid,spring,-.023),at(-wid,head,-.023),at(wid,head,-.023),at(wid,spring,-.023),8,4)
  for(let j=0;j<5;j++){
    const y=spring+j*.236
    for(let i=0;i<8;i++){
      const x=-wid+.205+(i+(j%2)*.5)*.406
      for(let k=0;k<7;k++){
        const a=(v:number)=>at(x+.203*Math.cos(Math.PI*v/7),y+.232*Math.sin(Math.PI*v/7),.12)
        rod(fine.iron,iron,a(k),a(k+1),.019,5)
      }
    }
  }
  course(trim.stone,cream,f,-2.14,2.14,head,[[-.053,.06],[-.053,.26],[.013,.29],[.111,.31],[.141,.163]])
  course(body.stone,cream,f,-2.633,2.633,8.327,[[-.099,.157],[-.076,.496],[.056,.549],[.107,.682],[.231,.682],[.258,.097]])
  for(let i=-17;i<=17;i++)trim.stone.box(sandstone,f,.134*i,8.205,.39,.09,.156,.132)
  garlands(w,f)
}

// Wrap the carved stonework back to the wall on both sides. The oblique
// approach from Nørregade looks almost squarely at one of these returns.
function frieze({body,trim}:Chapel,f:Frame,length:number,corner=0){
  const c=0xe7d9bb
  mitre(body.stone,c,f,0,length,rt,[
    [.598,-.068],[.634,.161],[.702,.197],[.771,.198],[.825,-.023],
  ],corner)
  mitre(body.stone,c,f,0,length,rt,[
    [1.731,-.149],[1.735,.164],[1.842,.186],[1.902,.486],[2.013,.493],
    [2.142,.569],[2.216,.571],[2.235,-.079],
  ],corner)
  const count=corner?3:11
  for(let i=0;i<count;i++){
    const u=corner?(i+.5)*length/count:length*.5+(i-5)*colonnade[5]/5
    body.stone.box(0x9d8b72,f,u,rt+1.246,.048,.742,1.036,.143)
    for(let k=-1;k<=1;k++)trim.stone.box(c,f,u+.247*k,rt+1.239,.158,.146,.962,.197)
    trim.stone.box(bremen,f,u,rt+1.732,.143,.814,.099,.321)
    trim.stone.box(c,f,u,rt+.611,.129,.892,.093,.239)
    for(let k=0;k<6;k++)trim.stone.post(bremen,f.point(u+.131*(k-2.5),.179),rt+.451,rt+.581,.046,.039,6)
  }
}

function capitals(w:Chapel){
  const {body,trim}=w
  const c=0xffefd0
  for(const x of colonnade)doric(w,west,x,-columnsAt,plinth,rt,columnFoot,c,true)
  body.stone.box(c,west,0,rt+.337,edge/2,2*span,.709,edge)
  body.stone.box(bremen,west,0,rt+1.246,edge/2,2*span,1.123,edge)
  const front=along(west.point(-span,edge),west.point(span,edge))
  frieze(w,front,span*2)
  const pediment=rt+2.151,peak=pediment+2.961
  const at=west.pos
  body.get('whitewash').tri(0x463d36,at(-span,pediment,edge),at(0,peak,edge),at(span,pediment,edge))
  const profile:P[]=[[-.12,edge-.134],[-.12,edge+.26],[-.07,edge+.273],[.043,edge+.598],[.184,edge+.603],[.215,edge-.207]]
  rake(body.stone,c,west,[-span-.468,pediment],[0,peak],profile)
  rake(body.stone,c,west,[0,peak],[span+.468,pediment],profile)
  for(const s of sides){
    const u=s*(span+.489)
    frieze(w,along(west.point(span*s,s>0?edge:0),west.point(span*s,s>0?0:edge)),edge,-s)
    body.get('sheet').quad(copper,at(u,pediment+.219,edge+.732),at(0,peak+.315,edge+.732),
      at(0,peak+.315,0),at(u,pediment+.219,0),5.41,11.28)
    body.stone.box(c,west,s*span,pediment-.106,edge*.5,.896,.323,edge+.603)
    body.stone.box(bremen,west,s*(span-.151),rt-.128,edge*.5,.309,.349,edge)
    trim.iron.box(copper,west,u,pediment+.228,edge*.5,.155,.091,edge+.75)
  }
  body.stone.box(bremen,west,0,rt-.128,edge-.188,2*span,.35,.389)
  body.stone.box(bremen,west,0,rt-.128,.053,2*span,.35,.112)
  const pattern:P[]=[[0,0],[.054,0],[.091,.131],[.116,.153],[.166,.218]]
  for(let i=0;i<15;i++)for(let j=0;j<3;j++){
    const x=-10.223+i*1.363
    coffer(trim.get('whitewash'),plaster,(a,b,z)=>at(x+a*1.36,9.797+z,.104+(j+b)*1.381),pattern,0xbda991)
  }
}

export function portico(w:Chapel){
  stonework(w)
  entrance(w)
  capitals(w)
}
