import type {Group} from 'three'
import {barrow} from '../carts'
import {promenade} from '../company'
import {resident} from '../crowd'
import {marketCart} from '../farm'
import {onDuty} from '../holmen/yard/exterior'
import {shifted,sides,Work} from '../mason'
import {dress} from '../models'
import {tally} from '../nyhavn/merchant'
import {rectangle,stand} from '../placement'
import {stableHorse} from '../rider'
import {prop} from '../world'
import {monument} from './column'
import {inn,office} from './plan'
import {approach} from './roadside'
import {scenery} from './scenery'
import {axis,path,playhouse as f,pt} from './site'
import {buildTheatre} from './theatre'

function innYard(parent:Group){
  const w=new Work()
  const g=inn.face,put=dress(g),set=stand(g)
  for(const x of [3.126,6.114,13.156,16.372]){
    set('table',x,3.717,.039)
    put('flagon',x+.173,.802,3.587)
    put('bowl',x-.281,.806,3.894)
    put('rye',x-.074,.812,3.67)
    set('stool',x-.563,2.919,-.114)
    set('stool',x+.711,4.472,.081)
  }
  onDuty(g.point(2.059,4.196),g.point(3.19,3.68),4,'tend')
  onDuty(g.point(2.673,5.195),g.point(2.059,4.196),9,'talk')
  onDuty(g.point(5.382,5.831),g.point(6.441,5.719),10,'watch')
  onDuty(g.point(6.441,5.719),g.point(5.382,5.831),2,'talk')
  onDuty(g.point(17.869,4.177),g.point(16.372,3.717),11)
  const angle=Math.atan2(axis.dz,axis.dx)
  marketCart(pt(128.66,11.347),angle+.181,1,'tubs')
  onDuty(pt(129.273,12.803),pt(128,11.1),1,'stoop')
  for(const x of [103,108,113]){
    w.wood.box(0x714833,axis,x,.649,33.855,.17,1.278,.167)
  }
  w.wood.box(0x705238,axis,108,1.136,33.855,10.891,.139,.129)
  prop(rectangle(axis,108,33.855,10.794,.145))
  for(const x of [104.7,107.1,110.33]){
    stableHorse(parent,pt(x,35.655),.02,-angle-1.511,x<106?5:x<108?2:0)
  }
  onDuty(pt(106.123,35.334),pt(104.7,34.881),3,'tend')
  onDuty(pt(112.851,35.168),pt(111,35),19,'watch')
  barrow(pt(119.162,41.884),angle+.283,'cargo')
  onDuty(pt(117.748,43.891),pt(119,42),24,'haul')
  w.finish(parent,'Hestebom',pt(106,34),206)
}

function toll(){
  const g=office.face,a=Math.atan2(g.dz,g.dx),p=g.point,put=stand(g)
  marketCart(p(14.913,7.53),a-.115+Math.PI,0,'greens')
  marketCart(p(3.061,4.614),a-.028,3,'wicker')
  tally(shifted(g,12.873,3.647))
  for(let i=0;i<4;i++)put('cask',16.073+.857*i,2.016,.86*i)
  put('case',2.316,1.051)
  put('tub',1.573,1.561)
  onDuty(p(15.641,6.238),p(14.912,7.45),12,'watch')
  onDuty(p(16.934,6.759),p(15.641,6.238),3,'talk')
  onDuty(p(8.835,2.01),p(5.08,4.511),12,'sentry')
  onDuty(p(5.181,6.071),p(4.883,4.198),4,'tend')
  onDuty(pt(90.134,-45.321),pt(89.14,-46.61),13,'talk')
  onDuty(pt(89.14,-46.61),pt(90.134,-45.321),3,'wait')
  barrow(pt(89.36,-52.841),a+1.328,'food')
}

function rehearsal(){
  const q=f.point,a=Math.atan2(f.dz,f.dx)
  const put=stand(f)
  put('lumber',-10.314,5.378,.078)
  put('case',-8.67,4.234)
  put('cask',-7.718,3.997)
  onDuty(q(-7.317,5.432),q(-9.57,5.69),3,'haul')
  onDuty(q(-9.662,6.954),q(-7.317,5.432),24)
  onDuty(q(-5.788,1.419),q(-5.84,.113),2,'browse')
  marketCart(pt(-62.457,15.77),a-.187,2,'bundles')
  onDuty(pt(-60.433,16.617),pt(-62.457,15.77),3,'tend')
  onDuty(q(4.747,-3.591),q(3.446,-3.67),13,'talk')
  onDuty(q(3.446,-3.67),q(4.747,-3.591),5,'wait')
  onDuty(q(-2.659,-15.89),q(0,-18.48),8,'watch')
  onDuty(q(-3.936,-16.13),q(-2.659,-15.89),2,'talk')
  // Workers on the raised deck have their own surface above the stalls.
  for(const s of sides){
    const pos=q(1.31*s,-19.247),other=q(-1.268*s,-19.88)
    resident(pos,Math.atan2(other[0]-pos[0],other[1]-pos[1]),s>0?5:3,s>0?'talk':'wait',1.122)
  }
  const counter=shifted(axis,-19.813,40.715)
  tally(counter)
  onDuty(pt(-18.671,39.614),pt(-19.88,41.266),7,'wait')
  onDuty(pt(-17.994,40.771),pt(-18.671,39.614),10,'talk')
  onDuty(pt(6.711,-1.276),pt(0,0),19,'watch')
  onDuty(pt(7.178,-2.712),pt(6.711,-1.276),14,'talk')
  onDuty(pt(-4.414,26.984),pt(0,0),8,'watch')
  onDuty(pt(-3.027,27.434),pt(-4.414,26.984),2,'talk')
}

export function buildVestre(areas:Group){
  monument(areas)
  buildTheatre(areas)
  scenery(areas)
  approach(areas)
  innYard(areas)
  toll()
  rehearsal()
  promenade(path([-123,17],[-103,11],[-79,5.3],[-59,5.72],[-36,7.26],[-17,14.61],
    [-2,19.24],[16,15.385],[35,8.314],[59,6.154],[82,5.674],[119,5.638],[148,3.412],
    [158,-1.14],[154,-7.336],[133,-7.752],[118,-6.455],[96,-6.706],[71,-5.921],
    [40,-6.886],[26,-10.843],[11,-17.612],[0,-19.831],[-14,-16.544],[-32,-9],
    [-48,-5.486],[-68,-5.715],[-79,-5.483],[-101,.051],[-124,6.71],[-131,11.432]),466,[
    {at:11,clothes:[2,8]},{at:46,clothes:[13]},{at:80,clothes:[11,19]},{at:126,clothes:[3]},
    {at:161,clothes:[2],pause:[137,8.6]},{at:201,clothes:[1,5]},{at:236,clothes:[7]},
    {at:269,clothes:[8]},{at:305,clothes:[6,19]},{at:362,clothes:[1]},{at:411,clothes:[13,11]},
    {at:458,clothes:[9]},{at:503,clothes:[24]},{at:537,clothes:[4,3]}
  ])
  promenade(path([-52.27,29.24],[-53.762,23.01],[-54.53,18.48],[-43.861,13.79],
    [-26.274,12.47],[-25.287,18.39],[-34.171,19.341],[-45.437,20.72],
    [-48.278,23.482],[-48,28],[-50.113,29.034]),77,[
    {at:4.7,clothes:[7]},{at:36.4,clothes:[2,10]},{at:61.5,clothes:[11]}
  ])
}
