import {along,dist,type Frame} from '../geometry'
import {shifted,sides} from '../mason'
import {rod} from '../moulding'
import {brass,chalk,ivory} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {ceil,end,entry,floor,front,length,point,room,start,steps,street,width} from './plan'

export const door:Hole={x:entry.u,w:entry.w,y:steps.height,h:entry.top-steps.height}
export const sill=floor+.661
export const frontLights:Hole[]=[entry.u,width-entry.u].map((x,i)=>({
  x,y:sill,h:1.927,w:i?1.456:1.316
}))
export const sideWall=along(point(0,length),point(0,0))
export const innerWall=along(point(room.left,length),point(room.left,0))
export const sideLights:Hole[]=[1.611,4.46,7.636,10.842].map((d,i)=>({
  x:length-d,y:i>1?floor-.136:sill,h:i>1?2.611:1.887,w:i>1?1.525:1.313
}))
export const blue=0x789097,casement=0xf2e5c4

// The two lower lights of the market window fold out from the jambs.
// The meeting stile moves with the leaf to leave the view unobstructed.
function window({body,trim}:YardWork,f:Frame,o:Hole,open:boolean,depth:number,wide=false){
  const {x,y,w,h}=o
  const head=y+h,rail=y+h*.713
  const glass=body.get('crownGlass')
  recess(body.get('whitewash'),f,o,ivory,depth)
  body.stone.box(0xb2a386,f,x,y-.057,.006,w+.174,.113,.316)
  const board=wide?.598:.456
  body.wood.box(casement,f,x,y-.034,-.142-board*.5,w+.108,.068,board)
  trim.wood.box(0xc69156,f,x,y-.059,-.142-board,w+.138,.029,.037)
  for(const s of sides){
    const hinge=x+s*(w*.5-.07),n=-.128
    const edge=x+s*.028
    const closed=along(f.point(hinge,n),f.point(edge,n))
    const lower=open?along(f.point(hinge,n),f.point(hinge+s*.104,.658)):closed
    const span=dist(f.point(hinge,n),f.point(edge,n))
    body.wood.box(chalk,f,hinge+.037*s,y+h*.5,n,.076,h,.132)
    trim.wood.box(ivory,f,hinge+.102*s,y+h*.5,-depth,.061,h+.047,.058)
    for(const [a,b,g,count] of [[y+.064,rail-.039,lower,3],[rail+.039,head-.054,closed,1]] as const){
      const p=g.pos
      glass.quad(0xd0d5c9,p(0,a,0),p(0,b,0),p(span,b,0),p(span,a,0),1,count)
      for(const u of [.014,span-.014])body.wood.box(casement,g,u,(a+b)*.5,0,.033,b-a,.055)
      for(let j=0;j<=count;j++){
        const frame=!j||j===count
        body.wood.box(casement,g,span*.5,a+(b-a)*j/count,0,span,frame?.044:.021,frame?.046:.033)
      }
    }
    const p=lower.pos
    for(const t of [.121,.81]){
      const v=y+t*(rail-y)
      rod(trim.iron,brass,p(0,v,-s*.032),p(0,v+.095,-s*.032),.011)
    }
    trim.iron.box(brass,lower,span-.016,y+.702,s*.034,.026,.097,.012)
    rod(trim.iron,brass,p(span-.014,y+.731,s*.035),p(span-.08,y+.69,s*.056),.007)
    if(open)rod(trim.iron,0x645540,p(.291,y+.098,-s*.038),f.pos(hinge-s*.224,y+.081,-.089),.008)
  }
  for(const t of [y+.031,rail,head-.027])body.wood.box(casement,f,x,t,-.128,w,.066,.136)
  body.wood.box(casement,f,x,(rail+head)*.5,-.128,.058,head-rail,.132)
  if(!open)body.wood.box(casement,f,x,(rail+y)*.5,-.128,.057,rail-y,.132)
}

export function lights(work:YardWork){
  const {body}=work
  const lining=body.get('whitewash')
  const inside=shifted(street,start,-room.wall)
  const shiftedHole=(o:Hole)=>({...o,x:o.x-start})
  pierced(lining,inside,end-start,blue,ceil,frontLights.map(shiftedHole),floor-.147)
  pierced(lining,inside,end-start,0xf0dda9,floor-.146,[shiftedHole(door)],steps.height-.01)
  for(const [i,o] of frontLights.entries())window(work,street,o,i===1,room.wall,true)
  const d=room.back
  pierced(lining,shifted(innerWall,length-d,0),d-room.front,blue,ceil,
    sideLights.slice(0,2).map(o=>({...o,x:o.x+d-length})),floor-.147)
  for(const o of sideLights)window(work,sideWall,o,false,room.left)
  // Narrow rebated returns at the ends of the sills.
  for(const {x,w} of frontLights)for(const s of sides){
    trimSupport(work,x+s*(w*.5-.117))
  }
}

function trimSupport({trim}:YardWork,u:number){
  const f=along(front(u,.423),front(u,.701))
  trim.wood.box(chalk,f,.029,sill-.153,0,.069,.203,.043)
  rod(trim.wood,casement,f.pos(0,sill-.245,0),f.pos(.247,sill-.066,0),.025,5)
}
