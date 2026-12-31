import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import type {P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {dress} from '../models'
import {at} from '../orlog/site'
import {stand} from '../placement'
import {runoff} from '../traffic'
import {counters} from './boder'
import {drain,front} from './site'
import {coach,stores} from './waiting'

const p=front.point
function line(...points:P[]){return points.map(v=>p(...v))}

function passengers(){
  // Keep the coach step and the clear lane in front of the tubs open.
  promenade(line([-15.9,12.41],[1.118,11.38],[15.278,10.098],[27.428,9.978],
    [36.23,9.834],[39.22,8.514],[38.806,7.416],[34.131,6.826],[20.811,6.813],
    [12.628,7.062],[3.32,7.342],[-10.35,9.321],[-16.45,10.821]),100,[
    {at:3.877,clothes:[4]},{at:32.341,clothes:[3,7]},{at:51.627,clothes:[5]},
    {at:77.56,clothes:[2],pause:[76.63,4.7]},{at:99.23,clothes:[8]}
  ])
  promenade(line([-13.91,22.94],[-3.127,23.154],[12.443,22.197],[24.674,19.711],
    [31.78,17.146],[33.018,15.596],[30.216,15.225],[25.154,16.781],[17.449,19.83],
    [7.187,20.36],[3.376,19.462],[2.921,16.448],[5.886,13.756],[7.176,12.304],
    [4.857,12.231],[1.254,14.427],[1.038,20.114],[-6.327,21.916],[-13.49,21.827]),101,[
    {at:2.88,clothes:[12]},{at:18.712,clothes:[4,9]},{at:47.634,clothes:[2]},
    {at:67.41,clothes:[3]},{at:93.71,clothes:[11]}
  ])
}

export function buildToldvejen(parent:Group){
  const w={body:new Work(),trim:new Work()}
  const linen=new MarketCloth(),set=stand(front)
  counters(w,linen)
  stores(w,linen)
  const update=coach(parent)
  barrow(p(21.817,13.586),Math.atan2(front.dz,front.dx)-.133,'cargo')
  onDuty(p(22.191,15.123),p(21.838,13.461),3,'tend')
  onDuty(p(24.341,12.652),p(22.191,15.123),2,'talk')
  onDuty(p(35.712,5.201),p(35.318,6.163),8,'sweep')
  set('lampPost',2.281,29.232)
  set('lampPost',28.652,30.374)
  set('case',8.944,3.682,.283)
  set('cask',7.95,3.588)
  set('cask',8.528,2.82,-.174)
  dress(front)('hawser',7.967,.884,3.627,.816,.872)
  // Cobbled channel with timber footbridges, as in the early view
  // towards Jernporten. A break admits the carts from Amaliegade.
  for(const [a,b,x] of [[.732,19.364,11.946],[19.364,35,28.267],[35,43.21,39.26],[43.21,53.884,48.69]]){
    w.trim.drain(at(front,a,drain-1.39),b-a,x-a,3*(1762+Math.floor(a)))
  }
  // An extra board at each side carries the couple round the bend.
  for(const s of [-1,1])w.trim.wood.box(0x78604c,front,39.26+s*.513,.086,drain,.161,.044,.714)
  runoff(line([.732,drain],[53.884,drain]))
  passengers()
  linen.mesh(w.body.group)
  w.body.finish(parent,'Toldbodvejen',p(25,11),244)
  w.trim.finish(parent,'Toldbodvejen · udsalg',p(25,11),112)
  return update
}
