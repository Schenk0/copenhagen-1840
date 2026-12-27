import {sides} from '../mason'
import {course,raised,rod} from '../moulding'
import {brass} from '../nyhavn/lodging/joinery'
import type {YardWork} from '../wing'
import {axis,floor,pos} from './plan'
import {chest,cupboard,pear,walnut,wood} from './room'
import {slate} from './street'

// A painted linen press with a shallow plate rack above the doors.
export function linenPress({body,trim}:YardWork){
  const x=2.439,y=floor+.918
  body.wood.box(slate,cupboard,x,floor+.447,.314,1.838,.881,.451)
  for(const s of sides){
    const u=x+s*.447
    for(const v of [.111,.519])body.wood.post(walnut,cupboard.point(u,v),floor,floor+.16,.047,.07)
    raised(trim.wood,0x899681,cupboard,u,floor+.491,.531,.864,.656,.049,.016)
    raised(trim.wood,slate,cupboard,u,floor+.491,.58,.719,.542,.023,.018)
    trim.iron.box(brass,cupboard,x+s*.101,floor+.574,.602,.025,.115,.016)
  }
  body.wood.box(wood,cupboard,x,y-.025,.334,1.917,.057,.565)
  body.wood.box(0xc3b798,cupboard,x,y+.409,.053,1.788,.851,.079)
  for(const s of sides)body.wood.box(slate,cupboard,x+s*.874,y+.403,.171,.037,.804,.301)
  for(let i=0;i<2;i++){
    const h=y+.393*(i+1)
    body.wood.box(slate,cupboard,x,h,.177,1.829,.043,.346)
    rod(trim.wood,walnut,cupboard.pos(x-.875,h-.27,.312),cupboard.pos(x+.875,h-.27,.312),.012)
  }
  course(trim.wood,slate,cupboard,x-.966,x+.966,y+.841,[
    [-.084,.229],[-.046,.381],[-.017,.402],[.003,.402],[.003,.018]
  ])
  // Two linen drawers under the return window.
  body.wood.box(wood,chest,1.082,floor+.399,.307,1.371,.682,.429)
  body.wood.box(walnut,chest,1.082,floor+.753,.296,1.433,.061,.512)
  for(let i=0;i<3;i++){
    const h=floor+.195+i*.212
    raised(trim.wood,pear,chest,1.082,h,.517,1.308,.194,.034,.019)
    for(const s of sides)rod(trim.iron,brass,chest.pos(1.082+s*.35,h,.548),chest.pos(1.082+s*.35,h,.579),.019,8)
  }
  for(const s of sides)for(const n of [.153,.461])body.wood.post(wood,chest.point(1.082+s*.583,n),floor,floor+.106,.04,.058,9)
  // Narrow plank table against the front window.
  body.wood.box(pear,axis,4.987,floor+.801,-.827,1.517,.058,.734)
  for(const s of sides){
    const x=4.987+s*.682
    for(const d of [.553,1.087]){
      rod(body.wood,walnut,pos(x+.043*s,floor,d),pos(x,floor+.773,d),.034,7)
    }
    body.wood.box(wood,axis,x,floor+.208,-.817,.06,.044,.554)
  }
  body.wood.box(walnut,axis,4.987,floor+.212,-.817,1.435,.044,.051)
}
