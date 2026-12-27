import {panes} from '../broend/joinery'
import {along,dist,type Frame} from '../geometry'
import {cornice,sash,shifted,shutters,sides,wall} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf,oak} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import {dormer,pitched} from '../pitched'
import {beam} from '../timbers'
import {front,type YardWork} from '../wing'
import {a,b,c,d,axis,ceiling,entry,floor,point,pos,room,steps,width} from './plan'

export const blue=0x33515a,sea=0x658383,wash=0xb9c6ba,tar=0x433d34
const straw=0xce9b57,eave=7.513,tile=0x995038
const door={x:entry.x,w:entry.w,y:0,h:entry.head}
export const windows=[3.642,6.076].map(x=>({x,y:.912,w:1.923,h:2.144}))

// The shop windows have fixed transoms and a low sill. Open the two
// middle panes of one light to give a clear sightline to the machine.
function window(work:YardWork,o:Hole,open:boolean){
  const {body,trim}=work
  const {x,y,w,h}=o,rail=y+1.473
  recess(body.get('whitewash'),axis,o,chalk,room.front)
  body.stone.box(0xb69b77,axis,x,y-.051,.024,w+.193,.142,.294)
  body.wood.box(chalk,axis,x,y-.048,-.237,w+.147,.106,.484)
  frame(work,axis,x,y,w,h,blue)
  for(const s of sides){
    const u=x+s*(w*.5-.027)
    body.wood.box(blue,axis,u,y+h*.5,-.096,.069,h,.148)
    trim.wood.box(chalk,axis,u+s*.066,y+h*.5,-room.front,.113,h+.166,.063)
  }
  trim.wood.box(chalk,axis,x,y+h+.051,-room.front,w+.242,.133,.067)
  panes(work,axis,{x,y:rail,w:w-.04,h:y+h-rail},-.092,blue,3,1)
  for(let i=0;i<3;i++){
    const u=x+(i-1)*w/3
    if(!open||i===0){
      panes(work,axis,{x:u,w:w/3-.054,y:y+.037,h:rail-y-.084},-.086,sea,1,3)
      continue
    }
    const s=i===1?-1:1,hinge=u+s*(w/6-.036)
    const f=along(axis.point(hinge,-.034),axis.point(hinge+s*.313,.582))
    const span=w/3-.079
    body.wood.box(blue,axis,hinge,(y+rail)*.5,-.089,.066,rail-y,.134)
    panes(work,f,{x:span*.5,y:y+.049,w:span,h:rail-y-.117},0,chalk,1,3)
    trim.iron.box(brass,f,span-.033,y+.242,-s*.089,.033,.146,.048)
    rod(trim.iron,tar,pos(u-s*.141,y+.076,.013),f.pos(span-.021,y+.11,0),.011,6)
  }
  body.wood.box(blue,axis,x,y+.015,-.047,w,.082,.141)
}

function doorcase(work:YardWork){
  const {body,trim}=work,{x,w}=entry
  const h=floor*.5,t=(steps.end-steps.start)*.5
  const l=x-w*.5,r=x+w*.5
  recess(body.get('whitewash'),axis,door,chalk,room.front)
  body.stone.box(0x9d8b75,axis,x,h*.5-.014,-steps.start-t,w+.163,h+.028,t*2)
  body.stone.box(0xa7967f,axis,x,h*1.5,-steps.end+t*.5,w+.088,h,t)
  for(let i=0;i<2;i++){
    const n=-steps.start-i*t
    course(trim.stone,0xb8a489,axis,l-.038,r+.038,h*(i+1),[
      [-.071,n-.014],[-.038,n+.017],[-.015,n+.018],[.006,n-.006],[.006,n-t]
    ])
  }
  frame(work,axis,x,floor,w,door.h-floor,blue)
  for(const s of sides){
    body.wood.box(blue,axis,x+s*(w*.5-.036),(floor+door.h)*.5,-.164,.077,door.h-floor,.309)
    trim.wood.box(chalk,axis,x+s*(w*.5+.068),(floor+door.h)*.5,-.364,.152,door.h-floor,.054)
  }
  const rail=floor+2.106
  panes(work,axis,{x,y:rail,w:w-.107,h:door.h-rail},-.137,blue,4,1)
  leaf(work,along(point(l+.036,.136),point(l+.036,1.428)),w-.114,floor+.021,rail-floor-.065,blue)
  body.wood.box(oak,axis,x,floor-.013,-steps.end,w,.037,.053)
  for(const s of sides){
    const u=x+s*(w*.5+.102)
    raised(trim.stone,0xad977a,axis,u,.328,.012,.293,.647,.144,.019)
    raised(trim.stone,0xd8c6a9,axis,u,3.126,.031,.286,.187,.178,.018)
  }
}

export function shell(work:YardWork){
  const {body,trim}=work
  const upper=[1.382,3.708,6.027].map(x=>({x,y:4.437,w:1.326,h:2.274}))
  const ground=[door,...windows]
  pierced(body.get('render'),axis,width,straw,eave,[...upper,...ground])
  pierced(body.get('whitewash'),shifted(axis,0,-room.front),width,wash,ceiling+.042,ground,floor-.093)
  for(const [i,t] of upper.entries()){
    sash(body,trim,axis,{...t,width:t.w,id:2150+i,frame:chalk,room:i+1,trim:i===1?0xe4cda5:undefined})
    if(i!==1)shutters(trim,axis,t.x,t.y,t.w,t.h,sea)
  }
  for(const [l,r] of [[0,entry.x-entry.w*.5],[entry.x+entry.w*.5,width]]){
    body.stone.box(0x746451,axis,(l+r)*.5,.242,.013,r-l,.591,.11)
    course(trim.stone,0x927c66,axis,l,r,.529,[[-.081,.047],[-.062,.098],[0,.112],[.046,-.016]])
  }
  course(body.stone,0xd7bf99,axis,0,width,4.074,[[-.169,0],[-.107,.11],[-.039,.146],[.015,.227],[.073,.226],[.116,-.011]])
  course(trim.wood,0x5e4936,axis,0,width,3.819,[[-.071,-.011],[-.061,.117],[.023,.128],[.051,-.017]])
  cornice(body,axis,width,eave,0xdecea8,true)
  doorcase(work)
  for(const [i,o] of windows.entries())window(work,o,i===0)
  for(const [p,q] of [[b,c],[d,a]]){
    wall(body.get('render'),0xb89c77,along(p,q),0,dist(p,q),-.084,eave,-.013)
  }
  front(work,along(c,d),dist(c,d),eave,{
    colour:0xb8a179,family:'straw',sash:blue,bays:3,rows:[[1.217,2.947],[4.592,6.447]],door:[2]
  },2157)
  const stack=pitched(body,[a,b,c,d],eave,4.914,tile,.021)
  stack(.654,0xb28261,.857)
  for(const [i,x] of [1.894,5.547].entries())dormer(body,axis,x,eave,-.387,2167+i,false,tile)
  trim.drain(axis,width,entry.x,2087)
  const pipe=axis.point(.216,.176)
  trim.iron.post(0x645d51,pipe,.271,eave-.389,.062,.059,10)
  for(let y=.614;y<eave-.44;y+=1.718)trim.iron.post(tar,pipe,y,y+.053,.081,.081,9)
  rod(trim.iron,tar,pos(.216,eave-.411,-.176),pos(.216,eave-.122,-.331),.062,9)
}

function dado({body,trim}:YardWork,f:Frame,w:number){
  body.wood.box(blue,f,w*.5,floor+.42,.023,w,.839,.051)
  const count=Math.floor(w/.531)
  for(let i=0;i<count;i++){
    raised(trim.wood,0x446268,f,(i+.5)*w/count,floor+.445,.04,w/count-.084,.617,.036,.014)
  }
  body.wood.box(0x263e42,f,w*.5,floor+.08,.049,w,.158,.09)
  course(body.wood,sea,f,0,w,floor+.814,[[-.055,.046],[-.027,.073],[.013,.09],[.033,.119],[.067,.126],[.079,.001]])
  course(body.wood,chalk,f,0,w,ceiling,[[-.149,.003],[-.128,.074],[-.106,.037],[-.033,.141],[-.005,.148]])
}

export function interior(work:YardWork){
  const {body}=work
  const {left:l,right:r,front:a,back:b}=room
  const plaster=body.get('whitewash'),w=r-l,d=b-a
  plaster.box(0xece3cd,axis,(l+r)*.5,ceiling+.111,-(a+b)*.5,w+.186,.222,d+.113)
  for(const [x,z,u,v] of [[l,a,l,b],[l,b,r,b],[r,b,r,a]]){
    const f=along(point(x,z),point(u,v)),span=Math.hypot(u-x,v-z)
    plaster.box(wash,f,span*.5,(ceiling+floor)*.5,-.083,span+.025,ceiling-floor,.166)
    dado(work,f,span)
  }
  const planks=body.get('floorboards'),x=entry.x+entry.w*.5
  for(const [left,right,start] of [[l,x,steps.end],[x,r,a]]){
    planks.quad(0xd0a778,pos(left,floor,start),pos(left,floor,b),pos(right,floor,b),pos(right,floor,start),(right-left)*.407,(b-start)*.456)
    body.wood.box(oak,axis,(left+right)*.5,floor-.053,-(start+b)*.5,right-left,.102,b-start)
  }
  for(const z of [1.512,3.665,5.811]){
    beam(body.wood,0xad8a60,pos(l,ceiling-.072,z),pos(r,ceiling-.072,z),.154,.174,.017)
  }
  const f=shifted(axis,0,-b+.098)
  frame(work,f,1.991,floor,.998,2.137,blue)
  leaf(work,shifted(f,1.492,-.012),.998,floor,2.137,0x436166)
}
