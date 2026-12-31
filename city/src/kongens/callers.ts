import {barrow} from '../carts'
import {house,low,side} from '../bredgade/plan'
import {promenade} from '../company'
import {errands} from '../errands'
import {turn} from '../faelled/site'
import {marketCart} from '../farm'
import {along,type Frame,type P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {carters,hotel} from './rank'
import {at,square} from './site'

function handcart(f:Frame,load:Parameters<typeof barrow>[2]){
  barrow(f.point(0,0),Math.atan2(f.dz,f.dx),load)
}

// The traveller's trunks are being taken from the steps to an open
// carriage. Leave a continuous strip under the hotel windows.
function travellers(){
  const h=hotel.point,put=stand(hotel)
  put('chest',21.33,1.012,.037,1.227)
  put('chest',20.227,1.246,-.34,.944)
  dress(hotel)('bundle',21.34,.568,1.037,-1.709,.849)
  put('case',22.116,.818,.104)
  onDuty(h(21.227,2.127),h(21.33,1.012),1,'stoop')
  onDuty(h(25.832,1.225),h(26.614,1.777),10,'talk')
  onDuty(h(26.614,1.777),h(25.832,1.225),4,'talk')
  onDuty(h(27.471,1.217),h(28.84,5.91),19,'watch')
  onDuty(h(29.331,4.184),h(28.727,5.993),6,'greet')
  put('chest',13.79,5.909,.094,1.062)
  put('bundle',12.834,6.204,.72,.957)
  onDuty(h(13.801,4.813),h(13.79,5.909),3,'stoop')
  onDuty(h(15.51,5.897),h(14.913,7.777),8,'talk')
  onDuty(h(16.121,5.187),h(15.46,6.14),2,'watch')
  onDuty(h(4.152,4.637),h(5.193,4.266),17,'talk')
  onDuty(h(5.193,4.266),h(4.152,4.637),5,'talk')
  handcart(turn(hotel,-.79,5.76,-.614),'cloth')
}

function freight(){
  for(const {f,coat,cargo} of carters)marketCart(f.point(0,0),Math.atan2(f.dz,f.dx),coat,cargo)
  onDuty(at(68.41,34.527),at(66.897,34.77),4,'tend')
  onDuty(at(68.998,42.835),at(67.483,42.77),5,'watch')
  const put=stand(square)
  put('sack',70.776,34.694,.096)
  put('sack',70.113,34.517,.563,1.266)
  put('case',70.583,33.928,.31)
  dress(square)('case',70.571,.359,33.951,.149,.917)
  onDuty(at(71.53,34.59),at(70.776,34.694),5,'stoop')
  onDuty(at(74.29,38.671),at(75.763,37.603),1,'tend')
  onDuty(at(70.309,39.563),at(69.049,39.903),2,'talk')
  onDuty(at(69.049,39.903),at(70.309,39.563),4,'talk')
  onDuty(at(68.812,38.881),at(70.309,39.563),8,'watch')
  onDuty(at(71.281,43.745),at(71.73,42.32),3,'tend')
  onDuty(at(77.391,48.611),at(78.025,50.324),4,'watch')
  handcart(turn(square,79.726,44.743,.176),'cargo')
  put('cask',80.369,46.357,.119)
  put('cask',81.26,46.399,.814,.897)
  put('case',81.472,47.237,-.47)
  onDuty(at(79.61,46.257),at(80.369,46.357),1,'stoop')
  onDuty(at(81.024,43.37),at(79.922,44.431),5,'watch')
}

function bystanders(){
  // Politivennen, 11 April 1835, pp. 237–38. Both pavement corners,
  // especially the one outside the grocer's cellar.
  handcart(turn(square,-67.43,76.8,2.84),'empty')
  const here=house.point,across=along(low[1],low[2]).point
  const tall=here(10.13,1.874),short=here(9.347,1.065)
  onDuty(tall,short,4,'porter')
  onDuty(short,tall,1,'porter')
  onDuty(here(8.43,1.387),tall,3,'watch')
  onDuty(here(11.489,2.03),here(12.81,4.421),1,'wait')
  onDuty(here(7.21,1.16),here(6.76,0),6,'browse')
  onDuty(side.point(4.052,1.161),side.point(4.314,0),10,'watch')
  onDuty(across(.263,1.257),across(1.364,1.751),3,'talk')
  onDuty(across(1.364,1.751),across(.263,1.257),4,'talk')
  onDuty(across(2.122,.954),across(3.022,4.196),1,'wait')

  // Porters at the north end, and a print being shown outside the
  // Academy. The central lines of sight to Hesten stay clear.
  handcart(turn(square,-44.22,72.716,2.974),'cloth')
  onDuty(at(-44.771,71.285),at(-44.22,72.716),1,'tend')
  onDuty(at(-43.13,71.23),at(-42.25,71.938),6,'talk')
  onDuty(at(-42.25,71.938),at(-43.13,71.23),3,'talk')
  onDuty(at(-18.12,66.522),at(-17.23,66.178),9,'talk')
  onDuty(at(-17.23,66.178),at(-18.12,66.522),18,'talk')
  onDuty(at(-17.64,67.684),at(-18.01,66.441),5,'watch')
  onDuty(at(9.296,74.77),at(9.978,75.695),2,'talk')
  onDuty(at(9.978,75.695),at(9.296,74.77),13,'talk')
  onDuty(at(68.45,8.184),at(67.352,8.617),2,'showPicture')
  onDuty(at(67.352,8.617),at(68.45,8.184),6,'seePicture')
  onDuty(at(67.791,9.451),at(68.45,8.184),4,'watch')
  onDuty(at(-23.053,-85.246),at(-22.417,-84.216),2,'talk')
  onDuty(at(-22.417,-84.216),at(-23.053,-85.246),9,'talk')
  onDuty(at(-22.247,-85.88),at(-23.053,-85.246),11,'watch')
  handcart(turn(square,1.842,-92.641,.52),'food')
  onDuty(at(1.487,-91.204),at(1.842,-92.641),7,'browse')
  onDuty(at(3.171,-93.547),at(1.487,-91.204),4,'talk')
}

function crossings(){
  const h=hotel.point
  // Down the hotel front, out towards Østergade and past the watch.
  errands([h(-3.9,1.97),h(8,2.06),h(17.67,3.109),h(23,3.263),h(30.87,2.698),
    h(40.331,2.718),h(43.108,3.467),h(41.47,5.748),h(36.8,6.941),
    h(29,8.247),h(18.47,9.951),h(7.54,11.128),at(-77.5,2.5),
    at(-82.478,-.663),at(-85.213,-3.773)
  ],[3,7,2,5,14,4,9,1,6],1.193)
  // From the guard house along the palaces to Bredgade. Couples
  // pause at the corners, singles take the shorter return.
  promenade([
    at(-80.3,25.86),at(-75.09,53.35),at(-66.38,70.244),at(-55.489,76.012),at(-30.32,78.41),
    at(-3.948,79.53),at(23.49,77.31),at(46.43,75.12),at(51.368,77.13),
    at(58.83,77.524),at(61.27,70.43),at(41.8,66.2),at(12.52,67.64),
    at(-12.29,63.58),at(-31.23,60.87),at(-59.65,46.54),at(-75.42,19.1)
  ],280,[{at:4.7,clothes:[2,8]},{at:31.2,clothes:[3]},{at:48.2,clothes:[9,17]},
    {at:87.97,clothes:[6,5],pause:[125,4.6]},{at:132.08,clothes:[2]},
    {at:162.7,clothes:[11,1]},{at:217.44,clothes:[3,10]},{at:267,clothes:[4]}])
  // A porter and morning foot traffic crossing from the quay towards
  // the Royal Theatre, clear of the horse and passenger lanes.
  const quay:P[]=[
    at(82.65,56.82),at(73.48,60.428),at(65.843,53.437),at(64.744,35.42),
    at(59.18,13.43),at(54.08,-7.72),at(54.127,-20.47),at(62.286,-33.219),
    at(63.11,-54.322),at(49.7,-76.137),at(34.388,-93.74),
    at(12.557,-89.847),at(-12.246,-84.315),at(-28.373,-76.849),
    at(-35.295,-79.522),at(-23.177,-90.991),at(.854,-101.541),
    at(16.22,-97.977),at(31.133,-97.048),at(56.814,-82.913),at(66.71,-57.883),
    at(65.573,-29.187),at(63.107,1.93),at(68.494,27.12),at(80.124,31.415),
    at(84.155,39.434),at(86.837,51.467)
  ]
  errands(quay,[1,7,2,8,11,3,6,2,3,14,2,10,5,9,4,11],1.284,[0,8])
}

export function callers(){
  travellers()
  freight()
  bystanders()
  crossings()
}
