import * as T from 'three'
import {box} from '../gammelholm/layout'
import {iron,oak,pine,tar} from '../gammelholm/timber'
import {Batch,random,type Frame} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {sides} from '../mason'
import {dress} from '../models'
import {rod} from '../moulding'
import {tally} from '../nyhavn/merchant'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {beam,ring} from '../timbers'
import {turnings} from '../trinity/carving'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {fly,footing,guard,linen,marker,sight} from './fixtures'
import {entry,ground,mill,sea,smith} from './site'

function horse(parent:T.Group,f:Frame,colour:number){
  const q=f.point(0,0)
  stableHorse(parent,q,ground(q)+.018,-Math.atan2(f.dz,f.dx),colour)
}

// A fire pan and small anvil beside the store. A smith has one end
// of the work in his tongs while the other cools on the iron face.
export function forge(w:YardWork,parent:T.Group){
  const {body,trim}=w,f=footing(smith),r=random(735)
  const p=f.pos
  fly(w,smith,-.074,-.414,6.314,4.117,0x92745a)
  turnings(body.wood,oak,f,0,0,[[0,.326],[.41,.299],[.571,.257],[.576,0]],11)
  for(const y of [.147,.437])turnings(trim.iron,iron,f,0,0,[[y,.331-y*.087],[y+.062,.331-y*.087]],12)
  body.iron.box(iron,f,0,.597,0,.307,.077,.474)
  body.iron.box(0x483f37,f,0,.704,0,.138,.166,.343)
  body.iron.box(0x836858,f,0,.783,0,.204,.077,.517)
  rod(body.iron,iron,p(0,.761,.184),p(0,.761,.429),.048)
  prop(box(f,0,0,.625,.573))
  onDuty(f.point(.651,0),f.point(0,0),1,'forge')
  const hearth=footing(smith,-1.272,-1.375,.224)
  const e=hearth.pos,embers=new Batch()
  for(const s of sides)for(const d of sides)
    beam(body.iron,iron,e(.642*s,.011,.384*d),e(.488*s,.741,.291*d),.066,.062)
  body.iron.box(iron,hearth,0,.736,0,1.457,.162,.917)
  for(let i=0;i<69;i++){
    const a=6.284*r(),k=Math.sqrt(r()),x=.676*k*Math.sin(a),z=.407*k*Math.cos(a)
    const y=.891+.13*(1-k)+.039*r()
    const batch=i%4||k>.73?trim.stone:embers
    const dye=batch===embers?0xfe6124:i%3===0?0x462923:0x282522
    batch.post(dye,hearth.point(x,z),hearth.base+.782,hearth.base+y,.134,.064,5)
  }
  embers.box(0xff9f33,f,.007,.847,-.12,.044,.036,.42)
  embers.mesh(body.group,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),false)
  for(let i=0;i<7;i++)
    rod(trim.iron,iron,e(.13+.094*i,.803,.934),e(-.27+.11*i,1.016,-.182),.016)
  prop(box(hearth,0,0,1.466,.933))
  const place=stand(f)
  place('tub',-1.773,.72,.316)
  place('pail',-1.031,.629)
  place('case',2.129,-1.459,.314)
  dress(f)('axe',2.143,.366,-1.534,.197)
  onDuty(f.point(1.984,-.357),f.point(2.142,-1.246),3,'stoop')
  for(let j=0;j<3;j++){
    const h=footing(smith,-5.185+.179*j,-1.862+.119*j)
    ring(trim.iron,iron,h,0,.667,0,.679,.035,.23,22)
  }
  prop(box(f,-5.021,-1.704,1.514,.593))
  horse(parent,at(smith,6.184,-.418,1.681),3)
  onDuty(f.point(5.38,-1.554),f.point(6.139,-1.443),4,'tend')
  onDuty(f.point(4.637,-.361),f.point(5.617,-1.418),2,'talk')
}

export function lookout(w:YardWork,parent:T.Group){
  const f=sea
  marker(w,f,2.733,-3.39,7.969,true)
  sight(w,at(f,0,0,.892))
  guard(parent,f,3.713,-.571,.142)
  onDuty(f.point(.631,-.316),f.point(-3.17,2.19),2,'watch')
  onDuty(f.point(-1.132,-1.256),f.point(-6.172,4.161),13,'draw')
  const q=at(f,-5.144,-5.739,.15)
  for(const s of sides){
    const x=1.469*s,v=q.point(x,0),y=ground(v)
    w.body.wood.post(oak,v,y-.123,y+1.068,.084)
  }
  const b=footing(q)
  w.body.wood.box(0x586153,b,0,.486,0,3.489,.143,.489)
  w.body.wood.box(0x586153,b,0,.828,-.133,3.547,.236,.093)
  prop(box(b,0,0,3.541,.559))
  onDuty(f.point(-3.974,-3.828),f.point(-3.41,-2.974),8,'talk')
  onDuty(f.point(-3.334,-2.987),f.point(-3.892,-3.819),5,'watch')
}

function meal(f:Frame,x:number,n:number){
  const g=footing(f,x,n),put=dress(g)
  for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)
    put('sack',.661*(j+i/2-1),.491*i,0,(j-i)*.269,1.067)
  prop(box(g,0,0,2.014,.667))
}

export function grinding(w:YardWork,parent:T.Group){
  const f=mill,g=footing(f,-1.463,.133,.123)
  const put=dress(g)
  put('wain',0,0,0)
  put('shafts',.976,0,0)
  for(const s of sides)for(const j of [0,1]){
    put(j?'forewheel':'hindwheel',j?.976:-.973,j?.519:.636,s*.769,s<0?0:Math.PI)
  }
  prop(box(g,0,0,2.914,1.769))
  horse(parent,at(g,3.161,0),2)
  for(let j=-1;j<=1;j++){
    put('sack',j*.723,.91,-.246,.112*j,1.156)
    put('sack',j*.68,.91,.27,.112*j,1.116)
    put('sack',j*.68,1.363,0,.162*j,1.078)
  }
  onDuty(g.point(.627,1.312),g.point(-.223,.131),1,'tend')
  onDuty(g.point(-.921,1.373),g.point(.527,1.431),7,'talk')
  onDuty(g.point(3.616,-1.173),g.point(3.487,.156),4,'tend')
  for(let i=0;i<3;i++)meal(f,-6.283,-2.431+i*.926)
  const pole=at(f,-7.76,-1.261)
  const p=footing(pole),b=p.pos
  w.body.wood.box(tar,p,0,2.182,0,.184,4.471,.188)
  beam(w.body.wood,oak,b(-.778,3.81,0),b(2.213,4.216,0),.146,.193)
  beam(w.body.wood,pine,b(0,2.771,0),b(1.71,4.156,0),.106,.108)
  rod(w.trim.wood,tar,b(1.962,4.237,0),b(1.962,2.894,0),.028)
  dress(p)('sack',1.962,2.29,0,.329,1.131)
  prop(box(p,0,0,.204,.227))
  onDuty(f.point(-5.641,.32),f.point(-6.157,-1.31),3,'tend')
}

export function magazine(w:YardWork,parent:T.Group){
  const f=entry
  guard(parent,f,-6.573,-2.124,.157)
  tally(footing(f,.121,-1.214))
  fly(w,f,0,-1.733,5.646,3.198,linen)
  const place=stand(footing(f))
  for(let j=0;j<4;j++)for(let k=0;k<2;k++){
    const x=4.318+j*.823,n=-1.263-k*.733
    place('case',x,n,.086)
    if((j+k)%2)dress(footing(f))('case',x,.368,n,.093)
  }
  onDuty(f.point(4.754,-.371),f.point(5.112,-1.723),1,'stoop')
  onDuty(f.point(7.668,-1.711),f.point(4.647,-1.184),13,'watch')
  onDuty(f.point(-4.561,-.616),f.point(-6.026,-1.152),12,'sentry')
}
