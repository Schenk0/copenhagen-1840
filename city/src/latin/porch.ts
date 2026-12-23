import {type Frame,type P} from '../geometry'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {sphere,tongue} from '../trinity/carving'
import {type Chapel,ash,coffer,copper,cream,deep,doric,iron,limestone,pier,plaster,rake,sandstone} from './craft'
import {leaf} from './openings'
import {colonnade,columnFoot,columnsAt,eave,face,half,platform,plinth,porch,portWidth,projection,west} from './site'

function stonework(w:Chapel){
  const {body,trim}=w
  const p=body.get('whitewash')
  const border=half+projection
  for(const s of sides){
    const l=s>0?portWidth:-border,r=s>0?border:-portWidth
    pier(p,0xb88e7b,west,l,r,-.044,eave,-.303,.606)
    body.stone.box(deep,west,(l+r)*.5,.252,.038,r-l,.651,.154)
    const u=s*(portWidth+11.186)*.5
    body.get('whitewash').box(0xdac6a8,west,u,5.115,.037,11.186-portWidth,9.069,.107)
    for(let j=0;j<19;j++){
      const y=plinth+.46*j
      const inner=y>7.398?.014:portWidth
      const left=s*(inner+11.195)*.5
      trim.stone.box(0xa18569,west,left,y,.091,11.194-inner,.018,.016)
      for(let k=0;k<6;k++){
        const x=1.986*k+.562+(j%2?.998:0)
        if(x<inner||x>11.184)continue
        trim.stone.box(0xa0846d,west,x*s,y+.232,.094,.014,.456,.016)
      }
    }
  }
  pier(p,0xb88e7b,west,-portWidth,portWidth,7.208,eave,-.303,.606)
  body.stone.box(sandstone,west,0,8.678,.096,2*portWidth,2.966,.17)
  for(let i=0;i<3;i++){
    const y=plinth*((i+1)/3)
    const l=platform-i*.332
    const n=porch-i*.344
    body.stone.box(i===2?sandstone:0xac816d,west,0,y-.107,n*.5,2*l,.215,n)
    for(let j=0;j<12;j++){
      const left=l*(j/6-1)
      trim.stone.box(0xbc917b,west,left+l/12,y-.031,n+.023,l/6-.009,.061,.123)
    }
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

function capitals(w:Chapel){
  const {body,trim}=w
  const c=0xe6d7b8,rt=10.084
  for(const x of colonnade)doric(w,west,x,-columnsAt,plinth,rt,columnFoot,c,true)
  const span=10.529,edge=4.624
  body.stone.box(c,west,0,rt+.337,edge/2,2*span,.709,edge)
  body.stone.box(sandstone,west,0,rt+1.246,edge/2,2*span,1.123,edge)
  course(body.stone,c,west,-span-.144,span+.144,rt,[
    [.653,edge-.084],[.653,edge+.13],[.741,edge+.141],[.823,edge-.096],
  ])
  course(body.stone,c,west,-span-.346,span+.346,rt,[
    [1.761,edge-.121],[1.776,edge+.133],[1.887,edge+.156],[1.893,edge+.437],[2.013,edge+.437],[2.183,edge+.557],[2.267,edge-.136],
  ])
  for(let j=-5;j<=5;j++){
    const u=j*1.831
    body.stone.box(cream,west,u,rt+1.242,edge+.021,.714,1.037,.169)
    for(let k=-1;k<=1;k++)trim.stone.box(c,west,u+.242*k,rt+1.238,edge+.169,.163,1.008,.141)
    trim.stone.box(c,west,u,rt+.634,edge+.118,.926,.117,.157)
    for(let k=0;k<6;k++)trim.stone.post(limestone,west.point(u+.131*(k-2.5),edge+.116),rt+.508,rt+.622,.049,.043,6)
  }
  const pediment=rt+2.151,peak=pediment+2.961
  const at=west.pos
  body.get('whitewash').tri(0x463d36,at(-span,pediment,edge),at(0,peak,edge),at(span,pediment,edge))
  const profile:P[]=[[-.12,edge-.134],[-.12,edge+.26],[-.07,edge+.273],[.043,edge+.598],[.184,edge+.603],[.215,edge-.207]]
  rake(body.stone,c,west,[-span-.468,pediment],[0,peak],profile)
  rake(body.stone,c,west,[0,peak],[span+.468,pediment],profile)
  for(const s of sides){
    const u=s*(span+.489)
    body.get('sheet').quad(copper,at(u,pediment+.219,edge+.732),at(0,peak+.315,edge+.732),
      at(0,peak+.315,0),at(u,pediment+.219,0),5.41,11.28)
    body.stone.box(c,west,u*.952,pediment-.171,edge*.5,.383,.58,edge+.635)
    trim.iron.box(copper,west,u,pediment+.228,edge*.5,.155,.091,edge+.75)
  }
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
