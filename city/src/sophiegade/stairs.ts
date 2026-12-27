import {along} from '../geometry'
import {sides} from '../mason'
import {rod} from '../moulding'
import {chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {axis,ceil,count,entry,first,floor,point,pos,room,run,stair} from './plan'

const {left,mid,right,foot,head,front,back}=stair
const h=first*.5,tread=run/count,rise=h/count
const pine=0xbd8b54,oak=0x875838,walnut=0x563524,green=0x5a6c5e,straw=0xe0c89e

export function boards({body}:YardWork,l:number,r:number,a:number,b:number,y:number,dye:number){
  body.get('floorboards').quad(dye,pos(l,y,a),pos(l,y,b),pos(r,y,b),pos(r,y,a),(r-l)*.412,(b-a)*.427)
}

function deck(work:YardWork,a:number,b:number,y:number){
  const {body}=work
  body.get('whitewash').box(chalk,axis,(left+right)*.5,y-.137,-(a+b)*.5,right-left,.151,b-a)
  body.wood.box(oak,axis,(left+right)*.5,y-.033,-(a+b)*.5,right-left,.063,b-a)
  boards(work,left,right,a,b,y,0xd3a979)
}

// A darker limewash follows the pitch of the handrail and continues
// round the landings. The window sills at the back sit below the rail.
function wash({body,trim}:YardWork,x:number,a:number,b:number,low:number,high=low){
  const sign=x===left?1:-1,u=x+sign*.004
  body.get('whitewash').quad(0xc8a874,pos(u,low,a),pos(u,low+.879,a),
    pos(u,high+.879,b),pos(u,high,b))
  rod(trim.wood,oak,pos(u,low+.876,a),pos(u,high+.876,b),.027,6)
}

function newel({body,trim}:YardWork,i:number){
  const y=i*h,d=i%2?head:foot
  body.wood.box(green,axis,mid,y+.474,-d,.142,1.121,.142)
  for(const z of [.122,.803,.952])trim.wood.box(chalk,axis,mid,y+z,-d,.169,.039,.169)
  trim.wood.box(walnut,axis,mid,y+1.031,-d,.189,.067,.189)
  trim.wood.post(oak,point(mid,d),y+1.059,y+1.14,.083,.031,8)
}

function climb(work:YardWork,i:number){
  const {body,trim}=work
  const sign=i%2?-1:1,base=h*i
  const a=sign>0?left:mid,b=sign>0?mid:right,x=(a+b)*.5
  const start=sign>0?foot:head,end=sign>0?head:foot
  const rail=mid-sign*.052,outside=sign>0?left:right
  const plaster=body.get('whitewash')
  wash(work,outside,start,end,base,base+h)
  plaster.quad(chalk,pos(a,base-.193,start),pos(b,base-.193,start),
    pos(b,base+h-.193,end),pos(a,base+h-.193,end))
  // The deep carved string also closes the wedge below each riser.
  for(const u of [rail,outside+sign*.019]){
    body.wood.quad(green,pos(u,base-.213,start),pos(u,base+.287,start),
      pos(u,base+h+.287,end),pos(u,base+h-.213,end))
    rod(trim.wood,chalk,pos(u,base+.279,start),pos(u,base+h+.279,end),.026,6)
  }
  for(let j=0;j<count;j++){
    const d=start+sign*j*tread,y=base+(j+1)*rise
    body.wood.box(0x9a774e,axis,x,y-rise*.5-.028,-d,b-a,rise+.048,.044)
    body.wood.box(j%3?pine:0xb8834d,axis,x,y-.027,-d-sign*tread*.5+.018*sign,b-a,.056,tread+.039)
    rod(trim.wood,oak,pos(a,y-.024,d-.031*sign),pos(b,y-.024,d-.031*sign),.021,6)
    for(const t of [.271,.769]){
      const z=d+tread*t*sign,q=point(rail,z),height=.889+(t-.5)*rise
      trim.wood.box(chalk,axis,rail,y+.168,-z,.039,.326,.04)
      trim.wood.post(ivory,q,y+.323,y+.402,.036,.014,6)
      trim.wood.post(chalk,q,y+.401,y+height-.164,.014,.025,6)
      trim.wood.box(chalk,axis,rail,y+height-.077,-z,.041,.176,.041)
    }
  }
  for(const [dy,r,c] of [[.989,.043,walnut],[.944,.034,oak]]){
    rod(body.wood,c,pos(rail,base+dy,start),pos(rail,base+h+dy,end),r,8)
  }
}

// The doors on intermediate floors stay closed. The final leaf folds
// against the linen press on the room side of the upper landing.
function doors(work:YardWork){
  const {body,trim}=work
  const side=along(point(1.894,4.039),point(1.894,1.242))
  frame(work,side,1.25,0,1.018,2.184,chalk)
  leaf(work,along(side.point(.756,.032),side.point(1.758,.032)),.992,.012,2.143,green)
  const closet=along(point(mid,foot),point(right,foot))
  body.wood.box(oak,axis,(mid+right)*.5,(first-.22)*.5,-foot-.113,right-mid,first-.22,.21)
  frame(work,closet,(right-mid)*.5,0,.987,2.102,ivory)
  leaf(work,along(point(mid+.267,foot-.035),point(right-.256,foot-.035)),.955,.021,2.061,green)
  const entrySide=along(point(right,front),point(left,front))
  frame(work,entrySide,1.781,first,1.006,2.152,ivory)
  leaf(work,along(entrySide.point(1.291,.057),entrySide.point(2.283,.057)),.982,first+.023,2.093,green)
  const wall=along(point(0,room.back),point(right,room.back))
  frame(work,wall,room.door,floor,room.w,2.187,ivory)
  frame(work,entrySide,right-room.door,floor,room.w,2.187,ivory)
  const hinge=room.door+room.w*.5-.041
  leaf(work,along(point(hinge,room.back),point(hinge-.039,room.back-1.228)),1.203,floor+.022,2.139,green)
  // Rail across the head of the empty bay on the top floor.
  for(let i=0;i<10;i++){
    const x=left+(i+.5)*(mid-left)/10
    trim.wood.box(chalk,axis,x,floor+.47,-foot,.043,.94,.045)
  }
  rod(body.wood,walnut,pos(left,floor+.953,foot),pos(mid,floor+.953,foot),.052,8)
}

export function landing(work:YardWork){
  const {body,trim}=work
  const plaster=body.get('whitewash')
  function partition(l:number,r:number,a:number,b:number,low:number,high:number,dye=straw){
    plaster.box(dye,axis,(l+r)*.5,(low+high)*.5,-(a+b)*.5,r-l,high-low,b-a)
  }
  partition(left-.237,left,.359,front,-.29,floor-.087)
  partition(1.894,right,.363,front,-.269,floor-.087)
  partition(left-.243,entry.x-entry.w*.5,.356,.42,0,first)
  partition(entry.x+entry.w*.5,1.899,.356,.42,0,first)
  partition(left,1.896,.356,.42,entry.head,first)
  partition(left,1.896,.39,front,first-.134,first,chalk)
  partition(left,1.894,room.back,front,first,floor)
  partition(left-.198,left,front,back,0,ceil)
  partition(right,right+.208,front,back,0,ceil)
  partition(left,right,front,back,ceil,ceil+.167,ivory)
  // Street-level passage and bed below the stairs.
  body.get('graniteSetts').quad(0xc3ac84,pos(left,.009,.268),pos(left,.009,foot),
    pos(right,.009,foot),pos(right,.009,.268),1.042,2.394)
  for(const [x,a,b] of [[left+.017,.391,front],[1.877,.391,2.156],[1.877,3.421,front]]){
    const d=-(a+b)*.5
    body.wood.box(green,axis,x,.47,d,.043,.94,b-a)
    trim.wood.box(0x849082,axis,x,.938,d,.085,.078,b-a)
    trim.wood.box(oak,axis,x,.082,d,.082,.164,b-a)
  }
  for(const y of [h,3*h])deck(work,head,back,y)
  for(const y of [first,floor])deck(work,front,foot,y)
  for(const x of [left,right]){
    for(const y of [0,first,floor])wash(work,x,front,foot,y)
    for(const y of [h,3*h])wash(work,x,head,back,y)
  }
  for(let i=0;i<4;i++)climb(work,i)
  for(let i=0;i<5;i++)newel(work,i)
  doors(work)
}
