import {along,type Frame} from '../../geometry'
import {sides,shifted} from '../../mason'
import {raised,rod} from '../../moulding'
import {pierced,recess,type Hole} from '../../palace/masonry'
import type {YardWork} from '../../wing'
import {brass,chalk,frame,ivory,leaf} from './joinery'
import {entry,first,floor,room} from './site'

function lights({body,trim}:YardWork,f:Frame,x:number,w:number,y:number,h:number,rows:number,c:number){
  const p=f.pos
  body.get('crownGlass').quad(0xc5cbbc,p(x,y,0),p(x,y+h,0),p(x+w,y+h,0),p(x+w,y,0),1,rows)
  for(const u of [x+.018,x+w-.018])body.wood.box(c,f,u,y+h*.5,0,.038,h,.053)
  for(let i=0;i<=rows;i++){
    const edge=!i||i===rows
    const v=y+h*i/rows
    body.wood.box(c,f,x+w*.5,v,0,w,edge?.043:.019,edge?.051:.029)
    if(!edge)rod(trim.wood,ivory,p(x,v,-.014),p(x+w,v,-.014),.008,5)
  }
}

export function trueWindow(work:YardWork,f:Frame,o:Hole,i:number,back:boolean){
  const {body,trim}=work,{x,y,w,h}=o
  const sill=y+h*.656,depth=back?.429:room.front
  recess(body.get('whitewash'),f,o,chalk,depth)
  body.stone.box(0xad9d87,f,x,y-.048,-.039,w+.176,.107,.416)
  trim.stone.box(0x756755,f,x,y-.124,.086,w+.092,.039,.096)
  body.wood.box(ivory,f,x,y-.036,-.32,w+.081,.071,.357)
  trim.wood.box(chalk,f,x,y-.092,-.414,w+.063,.048,.078)
  for(const s of sides){
    const u=x+s*(w*.5-.022)
    body.wood.box(chalk,f,u,y+h*.5,-.295,.047,h,.259)
    trim.wood.box(ivory,f,u+s*.041,y+h*.5,-depth,.088,h+.095,.038)
  }
  for(const v of [y+.031,sill,y+h-.036])body.wood.box(ivory,f,x,v,-.144,w,.061,.128)
  const open=y>floor&&(!back||i===1)
  body.wood.box(ivory,f,x,sill+(h+y-sill)*.5,-.139,.058,h+y-sill,.133)
  for(const s of sides){
    const swing=open&&(back?s===1:i===1||s===-1&&i===2)
    const hinge=x+s*(w*.5-.047)
    const span=w*.5-.048
    const start=f.point(hinge,-.126)
    const angle=swing?1.376-.151*s+.271*i:0
    const casement=along(start,f.point(hinge-s*span*Math.cos(angle),span*Math.sin(angle)-.126))
    lights(work,casement,0,span,y+.064,sill-y-.116,3,ivory)
    lights(work,shifted(f,s<0?hinge:x+.028,-.135),0,span-.028,sill+.046,y+h-sill-.111,1,ivory)
    const hardware=casement.pos
    for(const high of [.114,.968])rod(trim.iron,brass,hardware(.005,y+high,-.03),hardware(.005,y+high+.073,-.03),.009,6)
    trim.iron.box(brass,casement,span-.025,y+.674,s*.032,.021,.079,.012)
    rod(trim.iron,brass,hardware(span-.021,y+.681,s*.03),hardware(span-.041,y+.718,s*.067),.011,6)
  }
}

// The recess and inside plaster use exactly the holes already cut into
// the street wall. Leave only the stairwell open on the lower storeys.
export function lining(work:YardWork,f:Frame,w:number,holes:Hole[],back:boolean){
  const plaster=work.body.get('whitewash')
  function skin(l:number,r:number,low:number,high:number){
    const keep=holes.filter(v=>v.x>l&&v.x<r&&v.y+v.h>=low&&v.y<=high)
    pierced(plaster,shifted(f,l,back?-.429:-room.front),r-l,chalk,high,
      keep.map(v=>({...v,x:v.x-l})),low)
  }
  if(back){
    skin(w-8.991,w-5.354,-.091,floor-.144)
    skin(w-8.991,w,floor-.144,room.ceil+.158)
  }else skin(0,5.396,floor-.144,room.ceil+.158)
}

export function courtDoor(work:YardWork,f:Frame,o:Hole){
  const {body,trim}=work,{x,w}=o
  const c=0x414f42
  recess(body.stone,f,o,0xad9a7e,.429,true)
  frame(work,f,x,.021,w,entry.h,c)
  body.wood.box(c,f,x,entry.h+.05,-.135,w+.201,.13,.475)
  body.wood.box(c,f,x,entry.high-.05,-.194,w,.103,.341)
  for(const u of [x-w*.5+.044,x+w*.5-.044,x])body.wood.box(c,f,u,(entry.high+entry.h)*.5,-.14,.083,entry.high-entry.h,.134)
  for(const s of sides){
    lights(work,shifted(f,x+s*w*.25-w*.25+.069,-.141),0,w*.5-.128,entry.h+.134,entry.high-entry.h-.254,3,c)
    const hinge=x+s*(w*.5-.021)
    const a=along(f.point(hinge,.048),f.point(hinge+s*.66,.172))
    leaf(work,a,.678,.047,entry.h-.047,c,s<0)
    const u=x+s*(w*.5+.11)
    raised(trim.stone,0xc5ab8e,f,u,.198,-.013,.217,.427,.178,.018)
  }
  body.stone.box(0x948878,f,x,.018,-.141,w+.026,.089,.774)
  body.stone.box(0xe4ccab,f,x,first-.372,.018,w+.335,.121,.192)
}
