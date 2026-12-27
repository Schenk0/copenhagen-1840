import type {Group} from 'three'
import {panes} from '../broend/joinery'
import {along,dist,type Frame} from '../geometry'
import {Work,cornice,sash,shifted,sides,wall} from '../mason'
import {course,rod} from '../moulding'
import {frame} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import type {YardWork} from '../wing'
import {axis,ceiling,centre,entry,floor,plot,point,pos,rear,room,span,steps,width} from './plan'
import {furnish} from './workshop'

const eave=6.274,russet=0xa05843,chalk=0xe6d6ad,slate=0x354f54
const ashen=0xcfc4a9,sky=0xb3bfad,oak=0x64402d,iron=0x40362b
const door={x:entry.x,w:entry.w,y:0,h:entry.head}
const bays=[.759,2.104,3.456],backBays=[1.242,2.455,3.45]
const glass=(x:number):Hole=>({x,w:.991,y:floor+.721,h:1.591})

// The lower pair of lights fold out to the garden. The fixed upper
// panes and stays break up the strip of sunlight across the dipping tub.
function window(work:YardWork,f:Frame,o:Hole,depth:number,open:boolean){
  const {body,trim}=work
  const {x,w,y,h}=o
  recess(body.get('whitewash'),f,o,chalk,depth)
  body.stone.box(0xb4a07e,f,x,y-.044,.014,w+.171,.096,.266)
  body.wood.box(ashen,f,x,y-.041,-depth+.069,w+.144,.087,.403)
  const rail=y+h*.692
  if(!open)panes(work,f,o,-.079,chalk,2,4)
  else{
    panes(work,f,{...o,y:rail,h:y+h-rail},-.086,chalk,2,1)
    body.wood.box(chalk,f,x,(rail+y)*.5,-.076,.071,rail-y,.147)
    body.wood.box(chalk,f,x,y+.027,-.081,w,.067,.144)
  }
  for(const s of sides){
    const u=x+s*(w*.5-.027)
    trim.wood.box(ashen,f,u+s*.054,y+h*.5,-depth,.125,h+.138,.058)
    if(!open)continue
    body.wood.box(chalk,f,u,(rail+y)*.5,-.087,.076,rail-y,.146)
    const leaf=along(f.point(u,-.033),f.point(u+.173*s,.409))
    const a=y+.071,b=rail-.055,m=w*.5-.081,p=leaf.pos
    body.get('crownGlass').quad(0xcfd4bf,p(0,a,0),p(0,b,0),p(m,b,0),p(m,a,0),1,3)
    for(const v of [.013,m-.013])body.wood.box(slate,leaf,v,(a+b)*.5,0,.033,b-a,.046)
    for(let i=0;i<4;i++)body.wood.box(slate,leaf,m*.5,a+(b-a)*i/3,0,m,i%3?.018:.043,.047)
    rod(trim.iron,iron,f.pos(x+s*.129,y+.086,0),p(m-.018,a+.047,0),.009,5)
  }
  trim.wood.box(ashen,f,x,y+h+.044,-depth,w+.238,.112,.069)
}

function entrance(work:YardWork){
  const {body,trim}=work,{x,w}=entry
  const t=(steps.end-steps.start)*.5,y=floor*.5
  const l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  body.stone.box(0x95836d,axis,x,y*.5-.014,-steps.start-t,w+.088,y+.028,t*2)
  course(trim.stone,0xbbaa8f,axis,l-.051,r+.051,y,[
    [-.084,-steps.start-.027],[-.046,-steps.start+.012],[-.01,-steps.start+.015],[.006,-steps.start-.016],[0,-steps.start-t]
  ])
  beam(body.wood,0x9a6f46,pos(l-.023,y*1.5,steps.end-.5*t),pos(r+.023,y*1.5,steps.end-.5*t),t+.009,y,.012)
  frame(work,axis,x,floor,w,door.h-floor,slate)
  for(const s of sides){
    const u=x+s*(w*.5-.037)
    body.wood.box(slate,axis,u,(floor+door.h)*.5,-.135,.079,door.h-floor,.284)
    trim.wood.box(ashen,axis,u,(floor+door.h)*.5,-.298,.062,door.h-floor,.115)
  }
  body.wood.box(slate,axis,x,door.h-.031,-.103,w,.087,.252)
  // The door is boarded, with a pair of strap hinges and an iron latch.
  const f=along(point(l+.065,.291),point(l+.095,1.486))
  const span=w-.113,h=door.h-floor-.085
  body.wood.box(0x2d2921,f,span*.5,floor+.5*h+.014,0,span,h,.044)
  for(let i=0;i<8;i++){
    body.wood.box(slate,f,(i+.5)*span/8,floor+h*.5+.014,0,span/8-.005,h,.059)
  }
  for(const a of [.247,h-.312]){
    body.wood.box(slate,f,span*.5,floor+a,.047,span-.065,.115,.062)
    trim.iron.box(iron,f,span*.353,floor+a,.081,.706*span,.046,.026)
    for(const u of [.069,.291,.494,.691])rod(trim.iron,iron,f.pos(u,floor+a,.09),f.pos(u,floor+a,.104),.016,6)
  }
  trim.iron.box(iron,f,span-.094,floor+1.059,.047,.171,.12,.039)
  rod(trim.iron,iron,f.pos(span-.065,floor+1.088,.077),f.pos(span-.193,floor+1.08,.104),.017,7)
}

function houseFront(work:YardWork){
  const {body,trim}=work,{a,b,c,d,e,g}=plot
  for(const street of [true,false]){
    const f=street?axis:rear,w=street?width:span,depth=street?room.front:.383
    const xs=street?bays:backBays
    const lights=(street?xs.slice(1):xs.slice(0,2)).map(glass)
    const access=street?door:{x:xs[2],w:.812,y:floor,h:2.156}
    const holes=[...lights,access]
    const upper=xs.map(x=>({x,w:street?.984:.884,y:3.781,h:1.696}))
    pierced(body.get('render'),f,w,street?russet:0xb8ab87,eave,[...holes,...upper])
    pierced(body.get('whitewash'),shifted(f,0,-depth),w,sky,ceiling+.066,holes,floor-.033)
    for(const [i,o] of upper.entries()){
      sash(body,trim,f,{...o,width:o.w,id:2960+i+(street?0:3),frame:street?chalk:slate,room:i+1})
    }
    for(const [i,o] of lights.entries())window(work,f,o,depth,!street&&i===0)
    if(street){
      for(const [l,r] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,w]]){
        body.stone.box(0x655a4e,f,(l+r)*.5,.241,.015,r-l,.591,.096)
        course(body.stone,0x917959,f,l,r,.529,[[-.071,.041],[-.048,.088],[0,.089],[.027,-.034]])
      }
      course(body.wood,chalk,f,0,w,3.311,[[-.085,0],[-.062,.081],[-.019,.091],[.015,.15],[.027,.149],[.084,-.009]])
      cornice(body,f,w,eave,chalk)
      entrance(work)
    }else{
      recess(body.wood,f,access,ashen,depth)
      const {x,w,y,h}=access
      body.wood.box(oak,f,x,y+h*.5,-.326,w,h,.131)
      for(let i=0;i<5;i++)body.wood.box(slate,f,x+(.2*i-.4)*w,y+h*.5,-.325,w/5-.004,h,.151)
      for(const v of [.266,1.743])body.wood.box(slate,f,x,y+v,-.42,w,.121,.052)
      trim.iron.box(iron,f,x+.293,y+1.028,-.427,.161,.085,.089)
      for(const u of [.103,.573,1.858,2.99,4.059,w-.113]){
        body.wood.box(oak,f,u,eave*.5,.014,.132,eave,.146)
      }
      for(const h of [.165,.724,2.771,3.257,3.639,5.646,eave-.135])body.wood.box(oak,f,w*.5,h,.016,w,.146,.114)
      for(const z of [.628,3.572])beam(body.wood,oak,f.pos(.128,z+.116,.021),f.pos(.555,z+2.022,.021),.112,.106,.007)
    }
  }
  for(const [u,v] of [[b,c],[c,d],[e,g],[g,a]])wall(body.get('render'),0xb7a181,along(u,v),0,dist(u,v),-.051,eave,-.013)
  const flue=pitched(body,[a,b,d,e],eave,4.19,0x9a4f30,.031)
  flue(.381,0xb57954,.622)
  dormer(body,axis,width*.5,eave,-.212,2969,true)
}

function interior({body,trim}:YardWork){
  const {left,right,front,back}=room
  const plaster=body.get('whitewash'),w=3.98-left,d=back-front
  plaster.box(0xe4d9c3,axis,left+w*.5,ceiling+.118,-front-d*.5,w,.236,d+.104)
  // The walls narrow towards the back court. Keep the recess under the
  // front window deep for the counter and step in behind the candle rack.
  for(const [x,a,b] of [[left-.091,front,back],[right+.091,1.171,back],[4.041,front,1.264]]){
    const z=-(a+b)*.5,side=x<left?1:-1
    plaster.box(sky,axis,x,(floor+ceiling)*.5,z,.182,ceiling-floor,b-a+.044)
    body.wood.box(0x54645b,axis,x+.097*side,floor+.398,z,.047,.796,b-a)
    trim.wood.box(0x788171,axis,x+.114*side,floor+.797,z,.082,.065,b-a)
    trim.wood.box(0x41423b,axis,x+.115*side,floor+.063,z,.077,.126,b-a)
  }
  plaster.box(sky,axis,3.759,(floor+ceiling)*.5,-1.233,.563,ceiling-floor,.148)
  for(const z of [1.223,2.891,4.58,6.179,7.988,9.816]){
    beam(body.wood,0x896544,pos(left,ceiling-.063,z),pos(z===1.223?3.978:right,ceiling-.063,z),.152,.167,.014)
  }
  const planks=body.get('floorboards')
  const x=entry.x+entry.w*.5
  for(const [l,r,a,b] of [[left,x,steps.end,back+.063],[x,right,front,back+.063],[right,3.965,front,1.275]]){
    planks.quad(0xd0a374,pos(l,floor,a),pos(l,floor,b),pos(r,floor,b),pos(r,floor,a),(r-l)*.39,(b-a)*.453)
    body.wood.box(oak,axis,(l+r)*.5,floor-.056,-(a+b)*.5,r-l,.107,b-a)
  }
  body.wood.box(oak,axis,entry.x,floor-.019,-steps.end,entry.w,.044,.074)
}

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  houseFront(outer)
  outer.body.finish(parent,'Lund · Lysestøber',centre,204)
  outer.trim.finish(parent,'Prindsensgade No. 296',centre,59)
  const inner={body:new Work(),trim:new Work()}
  interior(inner)
  furnish(inner)
  inner.body.finish(parent,'Lysestøberiet',centre,51)
  inner.trim.finish(parent,'Spid og Forme',centre,29)
}
