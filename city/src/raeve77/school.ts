import type {Frame} from '../geometry'
import {gutter} from '../gutter'
import type {Bay} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {rectangle} from '../placement'
import {lantern} from '../svane/lamps'
import {groundContact,runoff} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'

const ash=0xaa9e8a,ink=0x4f4b43,chalk=0xeee1c5
function stoop(w:YardWork,f:Frame,x:number,main:boolean,side:number){
  const {body,trim}=w
  const p=f.pos
  for(const s of sides){
    const u=x+s*.823
    raised(body.stone,chalk,f,u,1.389,.003,.191,2.305,.107,.015)
    raised(trim.stone,0xb7aa94,f,u,.347,.012,.233,.372,.138,.016)
    raised(trim.stone,0xc0ad8e,f,u,2.422,.038,.273,.111,.134,.015)
    const top=(n:number)=>p(x+s*.939,.978-.266*n,n)
    for(const n of [.117,.856]){
      rod(trim.iron,ink,p(x+s*.939,.062,n),top(n),.024,7)
      trim.iron.post(ink,f.point(x+s*.939,n),.098,.213,.043,.036,7)
    }
    rod(trim.iron,ink,top(.008),top(.889),.026,7)
    rod(trim.iron,ink,top(.889),p(x+s*.939,.675,.909),.026,7)
    prop(rectangle(f,x+s*.939,.477,.094,.938))
  }
  course(body.stone,chalk,f,x-1.024,x+1.024,2.476,[[0,-.013],[0,.135],[.079,.145],[.11,.217],[.148,.244],[.167,-.018]])
  body.stone.box(ash,f,x,.109,.527,1.871,.226,.336)
  body.stone.box(0x9e8c79,f,x,.04,.822,2.007,.142,.317)
  course(trim.stone,0xd1c4ab,f,x-.921,x+.921,.224,[[-.036,.685],[-.016,.711],[0,.687]])
  for(let i=0;i<5;i++){
    const u=x+(i-2)*.377
    trim.wood.box(i%2?0x84684b:0x947858,f,u,.077,1.418,.367,.066,.906)
    for(const s of sides)trim.iron.post(ink,f.point(u+.108,1.42+s*.272),.109,.115,.019,.016,5)
  }
  if(main)lantern(w,f,x+side*2.186,2.817,.772,.894)
}

function bench({trim}:YardWork,f:Frame,x:number){
  const pine=0x77604b
  trim.wood.box(pine,f,x,.349,.526,2.295,.142,.071)
  for(const n of [.426,.631])trim.wood.box(0x8b6a4b,f,x,.443,n,2.391,.065,.201)
  for(const s of sides){
    const u=x+s*.93
    trim.wood.box(0x5c4836,f,u,.183,.533,.12,.46,.359)
    trim.wood.box(pine,f,u,.386,.526,.16,.053,.426)
  }
  prop(rectangle(f,x,.527,2.391,.427))
  groundContact(f.point(x,.527),Math.atan2(f.dz,f.dx),2.182,.638,.737)
}

export function approach(w:YardWork,f:Frame,width:number,lights:Bay[],wing:number){
  const {trim}=w
  gutter(trim.wood,trim.stone,trim.get('water'),trim.get('chips'),f,width,-1,349+wing)
  for(const x of [.317,width-.317]){
    runoff([f.point(x,.154),f.point(x,.473),f.point(x+.059,.842),f.point(x+.146,1.381)])
  }
  for(const {x,type} of lights){
    if(type==='door')stoop(w,f,x,Math.abs(x-width*.5)<.1,wing?-1:1)
  }
  for(const s of sides)bench(w,f,.5*width+s*(wing?16.049:10.73))
}
