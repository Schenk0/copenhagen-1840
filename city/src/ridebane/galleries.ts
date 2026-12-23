import type {Group} from 'three'
import {along,type Frame} from '../geometry'
import {plankDoor,shifted,sides,Work} from '../mason'
import {course,raised,rod} from '../moulding'
import type {YardWork} from '../wing'
import {casement,pierced} from '../palace/masonry'
import {arcade,coping,cream,limestone,ochre,parapet,plinth,string} from './arcade'
import {portico} from './arcadePlan'
import {portal,line,pt} from './site'

const front=280.041,corner=41.967
const length=corner-portal.centre-portal.half
const bay=length/8

function waterfront(work:YardWork,f:Frame,seed:number){
  const {body,trim}=work
  const windows=Array.from({length:8},(_,i)=>({x:(i+.5)*bay,y:1.689,w:1.704,h:3.629}))
  pierced(body.stone,f,length,cream,string,windows)
  for(const [i,h] of windows.entries()){
    casement(work,f,h,seed+7*i,'plain',0xe8e0cd)
    for(const s of sides){
      for(let j=1;j<=7;j++){
        const w=bay*.5-h.w*.5-.251,x=h.x+(h.w*.5+.169+w*.5)*s
        trim.stone.box(0x9c8b72,f,x,1.269+.583*j,.002,w,.019,.005)
      }
    }
  }
  body.stone.box(ochre,f,length*.5,.564,.033,length,1.281,.087)
  body.stone.box(plinth,f,length*.5,.144,.069,length,.435,.146)
  course(body.stone,limestone,f,0,length,1.221,[[-.128,.01],[-.086,.103],[-.041,.146],[.034,.137],[.121,.032]])
  for(let i=0;i<9;i++){
    const u=i*bay
    body.stone.box(limestone,f,u,3.682,.043,.382,4.994,.142)
    raised(trim.stone,cream,f,u,3.647,.11,.289,4.692,.033,.015)
    if(i===2||i===6){
      const x=u-.21
      rod(trim.iron,0x5c5144,f.pos(x,.351,.159),f.pos(x,6.118,.159),.056,10)
      rod(trim.iron,0x4c4940,f.pos(x,.351,.159),f.pos(x,.131,.298),.067,10)
      trim.iron.box(0x514939,f,x,5.891,.179,.257,.324,.212)
      for(let j=0;j<4;j++)trim.iron.box(0x3e3731,f,x,.608+j*1.651,.119,.201,.047,.277)
    }
  }
  parapet(work,f,length,bay*2)
}

/** The canal elevation is eight bays of tall rectangular windows.
 * Five open arches on the arena side shelter the stable entrances. */
function gallery(work:YardWork,s:number){
  const {body,trim}=work
  const port=portico(s)
  const {f,step,count,depth}=port
  const out=s>0?corner:-portal.half-portal.centre
  const face=line(out,front,out-1,front)
  waterfront(work,face,s<0?1728:1741)
  const rear=shifted(f,0,-depth),w=count*step
  const openings=Array.from({length:count},(_,i)=>({x:(i+.5)*step,y:1.424,w:1.728,h:3.674}))
  const door=s<0?3:1
  pierced(body.stone,rear,w,ochre,string,openings.filter((_,i)=>i!==door))
  for(const [i,h] of openings.entries()){
    if(i===door)plankDoor(trim,rear,h.x,1.822,.122,3.046,0x576157)
    else casement(work,rear,h,1764+3*i+s)
  }
  arcade(work,port,true)
  const north=(u:number)=>s>0?u:w-u
  const adjoin=(u:number,t:number)=>along(f.point(north(u),0),f.point(north(u),s*t))
  // Return walls and the short splayed reveal at the pavilion.
  for(const [u,t] of [[0,1],[w,-1]]){
    const end=adjoin(u,t)
    if(u===0)body.stone.box(ochre,end,-t*s*depth*.5,3.092,-.041,depth+.065,6.336,1.145)
    body.stone.box(cream,end,-t*s*depth*.5,6.821,.015,depth+.065,1.51,.914)
  }
  const cop=pt(s*(portal.centre+portal.half-.16),portal.rear-.043)
  const join=pt(s*13.571,portal.rear-1.42)
  const edge=along(cop,join)
  const run=Math.hypot(join[0]-cop[0],join[1]-cop[1])
  body.stone.box(cream,edge,run*.5,3.757,.046,run+.119,7.672,.261)
  const end=line(s*13.57,portal.rear-1.42,s*13.57,portal.rear-1.42-s)
  body.stone.box(cream,end,s*3.86,3.179,0,7.713,6.477,.28)
  parapet(work,shifted(end,s>0?0:-7.654,0),7.654,7.654)
  // Low roof hidden from the street by the two parapets.
  const lengthwise=front-269.118
  body.stone.box(cream,face,length*.5,2.978,-lengthwise+.527,length-.519,6.254,.223)
  const wall=line(corner*s,front,corner*s,front+s)
  body.stone.box(ochre,wall,-s*lengthwise*.5,3.768,0,lengthwise+.109,7.598,.126)
  const r=body.get('sheet'),p=face.pos
  r.quad(0x726f61,p(0,7.16,-.198),p(0,7.513,-7.171),
    p(length,7.513,-7.171),p(length,7.16,-.198))
  r.quad(0x797869,p(0,7.513,-7.171),p(.177,7.087,-15.149),
    p(length-1.061,7.087,-15.149),p(length,7.513,-7.171))
  for(let i=1;i<37;i++){
    const x=i*length/37
    rod(trim.iron,0x57534a,p(x,7.16,-.261),p(x,7.532,-7.17),.018,5)
  }
  body.stone.box(cream,f,w*.5,6.671,-depth*.5,w+1.512,.943,depth)
  body.stone.box(0xb7aa96,f,w*.5,-.083,-depth*.5,w+.108,.243,depth)
  for(let i=0;i<40;i++)for(let j=0;j<6;j++){
    const a=w/40,b=depth/6
    trim.stone.box((i+j)%3===1?0xae9e87:0xb5a58e,f,(i+.5)*a,.032,-(j+.5)*b,a-.01,.021,b-.009)
  }
}

export function galleries(parent:Group){
  for(const s of sides){
    const work={body:new Work('honed'),trim:new Work('honed')}
    gallery(work,s)
    work.body.finish(parent,'Galleries by the Marble Bridge',pt(s*26,271),463)
    work.trim.finish(parent,'Gates and street windows',pt(s*26,271),132)
  }
}
