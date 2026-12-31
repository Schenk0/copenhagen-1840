import type {Group} from 'three'
import {amager as f} from '../christiansvold/site'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import {onDuty} from '../holmen/yard/exterior'
import {writingDesk} from '../ledger'
import {sides,Work} from '../mason'
import {dimensions,dress} from '../models'
import {rod} from '../moulding'
import {rectangle,stand} from '../placement'
import {sentryBox} from '../sentry'
import {beam} from '../timbers'
import {groundContact} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import {watchHouse} from './lodge'
import {bomhusSite} from './plan'

const p=f.point,red=0x9a3925,iron=0x39322a,oak=0x754533
const yaw=Math.atan2(f.dz,f.dx)

// A painted boom between paired cheeks, raised to admit traffic.
// The blade clears a rider on either side of the through lane.
function barrier({body,trim}:YardWork){
  const n=63.8,edge=5.237,h=1.437
  for(const s of sides){
    const u=s*edge
    const post=(offset:number,y:number)=>f.pos(u,y,n+offset)
    for(const k of sides){
      const high=s>0?1.87:1.602
      beam(body.wood,red,post(.174*k,.021),post(.174*k,high),.207,.221,.018,f)
      for(const y of [.256,1.121,high-.087])trim.iron.box(iron,f,u,y,n+.174*k,.224,.069,.235)
      trim.stone.box(0x938271,f,u,.091,n+.174*k,.347,.236,.342)
    }
    const pin=s>0?h:h-.147
    rod(body.iron,iron,post(-.363,pin),post(.363,pin),.069,12)
    for(const t of sides)rod(trim.iron,iron,post(.293*t,pin),post(.337*t,pin),.104,12)
    prop(rectangle(f,u,n,.376,.741))
    groundContact(p(u,n),yaw,.654,.977)
  }
  // The lever falls into the receiving fork opposite the pivot.
  const a=1.343
  const arm=(d:number,offset=0)=>f.pos(edge-d*Math.cos(a),h+d*Math.sin(a),n+offset)
  const tip=2*edge+.272
  beam(body.wood,red,arm(-1.32),arm(tip),.174,.187)
  beam(body.wood,oak,arm(-1.315),arm(-.571),.377,.346,.019)
  for(const d of [-1.181,-.749]){
    beam(trim.iron,iron,arm(d),arm(d+.088),.406,.374,.009)
  }
  for(const d of [.21,.654,tip*.5,tip-.684,tip-.104]){
    beam(trim.iron,iron,arm(d),arm(d+.064),.187,.201,.008)
  }
  rod(trim.iron,iron,arm(.288,-.314),arm(.288,.314),.034)
}

function inspection({body}:YardWork){
  const box=p(-7.321,80.154),street=p(-1.373,82.384)
  sentryBox(body,box,Math.atan2(street[0]-box[0],street[1]-box[1]))
  onDuty(p(-6.201,79.614),street,12,'sentry')
  onDuty(p(5.083,65.351),p(1.43,72.141),13,'watch')

  // The duty was paid on Amager. Here the guard checks the cargo and
  // paperwork before the grower takes the inner bridge to the city.
  const table=turn(f,-6.192,74.786,-Math.PI/2)
  const put=dress(table)
  put('table',0,0,-.284,0,[1.3,1.207,.944])
  // Keep the clerk behind the working edge, close enough to dip the quill.
  prop(rectangle(table,0,-.184,1.421,.426))
  const clerk=writingDesk(table,(name,x,z=0,a=0,k=1)=>put(name,x,.965,-.284+z,a,k))
  put('volumes',.519,.965,-.264,.113,.698)
  onDuty(clerk,table.point(-.198,.313),13,'write')
  onDuty(p(-5.627,75.199),clerk,3,'talk')
  onDuty(p(-5.622,74.225),clerk,9,'watch')

  const wagon=turn(f,-5.27,85.084,-Math.PI/2+.116)
  marketCart(wagon.point(0,0),Math.atan2(wagon.dz,wagon.dx),2,'greens')
  stand(f)('case',-3.82,85.4,-.17)
  dress(f)('greens',-3.841,dimensions.case[1],85.421,-.22,.963)
  onDuty(p(-3.597,84.676),p(-3.82,85.4),12,'stoop')
  onDuty(p(-3.674,81.691),wagon.point(3.767,0),5,'tend')
  onDuty(p(-5.754,77.628),p(-6.201,79.614),7,'watch')
}

export function buildBomhus(parent:Group){
  const body=new Work(),trim=new Work(),work={body,trim}
  watchHouse(work)
  barrier(work)
  inspection(work)
  const {name,x,z}=bomhusSite
  body.finish(parent,name,[x,z],382)
  trim.finish(parent,'Ravelinen · bom og geværer',[x,z],126)
}
