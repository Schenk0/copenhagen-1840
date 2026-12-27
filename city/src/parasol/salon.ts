import {along,dist} from '../geometry'
import {sides,wall} from '../mason'
import {course} from '../moulding'
import {chalk,frame,ivory,leaf} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {blue} from './lights'
import {axis,ceil,corners,floor,local,point,room,salon} from './plan'

export function salonWalls(work:YardWork){
  const {body,trim}=work
  const {door,w,back,left,right}=room
  const span=salon-back
  const plaster=body.get('whitewash')
  const l=door-w*.5,r=door+w*.5
  for(const [a,b,y] of [[left,l,floor-.202],[r,right,floor-.202],[l,r,floor+2.104]]){
    plaster.box(blue,axis,(a+b)*.5,(ceil+y)*.5,-back-span*.5,b-a,ceil-y,span)
  }
  for(const s of sides)body.wood.box(ivory,axis,door+s*w*.5,floor+1.052,-back-span*.5,.059,2.104,span+.031)
  body.wood.box(chalk,axis,door,floor+2.117,-back-span*.5,w,.092,span+.026)
  body.wood.box(0x895331,axis,door,floor-.01,-back-span*.5,w,.034,span+.022)
  frame(work,along(point(0,back),point(1,back)),door,floor,w,2.104,chalk)
  frame(work,along(point(0,salon),point(-1,salon)),-door,floor,w,2.104,chalk)
  leaf(work,along(point(r-.043,back),point(r-.106,4.652)),w-.055,floor+.022,2.046,chalk)
  body.get('floorboards').surface(0xd3a377,corners,()=>floor,p=>{
    const [x,d]=local(p)
    return [x*.412,d*.419]
  })
  plaster.surface(ivory,corners,()=>ceil)
  for(let i=0;i<corners.length;i++){
    const a=corners[i],b=corners[(i+1)%corners.length]
    const f=along(a,b),span=dist(a,b)
    if(i===2||i===4)wall(plaster,blue,f,0,span,floor-.128,ceil)
    course(plaster,ivory,f,0,span,ceil,[
      [-.143,.011],[-.143,.061],[-.109,.064],[-.106,.037],[-.047,.098],[-.034,.137],[.016,.138],[.015,.009]
    ])
    trim.wood.box(0xb99962,f,span*.5,ceil-.159,.022,span,.012,.021)
    function dado(x:number,end:number){
      body.wood.box(0xc7c8b4,f,(x+end)*.5,floor+.276,.013,end-x,.556,.036)
      body.wood.box(0x977152,f,(x+end)*.5,floor+.067,.038,end-x,.137,.063)
      for(const y of [.161,.559])trim.wood.box(ivory,f,(x+end)*.5,floor+y,.046,end-x,.038,.049)
    }
    if(i===1){
      dado(0,l-left-.122)
      dado(r-left+.122,span)
    }else dado(0,span)
  }
}
