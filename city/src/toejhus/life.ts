import type {Group} from 'three'
import {barrow} from '../carts'
import {resident} from '../crowd'
import {errands} from '../errands'
import {along,type P} from '../geometry'
import {stand} from '../placement'
import {stableHorse} from '../rider'
import {sentryBox} from '../sentry'
import type {YardWork} from '../wing'
import {hall} from './floor'
import {pt,quay,route} from './site'

function face(p:P,q:P){return Math.atan2(q[0]-p[0],q[1]-p[1])}

export function activity(parent:Group,w:YardWork){
  const put=stand(quay)
  const cart=(x:number,v:number,t:number,goods:'cargo'|'cloth'|'empty')=>
    barrow(pt(x,v),Math.atan2(quay.dz,quay.dx)+t,goods)
  function porters(x:number,v:number,a:number,b:number){
    const p=pt(x,v),q=pt(a,b)
    resident(p,face(p,q),5,'talk')
    resident(q,face(q,p),11,'watch')
  }
  function guard(x:number,v:number,u:number,n:number){
    const p=pt(x,v),q=pt(x+u,v+n),a=face(p,q)
    sentryBox(w.body,p,a)
    resident(q,a,12,'sentry')
  }
  function stock(x:number,v:number,yaw:number){
    const f=along(pt(x,v),pt(x+Math.cos(yaw),v+Math.sin(yaw))),place=stand(f)
    place('cask',0,0,.189,1.123)
    place('cask',.91,.083,.01)
    place('sack',1.598,-.292,.31,1.052)
    place('bundle',2.274,-.394,.032,1.251)
    place('case',2.166,.316,.145,1.231)
    place('sack',1.862,1.011,.168)
  }
  guard(-32.108,-39.827,0,-1.021)
  guard(91.043,-39.511,0,-1.043)
  guard(-18.478,27.817,.992,0)
  resident(pt(-13.142,21.011),face(pt(-13,21),pt(-16,21)),2,'tend')
  resident(pt(-36.648,24.521),face(pt(-36,24),pt(-40,25)),13,'watch')
  porters(-29.041,61.149,-28.217,62.233)
  porters(-13.691,-5.284,-12.265,-5.522)
  put('case',-14.041,-20.913)
  put('bundle',-14.967,-21.184)
  cart(-16.294,15.243,1.455,'cargo')
  const loop=[10,16,43,82,125,147,153]
  errands([...loop.map(x=>hall.point(x,3.012)),...loop.reverse().map(x=>hall.point(x,-3.23))],
    [13,5,12,11,7,10,3,7,5],1.151,[1,4,8])

  // Leave the loaded quay's narrow through lane open right past the hoist.
  for(const [x,v,a] of [[-2.198,7.44,1.522],[-2.413,48.377,1.469],[-18.362,55.711,.277],
    [67.318,-3.903,3.123],[16.361,-4.04,3.153],[90.312,26.247,1.315],[92.472,68.153,1.862],
    [33.541,107.664,-.012],[54.933,82.358,.39],[35.788,131.42,.155]])stock(x,v,a)
  put('lumber',-3.927,-32.578,1.614)
  put('deals',-3.827,-28.837,1.689)
  put('hawser',48.765,1.012,.076)
  put('case',54.958,1.065)
  put('roundwood',9.149,14.864)
  put('ladder',56.142,4.38)
  put('tub',-3.748,-55.261)
  put('hawser',82.153,-47.513,1.532)
  cart(89.749,40.242,1.801,'cloth')
  cart(54.146,93.127,.435,'cargo')
  porters(42.829,-1.247,44.182,-.93)
  resident(pt(49.868,-.962),face(pt(50,-1),pt(48,-1)),5,'stoop')
  resident(pt(81.718,46.733),face(pt(82,47),pt(78,47)),11,'net')
  resident(pt(90.114,28.17),face(pt(90,28),pt(92,29)),10,'browse')
  porters(39.638,101.719,40.84,101.061)
  resident(pt(52.365,84.538),face(pt(52,84),pt(55,83)),3,'watch')
  errands(route([-10,-5],[-5,-2.548],[4,-2.467],[24,-2.068],[40,-2.778],[46,-3.133],
    [55,-2.721],[64,-1.633],[72,-2.617],[78,-4.536],[78,-8.351],[74.144,-8.176],[73.686,-4.257],[69,-2.279],[64,-1.741],
    [58,-2.157],[46,-3.296],[33,-2.942],[14,-2.387],[2,-1.476],[-7,1],[-10,9],
    [-9,40],[-10,61],[-10,86],[-11,112],[-14,128],[-16,130],[-17,125],[-12,110],[-13,95],[-13,61],
    [-12,41],[-13,14],[-12,-1]),[5,7,10,11,13,5,3,10,9,13,11,5,7,11,2],1.134,[2,4,7,11])
  errands(route([86,0],[84,31],[85,61],[82,86],[78,101],[61,103],[42,96],[34,93],[31,99],
    [34,101],[45,101],[65,106],[81,101],[87,84],[86,69],[87,37],[89,7],[88,-5],[86,-4]),
    [5,10,11,13,3,7,11,2,5,3],1.07,[0,3,6,9])

  for(const [x,v,i] of [[-117,-18,0],[-114,-18,3],[-110,-17,2],[-57,35,4]]){
    const f=along(pt(x,v),pt(x+.234,v+2.312))
    stableHorse(parent,pt(x,v),0,Math.atan2(-f.dz,f.dx),i)
    put('pail',x+.332,-v-1.947)
  }
  resident(pt(-115.46,-16.826),face(pt(-115,-17),pt(-117,-17)),7,'tend')
  porters(-62.289,-3.541,-60.738,-3.915)
  put('tub',-114,12.328)
  put('deals',-73.843,24.689)
  put('roundwood',-117,-73.433,.444)
  put('lumber',-69.863,-94.62,.31)
  cart(-115.612,-4.175,.028,'empty')
  cart(-69.259,69.177,1.883,'cargo')
  cart(-106.192,115.821,1.338,'cargo')
  stock(-68,5.447,.122)
  stock(-106.841,52.445,1.361)
  stock(-113.238,107.134,1.375)
  stock(-122.265,93.675,.372)
  porters(-110.118,108.434,-109.541,109.745)
  resident(pt(-65.643,73.268),face(pt(-66,73),pt(-70,68)),9,'watch')
  errands(route([-122,-18],[-124,-10],[-121,-2],[-99,-4],[-87,1],[-78,3],[-59,1],[-54,-5],
    [-62,-14],[-76,-12],[-82,-3],[-91,-5],[-101,-11],[-124,-12]),[7,3,11,5,10,2],1.033)
  errands(route([-111,91],[-121.952,84],[-121.614,78.904],[-119.211,78.62],[-115,76],[-106,69],[-102,55],[-97,34],[-82,31],[-76,42],[-79,67],[-82,76],
    [-88,76],[-89,58],[-93,49],[-99,67],[-107,75],[-117,78.271],[-120.958,78.63],[-122,82],[-120,87],[-105,92],[-101,107],[-105,109],[-107,100]),
    [7,11,5,3,10,7,11],1.166,[0,3])
}
