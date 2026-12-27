import type {Group} from 'three'
import {along,dist,type P,type V} from '../geometry'
import {cornice,sash,sides,wall,Work} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,chalk,frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {glass} from '../windows'
import {door,frontLights,lights,sideLights,sideWall} from './lights'
import {axis,centre,design,entry,floor,front,length,plot,point,room,steps,storey,street,width} from './plan'
import {salonWalls} from './salon'
import {stairway} from './stairs'

const green=0x30473c,sand=0xc6b899,cream=0xe7d9b6,flint=0x8c7c69
const {h:eaves,tile,rise}=design
export const trade={x:width*.75,y:floor-.227,w:1.846,h:.371}
export const number={x:1.996,y:2.387}

function entrance(work:YardWork){
  const {body,trim}=work
  const p=street.pos,{x,w,y}=door,top=entry.top
  const rail=top-.49
  recess(body.get('whitewash'),street,door,cream,room.wall)
  frame(work,street,x,y,w,top-y,cream)
  for(const s of sides){
    const u=x+s*(w*.5-.043)
    const panel=along(front(u,.394),front(u+.022*s,1.176))
    leaf(work,panel,w*.5-.035,y+.008,rail-y-.048,green)
    body.wood.box(green,street,u,(top+y)*.5,-.227,.092,top-y,.32)
    raised(body.stone,sand,street,u+.11*s,y+.128,.036,.217,.289,.13,.017)
    for(const k of [.22,.589,.918]){
      rod(trim.wood,chalk,p(x,rail+.019,-.153),p(x+s*k*w*.5,top-.041,-.153),.016)
    }
  }
  for(const z of [rail,top-.043])body.wood.box(green,street,x,z,-.139,w,.072,.155)
  body.get('crownGlass').quad(0xcfd5ca,p(x-w*.5,rail,-.147),p(x-w*.5,top,-.147),
    p(x+w*.5,top,-.147),p(x+w*.5,rail,-.147),3,1)
  trim.iron.post(brass,front(x,.116),rail,rail+.098,.086,.029,9)
  body.stone.box(flint,street,x,y*.5-.013,-.179,w+.284,y+.012,.629)
  const tread=steps.run/steps.count
  for(let i=0;i<steps.count;i++){
    const edge=steps.start+(i+1)*tread
    const h=y*(1-i/steps.count),half=steps.half+i*.021
    body.stone.box(flint,street,x,h*.5-.017,edge-tread*.5,2*half,h+.002,tread+.008)
    course(trim.stone,sand,street,x-half,x+half,h,[
      [-.058,edge-.022],[-.046,edge+.018],[-.008,edge+.021],[0,edge+.009],[0,edge-tread-.01]
    ])
  }
  raised(body.wood,green,street,trade.x,trade.y,.038,trade.w,trade.h,.079,.014)
  raised(trim.wood,green,street,number.x,number.y,.041,.342,.251,.061,.012)
}

function face(work:YardWork){
  const {body,trim}=work
  const {base}=design
  const holes:Hole[]=[{x:width*.75,w:1.346,y:base+.6,h:1.798}]
  for(let j=2;j<5;j++)for(const x of [width*.25,width*.75]){
    holes.push({x,w:1.314,y:base+j*storey+.644,h:j===4?1.57:1.798})
  }
  pierced(body.get('render'),street,width,design.color,eaves,[door,...frontLights,...holes])
  for(const [i,o] of holes.entries()){
    sash(body,trim,street,{...o,width:o.w,id:1010+i,frame:chalk,room:(i+2)%8})
  }
  const u=entry.u+entry.w*.5+.172
  body.stone.box(flint,street,(u+width)*.5,.245,.031,width-u,.518,.104)
  // Low cellar grille below the window beside the smith's door.
  body.wood.box(0x30291f,street,trade.x,.99,.016,1.117,.531,.067)
  for(let i=0;i<8;i++)rod(trim.iron,0x483a31,street.pos(trade.x+(i-3.5)*.136,.724,.074),
    street.pos(trade.x+(i-3.5)*.136,1.259,.074),.015,5)
  for(const z of [.709,1.281])trim.stone.box(sand,street,trade.x,z,.051,1.307,.087,.145)
  course(body.stone,cream,street,0,width,floor+.054,[
    [-.084,-.019],[-.084,.089],[-.063,.159],[-.009,.187],[.04,.186],[.062,.137],[.114,-.013]
  ])
  cornice(body,street,width,eaves,cream)
  entrance(work)
}

function backs(work:YardWork){
  const {body,trim}=work
  const {a,b,c,h,e}=plot
  const plaster=body.get('render')
  for(const [v,q] of [[e,a],[b,c]]){
    wall(plaster,0xc3ac83,along(v,q),0,dist(v,q),-.076,eaves,-.012)
  }
  const other=along(c,h),span=dist(c,h)
  pierced(plaster,sideWall,length,0xc6a571,eaves,sideLights)
  wall(plaster,0xcba778,other,0,span,-.071,eaves)
  // The yard is barely three metres wide. The rows above the landing
  // are seen obliquely from below and share the regular glazing.
  for(const [f,w,count] of [[sideWall,length,6],[other,span,3]] as const){
    for(let i=0;i<count;i++){
      const x=w*(i+.5)/count
      for(let j=0;j<5;j++){
        if(f===sideWall&&i>1&&j===1)continue
        const y=design.base+j*storey+.592,top=y+(j===4?1.512:1.774)
        const p=f.pos
        glass(body.panes,0x756653,1347+i+3*j,p(x-.575,y,.012),p(x-.575,top,.012),
          p(x+.575,top,.012),p(x+.575,y,.012),-1,true)
        trim.wood.box(0xb49e79,f,x,y-.048,.045,1.289,.09,.171)
      }
    }
    cornice(body,f,w,eaves,cream)
  }
}

function roof(body:Work){
  const {a,b,c,h,e}=plot
  const corners=[a,b,c,h,e]
  const frontRidge=point(3.282,3.711),backRidge=point(2.963,12.424)
  const v=([x,z]:P,y:number):V=>[x,y,z]
  const ridge=eaves+rise
  for(let i=0;i<5;i++){
    const l=corners[i],r=corners[(i+1)%5]
    const f=along(l,r),w=dist(l,r)
    const p=i===2||i===3?backRidge:frontRidge,q=i===1||i===2?backRidge:frontRidge
    const uv=([x,z]:P):P=>[((x-l[0])*f.dx+(z-l[1])*f.dz)/2.09,
      Math.hypot((z-l[1])*f.dx-(x-l[0])*f.dz,rise)/1.984]
    const width=w/2.09
    body.roof.tri(tile,v(l,eaves),v(p,ridge),v(r,eaves),[0,0],uv(p),[width,0])
    if(p!==q)body.roof.tri(tile,v(p,ridge),v(q,ridge),v(r,eaves),uv(p),uv(q),[width,0])
    rod(body.wood,tile,v(l,eaves),v(p,ridge),.081,6)
  }
  rod(body.wood,tile,v(frontRidge,ridge),v(backRidge,ridge),.092)
  const chimney=body.get('red')
  for(const d of [5.144,10.662]){
    const x=3.282-.036*(d-3.711)
    chimney.box(0xb58965,axis,x,ridge-.023,-d,.694,2.351,.792)
    chimney.box(0x956949,axis,x,ridge+1.064,-d,.763,.156,.878)
    body.stone.box(0x837564,axis,x,ridge+1.178,-d,.817,.085,.946)
    body.wood.box(0x362a1d,axis,x,ridge+1.222,-d,.421,.014,.493)
  }
}

export function house(parent:Group){
  const streetWork={body:new Work(),trim:new Work()}
  face(streetWork)
  backs(streetWork)
  roof(streetWork.body)
  streetWork.body.finish(parent,'Ulfeldtsplads No. 101',centre,276)
  streetWork.trim.finish(parent,'Kleinsmedens Hus',centre,54)
  const rooms={body:new Work(),trim:new Work()}
  lights(rooms)
  stairway(rooms)
  salonWalls(rooms)
  rooms.body.finish(parent,'Paa første Sal',centre,51)
  rooms.trim.finish(parent,'Forgangen',centre,25)
}
