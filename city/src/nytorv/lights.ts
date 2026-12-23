import {type Frame,type P} from '../geometry'
import {type Chapel,brass,gable,iron} from '../latin/craft'
import {leaf} from '../latin/openings'
import {sash,shifted,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {mould,outline,pointed,sphere} from '../trinity/carving'
import {mezzanine,stateRoom} from '../windows'
import {ash,edge,green,ink,lead,seam,sky,slab,teak,wash} from './order'

export type Pane={x:number;w:number}
export function breakAt(w:Chapel,f:Frame,a:number,b:number,y:number,top:number,lights:Pane[],tone=sky){
  let x=a
  for(const l of [...lights].sort((a,b)=>a.x-b.x)){
    wall(w.body.get('render'),tone,f,x,l.x-l.w*.5,y,top)
    x=l.x+l.w*.5
  }
  wall(w.body.get('render'),tone,f,x,b,y,top)
}

export function windows(w:Chapel,f:Frame,a:number,b:number,xs:number[],low:number,h:number,width:number,
  id:number,style:'main'|'common'|'attic'|'court',c=sky){
  const shell=style==='main'
  const attic=style==='attic',d=width*.5
  breakAt(w,f,a,b,low,low+h,xs.map(x=>({x,w:width})),c)
  for(const [i,x] of xs.entries()){
    sash(w.body,w.trim,f,{
      x,width,y:low,h,id:id+i,frame:teak,room:attic?mezzanine:stateRoom,small:style==='court',trim:shell?edge:undefined,
    })
    if(attic)continue
    for(let j=1;j<3;j++){
      const y=low+h*(.218*j)
      w.fine.wood.box(ink,f,x,y,-.101,width,.031,.047)
    }
    if(!shell)continue
    const y=low+h
    w.body.stone.box(edge,f,x,y+.237,.013,width+.319,.186,.183)
    course(w.trim.stone,wash,f,x-d-.327,x+d+.327,y,[
      [.269,.042],[.314,.173],[.333,.239],[.396,.262],[.461,.345],[.529,.345],[.577,.373],[.611,-.041],
    ])
    for(const s of sides){
      const u=x+s*(d+.126)
      w.trim.stone.box(wash,f,u,low+h*.5,.087,.038,h+.098,.102)
      w.trim.stone.box(ash,f,u,low-.187,.076,.259,.203,.193)
    }
  }
}

export function lunette(w:Chapel,f:Frame,u:number,spring:number,r:number,n:number,solid=false){
  const {body,trim}=w,curve=pointed(f,u,spring,r,r)
  const centre=f.pos(u,spring,n)
  const paint=solid?ink:0x594a35
  for(let j=0;j<24;j++){
    const x=curve(j/12-1,0,n),v=curve((j+1)/12-1,0,n)
    body.wood.tri(solid?0x282620:0x25231e,centre,x,v)
    body.get('crownGlass').tri(0xb9c4c0,f.pos(u,spring,n+.024),curve(j/12-1,0,n+.024),curve((j+1)/12-1,0,n+.024))
  }
  mould(trim.wood,paint,curve,[[-.069,n-.066],[-.069,n+.061],[.003,n+.067],[.01,n-.042]],20)
  const bands=[.344,.687]
  for(const s of bands){
    const c=pointed(f,u,spring,r*s,r*s)
    for(let j=-10;j<10;j++)rod(trim.wood,paint,c(j/10,0,n+.061),c((j+1)/10,0,n+.061),.026,5)
  }
  for(let j=-3;j<=3;j++){
    const t=j/4
    rod(trim.wood,paint,curve(t,-r*.95,n+.061),curve(t,-.024,n+.061),.023)
  }
  if(!solid)for(const s of sides){
    const c=pointed(f,u+s*r*.485,spring,r*.459,r*.459)
    for(let j=-9;j<9;j++)rod(trim.wood,paint,c(j/9,0,n+.083),c((j+1)/9,0,n+.083),.022,5)
  }
  trim.wood.box(paint,f,u,spring-.021,n+.044,2*r,.146,.136)
}

export function doorLeaves(w:Chapel,f:Frame,x:number,n:number,sill:number,h:number,r:number,paint=green){
  for(const s of sides){
    const u=x+s*r*.494
    leaf(w,f,u,n,sill,r-.021,h,paint,4)
    for(const v of [.129,h-.211])w.trim.iron.box(ink,f,x+s*r*.913,sill+v,n+.151,.109,.126,.041)
    const a=x+s*.159,y=sill+1.079
    w.trim.iron.box(lead,f,a,y,n+.103,.146,.281,.057)
    sphere(w.fine.iron,brass,f,a,y+.071,n+.195,.052)
    outline(w.fine.iron,brass,f,a,y-.032,n+.241,.067,.106,.017,13)
  }
}

export function door(w:Chapel,f:Frame,x:number,sill:number,r:number,spring:number,paint=green,open=false){
  const {body,trim}=w
  const h=spring-sill
  if(!open){
    body.wood.box(ink,f,x,sill+h*.5,-.294,r*2+.024,h,.051)
    doorLeaves(w,f,x,-.222,sill,h-.091,r,paint)
  }
  const shape=pointed(f,x,spring,r,r)
  const profiles:P[]=[[-.091,-.17],[-.091,.013],[.003,.045],[.061,.066],[.079,.066],[.132,.144],[.167,.137],[.167,-.154]]
  mould(trim.stone,edge,shape,profiles,24)
  for(const s of sides){
    const u=x+s*r
    body.stone.box(ash,f,u+s*.092,sill+h*.5,-.085,.211,h,.421)
    trim.stone.box(edge,f,u+s*.042,sill+h*.5,.037,.164,h,.137)
    trim.stone.box(wash,f,u+s*.138,sill+h*.5,.076,.042,h,.132)
    trim.stone.box(edge,f,u+s*.083,spring-.029,.065,.331,.174,.259)
  }
  lunette(w,f,x,spring,r,-.184)
  body.stone.box(slab,f,x,sill-.067,.107,2*r+.257,.136,.574)
}

export function hood(w:Chapel,f:Frame,x:number,y:number,width:number,rise:number){
  gable(w.body,f,x,y,.185,width*.5,rise,edge,.882)
  w.trim.stone.box(edge,f,x,y+rise+.092,.215,.141,.182,.344)
  for(const s of sides){
    const g=shifted(f,x+s*(width*.5-.213),0)
    w.trim.stone.box(ash,g,0,y-.163,.113,.233,.289,.294)
    w.trim.stone.box(edge,g,0,y-.061,.171,.29,.097,.379)
    w.trim.stone.box(seam,g,0,y-.047,.354,.267,.018,.034)
    rod(w.fine.iron,iron,f.pos(x+s*width*.5,y+.183,.121),f.pos(x,y+rise+.186,.121),.023)
  }
}
