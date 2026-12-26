import type {Group} from 'three'
import {Work} from '../mason'
import {dress} from '../models'
import {groundContact} from '../traffic'
import {sphere} from '../trinity/carving'
import type {YardWork} from '../wing'
import {firehouse} from './depot'
import {buildDrill} from './drill'
import {brass,green,ivory,soot,wood} from './joinery'
import {morningCall} from './life'
import {buildSalon} from './salon'
import {axis,benches,pt,pumpBay,signs} from './site'

function springboards({body,trim}:YardWork){
  for(const [x,v] of benches){
    body.wood.box(0x94613c,axis,x,.553,v,6.747,.122,.397)
    for(const s of signs){
      const u=x+s*3.015
      body.wood.box(wood,axis,u,.241,v,.217,.527,.273)
      body.wood.box(green,axis,u,.063,v,.291,.154,.543)
      trim.iron.box(soot,axis,u,.562,v,.132,.148,.421)
      for(const d of signs)sphere(trim.iron,brass,axis,u,.642,v+.115*d,.031)
    }
    groundContact(pt(x,v),Math.atan2(axis.dz,axis.dx),6.748,.461,.501)
  }
}

function slippen({body,trim}:YardWork){
  for(const s of signs){
    const x=s>0?193.155:186.007,v=.325
    body.get('render').box(0xc9ad80,axis,x+s*1.175,1.036,v,2.858,2.2,.413)
    body.stone.box(ivory,axis,x+s*1.175,2.126,v,2.896,.146,.543)
    body.get('render').box(0xdac6a0,axis,x,1.609,v,.844,3.216,.774)
    for(const y of [.291,2.936,3.211])
      body.stone.box(ivory,axis,x,y,v,.976,y>2?.126:.588,.894)
    body.stone.post(0xbdaa8a,pt(x,v),3.216,3.517,.324,.19,12)
    sphere(body.stone,ivory,axis,x,3.746,v,.308,10)
    dress(axis)('lantern',x,2.278,-.229,Math.PI,.961)
    for(const y of [.213,1.987])body.iron.box(soot,axis,x,y,2.238,.078,.073,3.025)
    for(let i=0;i<15;i++){
      const n=.839+i*.201,p=pt(x,n),height=2.132+.359*(i/14)**3
      trim.iron.post(soot,p,.164,height,.025,.025,5)
      trim.iron.post(brass,p,height-.056,height+.106,.064,.006,5)
    }
  }
}

export function buildBroend(parent:Group){
  buildDrill(parent)
  buildSalon(parent)
  const w={body:new Work(),trim:new Work()}
  springboards(w)
  slippen(w)
  firehouse(w)
  groundContact(pt(pumpBay,.821),Math.atan2(axis.dz,axis.dx),2.114,4.16,.671)
  morningCall()
  w.body.finish(parent,'Sprøjtehuset og Slippen',pt(273,3),428)
  w.trim.finish(parent,'Brandsprøjten',pt(273,3),178)
}
