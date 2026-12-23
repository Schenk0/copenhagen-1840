import {type Group} from 'three'
import {along,type Frame,type P} from '../geometry'
import {course,raised,rod} from '../moulding'
import {sash,shifted,wall} from '../mason'
import {glass,mezzanine,stateRoom} from '../windows'
import {type Corner,type Elevation,kohler,cellar,borup} from './corners'
import {aired,cream,Houses,iron,reveal,sand} from './housework'
import {cellarWindow,display,streetDoor} from './shoprooms'
import {roofs} from './hip'
import {insignia} from './signs'
import {wine} from './cellarsign'
import {sides} from './masonry'
import {railing} from './ironwork'

type Finish={
  colour:number
  cap:number
  sash:number
  base:number
  high:number
  belt:number
  width:number
  levels:P[]
}

// Köhler followed the large houses in giving the first floor an
// unusually high ceiling. The 1797 assessment records the four rises.
const fronts:Record<Corner['id'],Finish>={
  142:{colour:0xd9cbb0,cap:0xd6c6ab,sash:0xb8b4a1,base:.761,high:11.793,belt:3.553,width:1.074,
    levels:[[.181,.689],[1.121,3.151],[4.141,6.189],[7.176,8.981],[9.975,11.081]]},
  121:{colour:0xdb9977,cap:0xd6b298,sash:0xeee0bf,base:1.603,high:10.966,belt:4.811,width:1.103,
    levels:[[.422,1.449],[2.131,4.223],[5.422,7.504],[8.614,10.204]]},
  139:{colour:0xb49b77,cap:0xceb596,sash:0xcdbea1,base:.842,high:10.366,belt:4.016,width:1.184,
    levels:[[.214,.767],[1.328,3.503],[4.552,6.683],[7.831,9.613]]},
}

function door(e:Elevation,j:number):[low:number,head:number,width:number]|undefined{
  const {id,i}=e
  if(i===1){
    if(id===142)return [.557,2.973,1.286]
    if(id===121)return [.022,1.887,1.466]
    return [.547,3.251,1.323]
  }
  if(id===142&&i===0&&j===0)return [.325,3.117,1.204]
  if(id===121&&i===2&&j===5)return [.343,3.471,1.385]
  if(id===139&&i===0&&j===0)return [.028,3.413,1.906]
}

function infill(w:Houses,e:Elevation,l:number,r:number,low:number,top:number){
  if(l>=r||low>=top)return
  const {g,id,step,count}=e
  const {base,high,colour,levels}=fronts[id]
  if(low<base)wall(w.body.stone,id===121?0xb78265:0x978573,g,l,r,low,Math.min(base,top))
  if(top<=base)return
  const z=Math.max(low,base)
  const wallFace=w.body.get('render')
  // Register each street bay for the shared plaster shader's downpipe
  // stains and sill drips. Keep the limewash continuous at the joints.
  const uv=(u:number,y:number):P=>[256*count+u/step,100*levels.length+20+(y-base)/(high-base)*(levels.length-1)]
  const {pos:p}=g
  wallFace.tri(colour,p(l,z,0),p(l,top,0),p(r,top,0),uv(l,z),uv(l,top),uv(r,top))
  wallFace.tri(colour,p(l,z,0),p(r,top,0),p(r,z,0),uv(l,z),uv(r,top),uv(r,z))
}

function pediment(w:Houses,g:Frame,x:number,top:number,width:number){
  const b=w.joinery.stone
  const d=width*.5+.234,y=top+.185
  course(b,sand,g,x-d-.059,x+d+.059,y,[[-.128,.065],[-.098,.214],[-.049,.229],[.011,.287],[.041,.035]])
  b.tri(0xc8b699,g.pos(x-d,y,.121),g.pos(x,y+.293,.121),g.pos(x+d,y,.121))
  for(const s of sides){
    rod(b,sand,g.pos(x+s*(d+.034),y,.156),g.pos(x,y+.307,.156),.083,5)
    rod(b,cream,g.pos(x+s*(d+.018),y+.038,.212),g.pos(x,y+.358,.212),.041,5)
  }
}

function window(w:Houses,e:Elevation,x:number,low:number,top:number,width:number,k:number,j:number){
  const {g,id,i}=e
  const style=fronts[id]
  const formal=i===1&&k===2,head=style.cap
  const seed=id*179+i*34+j*5+k
  if(i!==1&&k>=2&&k<4&&id!==121){
    const motif=(seed+k*7)%23
    if(motif<2)return aired(w,g,x,low,top,width,style.sash,seed,motif?.921:-1.254)
  }
  if(k===0&&id===121)return cellarWindow(w,e,x,low,top,width,seed)
  if(k===1&&(id===142&&(i===0||j===0)||id===139&&(i===0?j>=6:j===0))){
    return display(w,e,x,low,top,width,j)
  }
  if(k===0||id===121){
    const l=x-width*.5,r=x+width*.5
    reveal(w,g,x,low,top,width,-.164)
    const p=(u:number,h:number)=>g.pos(u,h,-.127)
    glass(w.body.panes,style.sash,seed,p(l,low),p(l,top),p(r,top),p(r,low),k?stateRoom:mezzanine)
    const b=w.joinery.wood,c=style.sash
    for(const z of [l,x,r])b.box(c,g,z,(low+top)*.5,-.102,.058,top-low,.078)
    for(const z of [low,top,low+(top-low)*(k?2/3:.5)])b.box(c,g,x,z,-.107,width,.049,.074)
    if(!k&&id===139){
      for(let m=-3;m<=3;m++)w.joinery.iron.box(iron,g,x+width*m/8,(low+top)*.5,-.044,.016,top-low,.027)
    }
    if(id===121){
      for(let m=-5;m<=5;m++){
        const a=width*m/10
        const c=m%2?0xc58562:0xd49373
        const p=(v:number,h:number)=>g.pos(x+v*(1+h*.407),top+h,.017)
        w.joinery.stone.quad(c,p(a-.053,0),p(a-.053,.224),p(a+.053,.224),p(a+.053,0))
      }
      if(formal){
        for(const s of sides)raised(w.body.stone,head,g,x+s*(width*.5+.086),(top+low)*.5,.008,.176,top-low+.117,.124,.021)
        course(w.body.stone,sand,g,x-width*.5-.255,x+width*.5+.255,top+.138,[[-.138,.039],[-.138,.136],[-.043,.162],[-.029,.251],[.067,.296],[.086,0]])
      }
    }
    return
  }
  sash(w.body,w.joinery,g,{x,width,y:low,h:top-low,id:seed,frame:style.sash,small:false,trim:formal?head:undefined})
  if(formal)pediment(w,g,x,top,width)
}

function street(w:Houses,e:Elevation){
  const {id,i,count,w:len,g,step}=e
  const {levels,high,width,belt,cap}=fronts[id]
  const b=w.body.stone
  if(!count){
    wall(w.body.get('render'),0xbda280,g,0,len,-.096,high)
    return
  }
  const corner=i===1
  let entry=-1
  for(let j=0;j<count;j++){
    const l=j*step,r=l+step,x=(l+r)*.5
    let low=-.053
    const gate=door(e,j)
    for(const [k,[bottom,head]] of levels.entries()){
      if(gate&&k===0)continue
      const isDoor=k===1&&gate
      const balcony=corner&&id===121&&k===2
      const y=isDoor?gate[0]:balcony?belt+.061:bottom
      const top=isDoor?gate[1]:head
      const a=isDoor?gate[2]:balcony?1.56:width+(corner?.098:k===0&&id!==121?-.124:0)
      infill(w,e,l,r,low,y)
      infill(w,e,l,x-a*.5,y,top)
      infill(w,e,x+a*.5,r,y,top)
      if(isDoor){
        streetDoor(w,e,x,y,top,a)
        entry=x
      }else window(w,e,x,y,top,a,k,j)
      low=top
    }
    infill(w,e,l,r,low,high)
  }
  const pad=corner?.15:.073
  course(b,cap,g,-pad,len+pad,belt,[[-.096,0],[-.053,.111],[-.038,.144],[.031,.15],[.046,.078],[.09,.075],[.097,0]])
  course(b,cap,g,-.139,len+.139,high,[[-.537,0],[-.519,.067],[-.43,.068],[-.413,.133],[-.357,.146],
    [-.338,.116],[-.27,.138],[-.24,.233],[-.148,.271],[-.138,.324],[-.044,.331],[0,0]])
  if(id===121){
    const n=Math.round(len/.212)
    for(let i=0;i<n;i++)w.joinery.stone.box(cap,g,(i+.5)*len/n,high-.306,.139,.129,.15,.117)
  }
  if(!corner){
    const x=i===0?.178:len-.179
    drain(w,g,x,high)
  }
  const l=i===0?0:corner?.586:.609,r=i===2?0:corner?.618:.584
  w.joinery.drain(shifted(g,-l,0),len+l+r,entry<0?entry:entry+l,id*3+i)
}

function drain(w:Houses,g:Frame,x:number,h:number){
  const b=w.joinery.iron
  const p=(y:number,n=.097)=>g.pos(x,y,n)
  const colour=0x6a6158
  rod(b,colour,p(.326),p(h-.858),.058,9)
  rod(b,colour,p(h-.859),p(h-.398,.396),.063,9)
  rod(b,colour,p(h-.416,.396),p(h-.108,.396),.066,9)
  rod(b,colour,p(.35),p(.157,.319),.065,8)
  for(let y=.398;y<h-1;y+=2.79){
    b.box(iron,g,x,y,.044,.154,.064,.148)
    rod(b,iron,p(y-.029),p(y+.029),.072,9)
  }
}

function balcony(w:Houses,e:Elevation){
  const {g,w:len}=e
  const x=len*.5,y=fronts[121].belt
  const b=w.body.stone
  b.box(sand,g,x,y-.085,.519,2.282,.169,1.173)
  course(b,cream,g,x-1.177,x+1.177,y,[[-.144,1.061],[-.113,1.159],[-.032,1.178],[.017,1.152],[0,1.058]])
  for(const s of sides){
    const u=x+s*.887
    const side=along(g.point(u,0),g.point(u,1))
    b.box(sand,g,u,y-.219,.451,.174,.159,.966)
    b.box(sand,g,u,y-.432,.051,.211,.452,.226)
    const curve=(a:number)=>side.pos(.857-.787*Math.cos(a),y-.658+.371*Math.sin(a),0)
    for(let j=0;j<11;j++)rod(b,sand,curve(j*Math.PI/22),curve((j+1)*Math.PI/22),.091,8)
    railing(w.joinery.iron,side,0,1.077,y,-s*.162,.976,4,true)
  }
  railing(w.body.iron,g,x-1.049,x+1.049,y,1.077,.976,8,true)
}

export function houses(parent:Group){
  const w=new Houses()
  for(const home of [kohler,cellar,borup]){
    for(const side of home.faces)street(w,side)
    roofs(w,home,fronts[home.id].high)
  }
  balcony(w,cellar.faces[1])
  insignia(w)
  wine(w)
  w.finish(parent)
}
