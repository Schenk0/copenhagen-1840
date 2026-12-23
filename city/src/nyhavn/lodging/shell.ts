import {type Frame} from '../../geometry'
import {sides} from '../../mason'
import {course} from '../../moulding'
import type {YardWork} from '../../wing'
import {chalk,frame,ivory,leaf,linen,panel,side} from './joinery'
import {axis,floor,room,stair} from './site'
import {boards,staircase} from './stairs'

const {front,back,left,right,opening,span,wall,door,doorWidth,ceil}=room
const enter=opening-span*.5,end=opening+span*.5
const study=0x7d9a9a,bedroom=0xc5ac82

function finish(work:YardWork,f:Frame,length:number,width:number,full=true){
  const {body,trim}=work
  const y=full?.847:.581
  const n=full?.026:.059
  body.wood.box(chalk,f,length*.5,floor+y*.5,n*.36,length,y,n)
  course(body.wood,linen,f,0,length,floor,[
    [0,.013],[0,.079],[.102,.079],[.115,.067],[.119,.041],[.126,.031]
  ])
  course(trim.wood,ivory,f,0,length,floor+y,[
    [-.064,.023],[-.064,.043],[-.051,.053],[-.043,.05],[-.026,.061],[-.012,.076],[.013,.076],[.017,-.007]
  ])
  if(length>.484){
    const slots=Math.max(1,Math.round(length/width))
    for(let i=0;i<slots;i++){
      panel(work,f,length*(i+.5)/slots,floor+y*.5+.031,n*.831,length/slots-.161,y-.323,chalk)
    }
  }
}

function top(work:YardWork,f:Frame,length:number){
  course(work.body.get('whitewash'),ivory,f,0,length,ceil,[
    [-.176,-.01],[-.176,.025],[-.16,.037],[-.146,.035],[-.14,.026],[-.104,.043],
    [-.076,.083],[-.058,.121],[-.041,.124],[-.038,.144],[-.027,.158],[.012,.163]
  ])
}

function doors(work:YardWork){
  const s=stair.left
  const thickness=s-right
  const plaster=work.body.get('whitewash')
  const h=ceil-floor
  const make=(a:number,b:number,c:number,y=0)=>{
    plaster.box(c,axis,(s+right)*.5,floor+(h+y)*.5,-(a+b)*.5,thickness,h-y,b-a)
  }
  make(front,wall,study)
  make(wall,door-doorWidth*.5,bedroom)
  make(door-doorWidth*.5,door+doorWidth*.5,linen,2.146)
  make(door+doorWidth*.5,back,bedroom)
  frame(work,side(right,door+.5,right,door-.5),.5,floor,doorWidth,2.146)
  frame(work,side(s,door-.5,s,door+.5),.5,floor,doorWidth,2.146)
  leaf(work,side(right-.109,door-doorWidth*.5,right-.232,door-1.742),doorWidth-.023,floor+.017,2.115,chalk)
  for(const [a,b,y] of [[left,enter,0],[end,right,0],[enter,end,2.228]]){
    plaster.box(a===enter?linen:study,axis,(a+b)*.5,floor+(h+y)*.5,-wall+.052,b-a,h-y,.104)
    plaster.box(a===enter?linen:bedroom,axis,(a+b)*.5,floor+(h+y)*.5,-wall-.052,b-a,h-y,.104)
  }
  for(const s of sides){
    const f=side(opening-s*.5,wall+s*.104,opening+s*.5,wall+s*.104)
    frame(work,f,.5,floor,span,2.228)
    const x=opening+s*span*.5
    leaf(work,side(x,wall-.216,x+s*.716,wall-.372),span*.5-.017,floor+.015,2.203,ivory,s===1)
  }
  // An adjoining door to the rest of the family's flat.
  const roomDoor=side(right-.031,3.502,right-.031,2.301)
  leaf(work,roomDoor,1.146,floor+.019,2.152,chalk)
  frame(work,side(right,3.502,right,2.301),.573,floor,1.146,2.182)
}

export function shell(work:YardWork){
  staircase(work)
  const {body}=work
  const w=right-left,d=back-front
  const plaster=body.get('whitewash')
  plaster.box(chalk,axis,(left+right)*.5,ceil+.061,-(back+front)*.5,w,.122,d+.116)
  body.wood.box(linen,axis,(left+right)*.5,floor-.119,-(back+front)*.5,w,.224,d+.116)
  boards(work,0xf0d6b1,left,right,front-.022,back+.022,floor)
  for(const [a,b,c] of [[front,wall,study],[wall,back,bedroom]]){
    plaster.box(c,axis,left-.071,(floor+ceil)*.5,-(a+b)*.5,.142,ceil-floor,b-a)
    const toward=side(left,a,left,b),away=side(right,b,right,a)
    finish(work,toward,b-a,1.219)
    top(work,toward,b-a)
    top(work,away,b-a)
    const l=side(left,b,left+1,b),r=side(right,a,right-1,a)
    top(work,l,w)
    top(work,r,w)
  }
  finish(work,side(right,2.186,right,front),2.186-front,1.09)
  finish(work,side(right,wall-.104,right,3.672),wall-.104-3.672,1.09)
  finish(work,side(right,door-doorWidth*.5-.136,right,wall+.104),door-doorWidth*.5-.24-wall,1.16)
  for(const n of [wall-.104,wall+.104]){
    const a=n<wall?side(left,n,enter,n):side(enter,n,left,n)
    const b=n<wall?side(end,n,right,n):side(right,n,end,n)
    finish(work,a,enter-left,1.164)
    finish(work,b,right-end,1.09)
  }
  finish(work,side(right,front,left,front),w,1.694,false)
  finish(work,side(left,back,right,back),w,1.694,false)
  doors(work)
}
