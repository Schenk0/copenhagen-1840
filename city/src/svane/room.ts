import {along,dist,type P} from '../geometry'
import {shifted,sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass,frame,leaf} from '../nyhavn/lodging/joinery'
import {pierced,recess,type Hole} from '../palace/masonry'
import type {YardWork} from '../wing'
import {axis,ceil,entry,floor,point,pos,room,steps} from './plan'

export const ivory=0xefe6cc,pine=0x40564c,green=0x233d37
const sand=0xc6b18c,iron=0x453e33,chalk=0xeeddb7
export const windows:Hole[]=[3.761,8.561].map(x=>({x,w:1.292,y:.906,h:2.545}))
export const door:Hole={x:entry.x,w:entry.w,y:floor,h:entry.head-floor}

function shopWindow({body,trim}:YardWork,o:Hole){
  const f=axis,{x,y,w,h}=o
  const p=f.pos
  const l=x-w*.5,r=x+w*.5,bar=y+1.771
  const n=-.137
  recess(body.get('whitewash'),f,o,ivory,room.front)
  const glass=body.get('crownGlass')
  for(const s of sides){
    const u=x+s*(w*.5-.041)
    body.wood.box(green,f,u,y+h*.5,n,.083,h,.178)
    trim.wood.box(pine,f,u-s*.049,y+h*.5,n+.044,.022,h,.065)
    body.wood.box(ivory,f,u+s*.078,y+h*.5,-room.front,.084,h+.078,.061)
    for(const [a,b,count] of [[y,bar,4],[bar,y+h,2]]){
      const k=x+s*.047,v=u-s*.044
      glass.quad(0xd0d5c7,p(k,a,n),p(k,b,n),p(v,b,n),p(v,a,n),1,count)
      for(let j=1;j<count;j++){
        body.wood.box(pine,f,(k+v)*.5,a+(b-a)*j/count,n,.528,.024,.048)
      }
    }
    for(const q of [.267,1.411,1.972]){
      rod(trim.iron,brass,p(u-s*.043,y+q,n+.065),p(u-s*.043,y+q+.102,n+.065),.013,7)
    }
    trim.iron.box(brass,f,x+s*.064,y+.748,n-.047,.031,.111,.022)
    rod(trim.iron,brass,p(x+s*.052,y+.749,n-.052),p(x+s*.107,y+.826,n-.102),.009)
    raised(body.wood,green,f,u+s*.092,y+h*.5,-.011,.121,h+.178,.117,.012)
    rod(trim.wood,pine,p(u+s*.061,y,.101),p(u+s*.061,y+h,.101),.017,7)
  }
  for(const v of [y+.041,bar,y+h-.041]){
    body.wood.box(green,f,x,v,n,w,v===bar?.117:.085,.166)
    trim.wood.box(pine,f,x,v+.021,n+.088,w,.033,.027)
  }
  body.wood.box(green,f,x,y+h*.5,n,w*.083,h,.152)
  trim.wood.box(pine,f,x,y+h*.5,n+.083,.048,h,.026)
  body.stone.box(sand,f,x,y-.082,-.056,w+.411,.164,.582)
  body.wood.box(ivory,f,x,y-.036,-.397,w+.164,.074,.283)
  course(body.wood,pine,f,l-.145,r+.145,y+h,[
    [-.044,0],[-.044,.096],[.066,.099],[.091,.139],[.119,.141],[.144,.169],[.159,-.048]
  ])
  // Small cellar lights under the deep display sills.
  trim.wood.box(0x302b22,f,x,.382,.043,w-.146,.468,.082)
  for(const s of sides){
    trim.stone.box(sand,f,x+s*(w*.5-.056),.369,.119,.149,.527,.134)
    trim.stone.box(0xb49b77,f,x,.371+s*.241,.117,w,.058,.138)
  }
  for(let i=0;i<9;i++){
    const u=x+(i-4)*.117
    rod(trim.iron,iron,p(u,.159,.124),p(u,.578,.124),.014)
  }
  trim.iron.box(iron,f,x,.342,.127,w-.121,.037,.028)
}

function openDoor(work:YardWork){
  const {body,trim}=work
  const {x,w,head}=entry
  const p=axis.pos
  const rail=floor+2.457
  recess(body.get('whitewash'),axis,door,ivory,room.front)
  frame(work,axis,x,floor,w,door.h,green)
  const back=along(point(x,room.front),point(x-1,room.front))
  frame(work,back,0,floor,w,door.h,ivory)
  for(const s of sides){
    const u=x+s*(w*.5-.042)
    const panel=along(point(u,.387),point(u+s*.022,1.247))
    leaf(work,panel,w*.5-.029,floor+.015,rail-floor-.058,green)
    body.wood.box(pine,axis,u,(floor+head)*.5,-.154,.096,door.h,.237)
    trim.iron.box(brass,axis,u-s*.043,floor+1.09,-.224,.036,.311,.043)
    for(const t of [.22,.573,.973]){
      rod(trim.wood,ivory,p(x,rail+.019,-.171),p(x+s*w*.5*t,head-.048,-.171),.014)
    }
    const post=u+s*.227
    body.stone.box(sand,axis,post,floor+.128,.067,.304,.411,.264)
    raised(body.stone,0xd1bb93,axis,post,(head+floor)*.5,.015,.218,door.h-.134,.153,.022)
    rod(trim.stone,ivory,p(post-s*.071,floor+.288,.141),p(post-s*.071,head-.19,.141),.046,9)
    for(const v of [floor+.304,head-.076])trim.stone.box(sand,axis,post,v,.103,.341,.124,.259)
  }
  for(const y of [rail,head-.039])body.wood.box(green,axis,x,y,-.149,w,.104,.206)
  body.get('crownGlass').quad(0xcfd4be,p(x-w*.5,rail,-.172),p(x-w*.5,head,-.172),
    p(x+w*.5,head,-.172),p(x+w*.5,rail,-.172),4,1)
  trim.iron.post(brass,point(x,.165),rail,rail+.07,.11,.041,12)
  const tread=steps.run/steps.count
  body.stone.box(0xc5ac86,axis,x,floor*.5,-.154,w,floor,.589)
  for(let i=0;i<steps.count;i++){
    const edge=steps.start+(i+1)*tread
    const high=floor*(1-i/steps.count)
    const width=steps.half*2+i*.104
    body.stone.box(0x867969,axis,x,high*.5-.024,edge-tread*.5-.007,width,high+.034,tread+.021)
    course(trim.stone,0xb3a38b,axis,x-width*.5,x+width*.5,high,[
      [-.083,edge-.022],[-.072,edge+.014],[-.013,edge+.022],[.001,edge+.011],[.001,edge-tread-.004]
    ])
  }
}

function inside({body,trim}:YardWork){
  const {left,right,front,back}=room
  const x=(left+right)*.5,d=(front+back)*.5,w=right-left
  const plaster=body.get('whitewash')
  const holes=[...windows,door].map(o=>({...o,x:o.x-left}))
  pierced(plaster,shifted(axis,left,-front),w,chalk,ceil+.041,holes,floor-.083)
  plaster.box(chalk,axis,x,(floor+ceil)*.5,-back-.086,w,ceil-floor,.172)
  for(const u of [left-.083,right+.083]){
    plaster.box(chalk,axis,u,(floor+ceil)*.5,-d,.166,ceil-floor,back-front)
  }
  plaster.box(ivory,axis,x,ceil+.083,-d,w,.166,back-front)
  body.wood.box(0x9b7856,axis,x,floor-.113,-d,w,.216,back-front)
  body.get('floorboards').quad(0xe4c18b,pos(left,floor,front),pos(left,floor,back),
    pos(right,floor,back),pos(right,floor,front),w*.421,(back-front)*.433)
  const walls=[point(left,front),point(left,back),point(right,back),point(right,front)]
  function skirting(a:P,b:P){
    const f=along(a,b),len=dist(a,b)
    body.wood.box(0x73583f,f,len*.5,floor+.071,.012,len,.142,.054)
    trim.wood.box(0xa78660,f,len*.5,floor+.148,.021,len,.028,.072)
  }
  for(let i=0;i<4;i++){
    const a=walls[i],b=walls[(i+1)%4]
    const f=along(a,b),span=dist(a,b)
    course(plaster,ivory,f,0,span,ceil,[
      [-.163,0],[-.163,.044],[-.138,.054],[-.122,.046],[-.067,.081],[-.041,.124],[-.042,.143],[.02,.143]
    ])
    trim.wood.box(0xb39561,f,span*.5,ceil-.184,.014,span,.012,.023)
    if(i<3)skirting(a,b)
  }
  skirting(walls[3],point(entry.x+entry.w*.5+.131,front))
  skirting(point(entry.x-entry.w*.5-.131,front),walls[0])
}

export function shopShell(work:YardWork){
  inside(work)
  openDoor(work)
  for(const o of windows)shopWindow(work,o)
}
