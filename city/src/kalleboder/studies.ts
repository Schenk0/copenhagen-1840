import {type Frame,random} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {standing} from '../latin/drapery'
import {head} from '../latin/portrait'
import {cream,Figure,linen,shade,Studio,white} from '../latin/studio'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {iron} from './masonry'
import {south} from './site'

const limestone=0xd6c6ab,tar=0x664630,oak=0x92663d

// A workshop study prompted by Freund's unfinished commission. The
// standing pose and raven are an invention, not an attribution.
function study(w:YardWork,f:Frame){
  const studio=new Studio()
  const g=new Figure(studio,f,.543,1.719,0,0,-.087)
  standing(g,{
    lean:.027,lead:1,wrap:1,sash:.476,beard:1.074,hair:'long',turn:.224,inclination:.139,
    right:[[-.297,1.163,.041],[-.34,1.351,.176]],left:[[.294,1.172,.075],[.403,1.286,.257]]
  })
  g.bar(linen,[-.246,.02,.128],[-.393,2.095,.252],.023,.018)
  g.bar(shade,[-.39,2.031,.247],[-.397,2.129,.257],.026,.041)
  g.bar(cream,[-.397,2.129,.257],[-.409,2.277,.265],.041,.001,4)
  g.oval(cream,[.431,1.408,.314],.112,.079,.065,11)
  g.oval(white,[.356,1.47,.328],.046,.049,.043)
  g.bar(linen,[.348,1.463,.333],[.263,1.437,.339],.028,.002)
  for(const s of sides){
    g.bar(linen,[.429+s*.012,1.313,.304],[.445+s*.022,1.393,.297],.011)
    g.curve(cream,[[.358,1.423,.317+s*.029,.034],[.45,1.415,.314+s*.043,.049],
      [.554,1.394,.299+s*.029,.037],[.681,1.357,.294+s*.026,.006]])
    for(let i=0;i<5;i++){
      const y=1.392+i*.012
      g.bar(white,[.447,y,.317+s*.091],[.616+i*.006,y-.024,.296+s*(.052-.003*i)],.009,.004)
    }
  }
  g.oval(cream,[0,.037,.036],.357,.053,.293,16)
  studio.finish(w.trim,'Materialgaarden · en prøve i gips',0xf3e7d2)
  w.body.stone.box(limestone,f,0,.446,0,1.334,.216,1.129)
  for(const s of sides){
    w.body.wood.box(tar,f,s*.423,.112,0,.277,.239,1.721)
    w.body.wood.box(oak,f,0,.281,s*.36,1.947,.142,.239)
  }
  prop(rectangle(f,0,0,1.863,1.49))
}

function portrait(w:YardWork,f:Frame,clay:boolean){
  const studio=new Studio()
  const h=clay?1.126:.993
  const g=new Figure(studio,f,h,clay?1.68:1.413)
  g.rings(white,[[0,.003,0,.121,.113],[0,.044,0,.113,.1],[0,.12,0,.201,.137],
    [0,.205,0,.228,.13],[0,.264,0,.203,.106],[0,.312,0,.119,.084],[0,.35,0,.071,.061],
    [0,.413,-.01,.066,.061]],19)
  for(let i=0;i<5;i++){
    const y=i*.021
    g.curve(cream,[[-.183,.247+y*.51,.029,.031],[-.145,.211+y,.097,.022],
      [.013,.092+y,.135,.026],[.144,.137+y,.093,.027],[.218,.219+y*.455,.03,.021]])
  }
  head(g,[0,.475,.008],{turn:clay?-.43:.349,inclination:clay?.137:-.089,
    beard:clay?.285:0,hair:clay?'curls':'part'})
  studio.finish(w.trim,clay?'Portræthoved · ler':'Portræthoved · gips',clay?0xc08c62:0xd9cbb5)
  turnings(w.body.stone,limestone,f,0,0,[[h-.168,.237],[h-.116,.241],[h-.059,.187],[h,.226]],14)
  w.body.wood.box(tar,f,0,h-.201,0,.691,.147,.664)
  for(const s of sides)for(const d of sides)
    beam(w.body.wood,oak,f.pos(s*.322,.022,d*.334),f.pos(s*.201,h-.243,d*.239),.112,.111)
  prop(rectangle(f,0,0,.806,.754))
}

function lifting(w:YardWork,f:Frame){
  const {body,trim}=w
  const p=f.pos
  for(const s of sides){
    const x=s*2.319
    body.wood.box(tar,f,x,.122,0,.334,.266,3.319)
    prop(rectangle(f,x,0,.296,3.18))
    for(const z of sides)
      beam(body.wood,oak,p(x,.17,1.313*z),p(x,4.412,0),.224,.208)
    beam(body.wood,tar,p(x,3.337,0),p(x*.581,4.364,0),.171,.184)
    body.iron.box(iron,f,x,4.137,0,.268,.209,.447)
    body.wood.box(oak,f,s*.733,.122,0,.227,.259,1.658)
  }
  body.wood.box(tar,f,0,4.479,0,5.369,.333,.261)
  body.stone.box(0xd0bea1,f,0,.84,0,2.178,1.181,1.118)
  const rope=0xb88a55
  for(const s of sides){
    const x=s*.581
    for(const v of sides){
      const a=p(x,.212,v*.592),b=p(x,1.493,v*.592),c=p(0,2.091,0)
      rod(trim.wood,rope,a,b,.032)
      rod(trim.wood,rope,b,c,.032)
    }
    rod(trim.wood,rope,p(x,.212,-.592),p(x,.212,.592),.032)
  }
  for(const y of [2.468,3.942]){
    body.wood.box(tar,f,0,y,0,.286,.413,.139)
    ring(trim.iron,iron,f,0,y,.077,.111,.032)
    for(const s of sides)
      ring(trim.iron,iron,f,0,y+s*.236,0,.072,.016)
  }
  for(const x of [-.117,.117])rod(body.wood,rope,p(x,2.414,0),p(x,4.031,0),.026)
  rod(body.wood,rope,p(0,3.803,0),p(2.301,.637,.583),.027)
  rod(trim.iron,iron,p(0,2.197,0),p(0,2.063,0),.022)
  rod(trim.iron,iron,p(0,4.083,0),p(0,4.43,0),.022)
  prop(rectangle(f,0,0,2.11,1.438))
  const put=dress(f)
  put('hawser',2.018,.001,.589,0,.771)
  put('ladder',2.29,.017,-1.186,.131,.881)
  const rng=random(12964)
  for(let j=0;j<65;j++){
    const k=.029+.087*rng()
    trim.stone.post(j%2?limestone:0xc2b295,f.point(1.364-2.916*rng(),.599+.931*rng()),.014,.02+.891*k,k,k*.68,4)
  }
}

export function studies(w:YardWork){
  study(w,south(111.255,105.831,.148))
  portrait(w,south(113.478,105.39,-.27),true)
  portrait(w,south(108.627,105.382,.37),false)
  const liftingBay=south(119.824,105.498,-.107)
  lifting(w,liftingBay)
  const set=stand(liftingBay)
  set('tub',-3.211,-.201,.362)
  set('pail',-1.947,1.733,.353)
  onDuty(liftingBay.point(-.624,1.013),liftingBay.point(0,.29),1,'tend')
  onDuty(liftingBay.point(1.646,.697),liftingBay.point(-.09,.874),3,'talk')
  const p=south(0,0).point
  onDuty(p(107.643,-102.317),p(111.333,-105.438),5,'draw')
  onDuty(p(112.744,-103.71),p(113.477,-105.398),2,'watch')
}
