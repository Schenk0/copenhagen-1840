import type {Group} from 'three'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,sides,wall,Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import type {YardWork} from '../wing'
import {axis,ceil,end,entry,first,floor,plot,point,rearWidth,room,stair,width} from './plan'
import {landing} from './stairs'
import {sal,wallColour} from './room'

const eave=9.964,tile=0x9c5038
const lime=0xb65f42,green=0x35534e,granite=0x746657
const door={x:entry.x,w:entry.w,h:entry.head,y:0}
const topLights:Hole[]=[1.027,2.681,4.307].map((x,i)=>({x,w:i===1?1.194:1.074,h:1.808,y:floor+.721}))
const backLights:Hole[]=[2.293,5.573].map(y=>({x:3.018,w:1.133,y,h:1.744}))

// A pair of narrow, outward-opening casements under the fixed upper
// lights. In the front room the centre pair is open to the street.
function light({body,trim}:YardWork,f:Frame,o:Hole,depth:number,open=false){
  const {x,y,w,h}=o
  const p=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,ivory,depth)
  const rail=y+h*.672
  body.stone.box(0xbdaa8e,f,x,y-.057,-.051,w+.173,.112,.424)
  body.wood.box(chalk,f,x,y-.036,-.338,w+.123,.072,.401)
  trim.wood.box(ivory,f,x,y-.093,-depth,w+.131,.052,.086)
  for(const s of sides){
    const u=x+s*(w*.5-.048),v=x+s*.027
    const a=along(f.point(u,-.134),open?f.point(u-s*.15,.321):f.point(v,-.134))
    const span=dist(f.point(u,-.134),f.point(v,-.134))
    const b=along(f.point(u,-.134),f.point(v,-.134))
    body.wood.box(white,f,u+s*.024,y+h*.5,-depth*.5,.054,h,depth-.078)
    trim.wood.box(chalk,f,u+s*.079,y+h*.5,-depth,.088,h+.062,.073)
    function pane(g:Frame,base:number,head:number,rows:number){
      const {pos}=g
      p.quad(0xd0dacf,pos(0,base,0),pos(0,head,0),pos(span,head,0),pos(span,base,0),1,rows)
      for(const k of [.015,span-.015])body.wood.box(chalk,g,k,(base+head)*.5,0,.033,head-base,.047)
      for(let j=0;j<=rows;j++){
        const edge=!j||j===rows
        body.wood.box(chalk,g,span*.5,base+(head-base)*j/rows,0,span,edge?.04:.018,edge?.05:.034)
      }
    }
    pane(a,y+.058,rail-.042,3)
    pane(b,rail+.042,y+h-.056,1)
    for(const z of [.126,.917]){
      rod(trim.iron,brass,a.pos(.014,y+z,.028),a.pos(.014,y+z+.102,.028),.012,7)
    }
    trim.iron.box(brass,a,span-.028,y+.63,s*.029,.022,.103,.015)
    rod(trim.iron,brass,a.pos(span-.028,y+.639,s*.031),a.pos(span-.073,y+.677,s*.063),.008,6)
  }
  for(const v of [y+.031,rail,y+h-.027])body.wood.box(ivory,f,x,v,-.142,w,.063,.117)
  body.wood.box(ivory,f,x,(rail+h+y)*.5,-.138,.061,h+y-rail,.126)
  if(!open)body.wood.box(ivory,f,x,(rail+y)*.5,-.138,.057,rail-y,.103)
}

const white=0xe6e1d2
function doorway(work:YardWork){
  const {body,trim}=work
  const {x,w,h}=door
  const l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,.421)
  frame(work,axis,x,0,w,h,green)
  const inside=along(point(l+.036,.343),point(l+.056,.343+w))
  leaf(work,inside,w-.052,.012,2.174,green)
  body.wood.box(green,axis,x,2.253,-.115,w,.098,.25)
  body.wood.box(green,axis,x,h-.049,-.115,w,.096,.25)
  const p=axis.pos
  const fan=body.get('crownGlass')
  fan.quad(0xcfd8c7,p(l,2.27,-.119),p(l,h,-.119),p(r,h,-.119),p(r,2.27,-.119),3,1)
  for(const s of sides){
    const u=x+s*(w*.5-.04)
    body.wood.box(green,axis,u,h*.5,-.124,.081,h,.188)
    for(const dx of [.214,.538]){
      rod(trim.wood,0xba9e66,p(x,2.276,-.116),p(x+s*dx,h-.077,-.116),.014,6)
    }
    raised(trim.wood,green,axis,x+s*.395,2.252,.006,.37,.076,.031,.013)
  }
  trim.iron.post(brass,axis.point(x,-.116),2.286,2.342,.094,.045,10)
  body.stone.box(0xbab299,axis,x,-.032,-.18,w,.091,.581)
  // Recessed plate for the cadastral number, visible from the street.
  raised(trim.wood,green,axis,1.975,1.703,.016,.312,.243,.049,.015)
}

function face(work:YardWork){
  const {body,trim}=work
  const lower:Hole[]=[]
  for(const [i,{x,w}] of topLights.entries()){
    if(i)lower.push({x,w:1.051,h:1.962,y:.873})
    lower.push({x,w,h:1.927,y:first+.719})
  }
  const holes=[...lower,...topLights,door]
  const plaster=body.get('render')
  pierced(plaster,axis,width,lime,eave,holes)
  for(const [i,{x,w,y,h}] of lower.entries()){
    sash(body,trim,axis,{x,width:w,y,h,id:3371+i,frame:ivory,small:true})
  }
  for(const [i,o] of topLights.entries())light(work,axis,o,room.front,i===1)
  pierced(body.get('whitewash'),shifted(axis,0,-room.front),width,wallColour,ceil+.067,topLights,floor-.087)
  for(const [l,r] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,width]]){
    body.stone.box(granite,axis,(l+r)*.5,.238,.008,r-l,.602,.062)
    body.stone.box(0xa0937f,axis,(l+r)*.5,.527,.034,r-l,.093,.119)
  }
  doorway(work)
  course(body.stone,0xd4c59f,axis,0,width,first-.061,[
    [-.15,-.027],[-.15,.053],[-.122,.081],[-.052,.083],[-.028,.137],[.024,.138],[.058,-.017]
  ])
  cornice(body,axis,width,eave,0xe5dcc3)
  for(const x of [.197,width-.135]){
    const p=axis.pos
    rod(body.iron,0x776b56,p(x,eave-.27,.093),p(x,.216,.093),.048,8)
    rod(trim.iron,0x776b56,p(x,.217,.092),p(x,.139,.249),.054,8)
    for(const y of [.37,2.75,4.86,7.183,9.37]){
      trim.iron.box(0x413d34,axis,x,y,.081,.138,.049,.135)
    }
  }
  body.drain(axis,width,entry.x,337)
}

function roofAndYard(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('render')
  const holes:Hole[]=[...backLights]
  for(let i=0;i<3;i++)holes.push({x:1.061,y:.973+first*i,w:1.058,h:1.69})
  pierced(plaster,end,rearWidth,0xcead73,eave,holes)
  for(const [i,o] of holes.entries()){
    if(i<backLights.length)light(work,end,o,.421)
    else sash(body,trim,end,{x:o.x,width:o.w,y:o.y,h:o.h,id:419+i,frame:green,small:true})
  }
  const lining=shifted(end,0,-.421)
  pierced(body.get('whitewash'),lining,rearWidth,0xe3d6af,ceil+.18,backLights)
  for(const i of [1,3]){
    const a=plot[i],b=plot[(i+1)%4]
    wall(plaster,0xc0ad8e,along(a,b),0,dist(a,b),-.093,eave,-.016)
  }
  const chimney=pitched(body,plot,eave,5.044,tile,.014)
  chimney(.893,0xae7858,.741)
  dormer(body,axis,width*.5,eave,.016,3373,false,tile)
}

export function house(parent:Group){
  const work={body:new Work(),trim:new Work()}
  face(work)
  roofAndYard(work)
  const centre=point(width*.5,6)
  work.body.finish(parent,'Sophiegaden No. 337',centre,290)
  work.trim.finish(parent,'Vinduer i Sophiegaden',centre,66)
  const inside={body:new Work(),trim:new Work()}
  landing(inside)
  sal(inside)
  inside.body.finish(parent,'Den lille Stue',centre,73)
  inside.trim.finish(parent,'Paa anden Sal',centre,34)
}
