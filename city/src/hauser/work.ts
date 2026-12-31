import {barrow} from '../carts'
import {turn} from '../faelled/site'
import {random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {Fieldstone} from '../kongens/fieldstone'
import type {Market} from '../kultorv/fuel'
import {legend,sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {billets} from '../nyhavn/landing'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {back,bedding,fuel,lassen} from './site'

const iron=0x594e42,oak=0x795b3f

// The ads include both complete hunting carriages and a used frame.
// Two transverse seats stand on a painted undercarriage without shafts.
function huntingCart({body,trim}:YardWork){
  const f=turn(lassen,6.83,3.18,.173)
  const paint=0x49574b,rim=0xa28554
  const p=f.pos,put=dress(f)
  put('wain',0,0,0,0,1,0,0,0xbb8255)
  for(const s of sides){
    const face=s<0?0:Math.PI
    put('hindwheel',-.973,.636,s*.769,face,1,0,0,0xd78f55)
    put('forewheel',.976,.519,s*.769,face,1,0,0,0xd78f55)
    body.wood.box(paint,f,.006,.914,.649*s,2.734,.298,.081)
    trim.iron.box(rim,f,.006,1.049,.649*s,2.75,.026,.097)
    for(const x of [-.81,.528]){
      for(const u of [x-.193,x+.149])beam(body.iron,iron,p(u,.936,s*.579),p(u,1.334,s*.629),.046,.049)
      beam(body.wood,paint,p(x-.252,1.25,s*.576),p(x-.381,1.799,s*.613),.067,.064)
      rod(trim.iron,rim,p(x-.271,1.531,s*.63),p(x+.217,1.531,s*.63),.022)
      rod(trim.iron,rim,p(x+.217,1.531,s*.63),p(x+.217,1.278,s*.63),.022)
    }
  }
  for(const x of [-.81,.528]){
    body.wood.box(paint,f,x,1.246,0,.512,.127,1.323)
    trim.wood.box(0x543529,f,x,1.344,0,.471,.083,1.238)
    body.wood.box(paint,f,x-.328,1.652,0,.079,.231,1.283)
    trim.wood.box(rim,f,x-.342,1.748,0,.091,.022,1.309)
  }
  groundContact(f.point(0,0),Math.atan2(f.dz,f.dx),3.24,2.13,.824)
  prop(rectangle(f,0,0,3.161,1.934))
  onDuty(f.point(.389,1.563),f.point(.439,.7),4,'browse')
}

// The working face meets the existing smith animation at 82 cm.
export function workshop(w:YardWork){
  const {body,trim}=w
  legend(trim,lassen,7.23,3.966,.127,4.717,.458,['LASSEN   ·   SMEDEMESTER'])
  const put=dress(lassen)
  put('forewheel',1.291,.567,.644,-.119,1,.202,0,0xcc8742)
  put('hindwheel',2.583,.669,.585,.107,1,.217,0,0xd29660)
  prop(rectangle(lassen,1.948,.612,2.457,.571))
  huntingCart(w)
  const f=turn(lassen,11.44,2.97,1.17)
  const a=f.point(0,0)
  body.wood.post(oak,a,.007,.596,.307,.243,11)
  for(const h of [.112,.417])trim.iron.post(iron,a,h,h+.047,.31-h*.095,.305-h*.095,11)
  body.iron.box(iron,f,0,.612,0,.322,.082,.468)
  body.iron.box(iron,f,0,.721,0,.138,.152,.338)
  body.iron.box(0x826d59,f,0,.789,0,.238,.076,.519)
  rod(trim.iron,iron,f.pos(0,.788,.199),f.pos(0,.788,.417),.044)
  prop(rectangle(f,0,.046,.612,.704))
  onDuty(f.point(.654,0),a,1,'forge')
  ring(trim.iron,iron,lassen,13.21,.061,2.786,.581,.031,Math.PI*.5,22)
  stand(lassen)('tub',12.912,1.532,-.244)
}

export function firewood(yard:Market){
  legend(yard.trim,fuel,12.28,3.971,.149,3.126,.441,['BØGEBRÆNDE'])
  billets(yard,fuel,7.77,1.488,6,14,yard.cloth)
  billets(yard,fuel,17.392,1.462,8,15)
  billets(yard,back,5.11,1.705,7,17)
  billets(yard,back,15.99,1.446,5,14)
  const cart=turn(fuel,16.223,4.121,Math.PI-.188)
  barrow(cart.point(0,0),Math.atan2(cart.dz,cart.dx),'empty')
  for(let i=0;i<11;i++){
    const u=.147*(i-5)
    beam(yard.body.wood,i%2?0x926a45:oak,cart.pos(u,.783,-.45),cart.pos(u+.02,.797,.43),.116,.143)
  }
  onDuty(fuel.point(16.351,2.685),fuel.point(16.3,4),2,'stoop')
  onDuty(fuel.point(9.871,1.966),fuel.point(9.038,2.933),5,'talk')
  onDuty(fuel.point(9.038,2.933),fuel.point(9.871,1.966),7,'watch')
}

export function pavers({body,trim}:YardWork){
  const stones=new Fieldstone(),r=random(151840),f=bedding
  // A low stack of sorted stone and a short run being rammed into sand.
  for(let level=0;level<4;level++){
    const width=10-2*level,depth=7-level
    for(let i=0;i<width;i++)for(let j=0;j<depth;j++){
      if(level<3&&i>0&&i<width-1&&j>0&&j<depth-1)continue
      stones.add(f,-2.61+.247*(i-width*.5)+.058*r(),.09+.181*level+.025*r(),
        .2+.24*(j-depth*.5)+.056*r(),.138+.024*r())
    }
  }
  prop(rectangle(f,-2.716,.095,2.527,1.692))
  groundContact(f.point(-2.688,.092),Math.atan2(f.dz,f.dx),3.212,1.964,.79)
  for(let i=0;i<19;i++)for(let j=0;j<5;j++)
    stones.add(f,i*.197+.024*r(),-.036+.008*r(),-.08+j*.193+.021*r(),.107,false)
  for(const x of [-.32,3.892])body.wood.box(oak,f,x,.186,-.394,.072,.428,.072)
  rod(trim.wood,0xbc9963,f.pos(-.32,.236,-.394),f.pos(3.892,.236,-.394),.01)
  prop(rectangle(f,1.794,-.394,4.297,.113))
  onDuty(f.point(1.944,1.164),f.point(1.955,.429),3,'ram')
  onDuty(f.point(-.87,.401),f.point(-1.631,.498),1,'stoop')
  stones.finish(trim.group)
}
