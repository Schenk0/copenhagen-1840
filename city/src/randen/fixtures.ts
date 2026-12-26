import type {Group} from 'three'
import {box} from '../gammelholm/layout'
import {iron,oak,tar} from '../gammelholm/timber'
import {frame,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {Work,sides} from '../mason'
import {rod} from '../moulding'
import {at} from '../orlog/site'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {ground} from './site'

const {sin,cos,PI}=Math
export const blue=0x465964,linen=0xe6d6ab,red=0x973830,brass=0xb99453

// A level workbench or carriage, with its datum taken under the centre.
export function footing(f:Frame,x=0,n=0,a=0){
  const g=at(f,x,n,a),base=ground(g.point(0,0))
  return {...g,base,pos:(u:number,h:number,v:number)=>g.pos(u,base+h,v)}
}

export function marker(w:YardWork,f:Frame,x:number,n:number,h=5.823,big=false){
  const q=f.point(x,n),y=ground(q),height=y+h
  const p=frame(q,.916,-.401).pos
  w.body.wood.post(0xb9a57a,q,y-.169,height,.106,.049)
  sphere(w.trim.iron,brass,f,x,height+.021,n,.082)
  prop(box(f,x,n,.185,.185))
  const flag=new MarketCloth(),size=big?2.846:1.886
  for(const [u,v]of [[0,.312],[.312,.413],[.413,1]]){
    for(const [a,b]of [[0,.433],[.433,.567],[.567,1]]){
      const c=u===.312||a===.433?linen:red
      flag.patch(Math.ceil((v-u)*18),5,size,{field:c,trim:c,braid:0},(i,j)=>{
        const t=u+(v-u)*i,s=a+(b-a)*j
        return {p:p(.049+t*size,height-.14-size*(s*.687+.13*t),size*.077*t*sin(11*t+s*1.632)),
          grain:[size*t,size*s],hem:.332,slack:2.182*t}
      })
    }
  }
  flag.mesh(w.body.group)
}

export function guard(parent:Group,f:Frame,x:number,n:number,turn=0){
  const g=at(f,x,n,turn),p=g.point(0,0),work=new Work()
  sentryBox(work,p,Math.atan2(g.dz,-g.dx))
  work.group.position.y=ground(p)
  work.group.updateMatrix()
  work.finish(parent,'Skilderhus',p,176)
  onDuty(g.point(.387,1.116),g.point(-.174,7.19),12,'sentry')
}

// Light canvas tensioned across four corner stakes.
export function fly(w:YardWork,f:Frame,x:number,n:number,width:number,depth:number,dye:number){
  const g=at(f,x,n),y=ground(g.point(0,0))
  const p=(u:number,h:number,v:number)=>g.pos(u,y+h,v)
  const half=width/2,b=depth/2
  for(const s of sides){
    for(const t of sides){
      const u=s*half,v=b*t
      const top=2.69+.317*t
      w.body.wood.post(oak,g.point(u,v),ground(g.point(u,v))-.196,y+top+.227,.073,.055)
      prop(box(g,u,v,.141,.141))
      beam(w.trim.wood,tar,p(u,top-.517,v),p(u-.41*s,top,v),.066,.062)
    }
    beam(w.body.wood,oak,p(-half,2.69+.317*s,b*s),p(half,2.69+.317*s,b*s),.079,.088)
  }
  const cover=new MarketCloth()
  cover.patch(28,16,width,{field:dye,trim:0x76513a,braid:0},(s,t)=>{
    const ripples=sin(s*PI)*sin(t*PI)
    return {p:p((s-.5)*width,2.373+.634*t-.282*ripples+.031*sin(33*s)*t,(t-.5)*depth),
      slack:.517*ripples,grain:[s*width,t*depth],hem:t*depth}
  })
  cover.mesh(w.body.group)
}

// A sighting telescope pivots over the brass circle of the instrument.
export function sight({body,trim}:YardWork,f:Frame){
  const y=ground(f.point(0,0))
  const p=(x:number,h:number,n:number)=>f.pos(x,h+y,n)
  for(let i=0;i<3;i++){
    const a=PI*2*i/3,x=sin(a)*.681,n=cos(a)*.681
    const base=f.pos(x,ground(f.point(x,n))-.046,n)
    beam(body.wood,oak,base,p(x*.117,1.182,n*.117),.078,.092)
    rod(trim.iron,iron,p(x*.169,1.066,n*.169),p(x*.169,1.173,n*.169),.056)
  }
  for(const [h,r,c]of [[1.184,.203,brass],[1.211,.181,iron],[1.241,.143,brass],[1.286,.062,brass]])
    trim.iron.post(c,f.point(0,0),y+h-.034,y+h+.032,r,r,16)
  for(const s of sides)body.iron.box(brass,f,s*.083,y+1.383,0,.026,.228,.076)
  for(const [a,b,r,c]of [[-.516,-.351,.026,iron],[-.36,-.081,.043,brass],[-.093,.439,.061,0x71412c],
    [.226,.262,.074,brass],[.423,.494,.071,brass],[.48,.526,.072,0x263336]])
    rod(trim.iron,c,p(0,1.491+.091*a,a),p(0,1.491+.091*b,b),r,12)
  prop(box(f,0,0,.831,.846))
}
