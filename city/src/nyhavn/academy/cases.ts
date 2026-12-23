import {along,random,type Frame} from '../../geometry'
import {onDuty} from '../../holmen/yard/exterior'
import {sides} from '../../mason'
import {dress} from '../../models'
import {rod} from '../../moulding'
import {rectangle} from '../../placement'
import {beam} from '../../timbers'
import {groundContact} from '../../traffic'
import type {YardWork} from '../../wing'
import {prop} from '../../world'
import {at} from '../garden/plan'
import {Lettering} from '../lettering'
import {front} from './plan'

// An open packing case after the one in Richardt’s view of the garden.
// Layers of straw remain where the plaster was lifted out.
function box({body,trim}:YardWork,f:Frame,letters:Lettering){
  const pine=0xc49256,strap=0xa77840
  const p=f.pos
  body.wood.box(0x92613b,f,0,.043,0,1.176,.073,.887)
  for(const s of sides){
    for(let i=0;i<5;i++){
      const y=.171+i*.196
      const wood=[0xc09261,0xcf9c5e,pine,0xcfa26e,0xc7995b][i]
      beam(body.wood,wood,p(-.582,y,.444*s),p(.582,y,.444*s),.052,.195,.004)
      beam(body.wood,wood,p(.559*s,y,-.418),p(.559*s,y,.418),.048,.195,.003)
    }
    for(const n of [-.361,.361]){
      body.wood.box(strap,f,.481*s,.573,n,.108,1.083,.112)
      for(let j=0;j<5;j++){
        const y=.165+j*.196
        rod(trim.iron,0x443626,p(.567*s,y,n),p(.589*s,y,n),.01,5)
      }
    }
  }
  letters.letters('T  A',f,0,.738,.474,.526,.195,0x554634)
  letters.letters('Kjøbenhavn',f,0,.344,.474,.739,.156,0x564633)
  body.wood.box(0xb29051,f,0,.208,0,1.078,.323,.86)
  const rnd=random(1840)
  for(let i=0;i<287;i++){
    const inside=i<155
    const a=6.28*rnd()
    const u=inside?(rnd()-.5)*.903:(rnd()-.5)*1.316
    const n=inside?(rnd()-.5)*.718:-.742+rnd()*.31
    const y=inside?.366+.131*rnd():.016+.048*rnd()
    const h=.116*rnd()+.073
    beam(trim.wood,[0xbd8f3f,0xdeb867,0xd4a15b][i%3],p(u,y,n),
      p(u+h*Math.cos(a),y+(inside?.067:.017)*rnd(),n+h*Math.sin(a)),.007,.011,0)
  }
  const cover=(x:number,y:number)=>p(x-.138,y,-.704+y*.326+x*.052)
  beam(body.stone,0xd7cfb6,cover(0,.044),cover(0,.632),.44,.076)
  for(let i=0;i<3;i++)beam(trim.stone,0xb7af97,cover(-.149,.141+i*.201),cover(.15,.141+i*.201),.023,.078)
  prop(rectangle(f,0,-.093,1.172,1.084))
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),1.346,1.002)
}

function sconces({body,trim}:YardWork){
  const f=front.f
  for(const x of [front.w*.5-5.241,front.w*.5+5.241]){
    const p=(n:number,y:number)=>f.pos(x,y,n)
    const iron=0x332c28
    body.iron.box(iron,f,x,3.672,.065,.161,.744,.142)
    rod(body.iron,iron,p(.045,3.96),p(1.151,3.96),.029)
    rod(body.iron,iron,p(.959,3.96),p(.959,3.748),.026)
    const arc=(a:number)=>p(.491+Math.cos(a)*.37,3.604+Math.sin(a)*.342)
    for(let i=0;i<14;i++)rod(trim.iron,iron,arc(i*.267),arc((i+1)*.267),.021,5)
    dress(f)('lantern',x,3.082,.959,.131,1.344)
  }
}

export function dispatch(work:YardWork){
  const signs=new Lettering(work)
  const f=along(at(22.727,65.644),at(22.962,66.972))
  box(work,f,signs)
  signs.finish()
  const cart=along(at(22.466,67.652),at(22.341,69.002))
  dress(cart)('barrow',0,.002,0,0,.713,0,0,0x89b3a9)
  prop(rectangle(cart,.524,0,2.673,1.152))
  groundContact(cart.point(0,0),Math.atan2(cart.dz,cart.dx),1.491,1.198,.643)
  onDuty(at(21.845,65.562),f.point(-.089,-.122),3,'browse')
  onDuty(at(25.611,66.429),at(22.721,65.972),19,'watch')
  onDuty(at(26.453,66.864),at(25.611,66.429),10,'talk')
  onDuty(at(-12.613,73.132),at(-11.953,73.549),4,'talk')
  onDuty(at(-11.953,73.549),at(-12.613,73.132),10,'talk')
  sconces(work)
}
