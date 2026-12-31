import {finishDomestic,plot} from '../backyards/domesticPlants'
import {barrow} from '../carts'
import {promenade} from '../company'
import {marketCart} from '../farm'
import {along} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {shifted} from '../mason'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {groundContact,runoff} from '../traffic'
import type {YardWork} from '../wing'
import {prop} from '../world'
import type {Hospital} from './survey'

// Lind describes patients sawing and splitting firewood just before
// discharge. Place the wood and its barrow clear of the gate and stairs.
export function provisions({trim}:YardWork,{f,main,walls}:Hospital){
  const put=dress(f),set=stand(f),at=f.point,angle=Math.atan2(f.dz,f.dx)
  set('roundwood',-15.084,-1.421,.024,.921)
  barrow(at(-10.412,-1.657),angle,'empty')
  put('roundwood',-10.423,.728,-1.656,.046,[.394,.642,.617])
  trim.wood.post(0x714b31,at(-12.137,-2.119),-.043,.672,.262,.217,11)
  trim.wood.post(0xad8150,at(-12.137,-2.119),.663,.687,.217,.217,11)
  put('axe',-12.148,.688,-2.118,.113)
  prop(rectangle(f,-12.137,-2.119,.502,.502))
  groundContact(at(-12.137,-2.119),angle,.603,.526)
  onDuty(at(-12.382,-2.943),at(-12.137,-2.119),3,'stoop')
  onDuty(at(-8.842,-2.963),at(-11.15,-2.477),4,'watch')
  onDuty(at(11.714,-7.984),at(10.811,-6.589),5,'talk')
  onDuty(at(10.811,-6.589),at(11.714,-7.984),7,'wait')
  for(const [x,kind] of [[-25,5],[6,0],[16,1]]){
    plot(trim,shifted(f,x,-.485),5.83,1.836,kind,859+x)
  }
  finishDomestic(trim)

  // A delivery waits on Adelgade. The coachway lies several metres
  // outside the near wheel and the diagonal crossing stays open.
  const side=walls[walls.length-1].f
  marketCart(side.point(10.294,2.088),Math.atan2(side.dz,side.dx),1,'bundles')
  onDuty(side.point(13.919,3.456),side.point(13.424,2.145),3,'watch')
  onDuty(side.point(9.918,.713),side.point(10.446,2.186),2,'talk')

  // Give the back lane a separate pair of tracks for people passing the
  // long wall of the wards. The higher doors on the far side remain clear.
  const rear=along(main.p[2],main.p[3]),p=rear.point
  trim.drain(rear,main.width,-1,294)
  for(const u of [.311,main.width-.311])runoff([p(u,.091),p(u-.132,.594),p(u,1.346)])
  promenade([p(-5.3,4.417),p(4,4.022),p(22,4.286),p(38,3.512),p(56,3.747),p(63.49,4.247),
    p(65.81,5.651),p(61,6.968),p(48,6.917),p(31,6.368),p(15,6.721),p(-4,6.504),p(-6.457,5.891)],
    132,[{at:4.85,clothes:[3,7]},{at:37,clothes:[19]},{at:62.656,clothes:[5,6]},
      {at:88.174,clothes:[2]},{at:112,clothes:[7,19]},{at:127,clothes:[4]}])
}
