import {resident} from '../crowd'
import {frame,type Frame,type P} from '../geometry'
import type {Chapel} from '../latin/craft'
import {sides} from '../mason'
import {course,rod} from '../moulding'
import {outline,sphere} from '../trinity/carving'
import {hall,pt,side,top} from './site'

function bench(w:Chapel,f:Frame,length:number,back:boolean){
  const {body,trim,fine}=w
  const p=f.pos
  const width=length*.5,c=back?0x684431:0xbab6a9
  body.wood.box(c,f,0,top+.474,.311,length,.062,.441)
  course(trim.wood,c,f,-width,width,top+.468,[
    [-.061,.406],[-.059,.519],[-.048,.546],[-.031,.561],[.022,.564],[.042,.542],[.043,.362],
  ])
  const k=back?3:4
  for(let i=0;i<k;i++){
    const x=(length-.357)*(i/(k-1)-.5)
    body.wood.box(c,f,x,top+.217,.201,.068,.454,.073)
    body.wood.box(c,f,x,top+.049,.325,.094,.091,.337)
    const spine:P[]=[[.216,.099],[.332,.115],[.41,.148],[.436,.202],[.391,.304],[.413,.371],[.491,.414]]
    for(let j=1;j<spine.length;j++){
      const a=spine[j-1],z=spine[j]
      rod(trim.wood,c,p(x,top+a[1],a[0]),p(x,top+z[1],z[0]),.038,6)
    }
    const off=f.point(x,.326),d=f.point(x,.409)
    const g=frame(f.point(x,.37),f.dz,-f.dx)
    if(!back)outline(fine.wood,c,g,0,top+.181,0,.057,.061,.023,12)
    trim.wood.post(c,off,top+.013,top+.059,.071,.061,7)
    trim.wood.post(c,d,top+.012,top+.036,.055,.049,7)
    if(!back)continue
    body.wood.box(c,f,x,top+.698,.137,.073,.831,.067)
    sphere(trim.wood,0x77523c,f,x,top+1.141,.138,.059,8,.074)
  }
  if(!back)return
  body.wood.box(c,f,0,top+1.031,.131,length-.217,.148,.073)
  trim.wood.box(0x513321,f,0,top+.941,.154,length-.2,.045,.086)
  for(let i=-5;i<=5;i++)body.wood.box(c,f,(length-.27)*i/12,top+.729,.123,.039,.47,.047)
}

export function fittings(w:Chapel){
  for(const s of sides){
    for(const n of hall.bay)bench(w,side(s*hall.half,n,0,s),2.735,false)
    bench(w,side(s*2.174,hall.end,1,0),2.03,true)
  }
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  const clerk=pt(-2.951,-18.663),visitor=pt(-2.733,-19.937)
  resident(clerk,direction(clerk,visitor)-.086,23,'talk',top)
  resident(visitor,direction(visitor,clerk)+.311,10,'watch',top)
  const young=pt(3.964,-12.233)
  resident(young,direction(young,pt(5.683,-12.512)),24,'wait',top)
}
