import {barrow} from '../carts'
import {marketCart} from '../farm'
import {dress} from '../models'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {onDuty} from '../holmen/yard/exterior'
import {office,warehouse} from '../holmen/yard/houses'
import {north,quay as g} from './fronts'
import {boundary25,boundary27,loft27,short27,stores25,wing25} from './kirketerp'
import {enclosure} from './merchant'
import {loft} from './storehouse'
import {hoisting} from './tackle'
import {yardWalls} from './yardPlan'

export function grocer(work:YardWork){
  const angle=Math.atan2(north.dz,north.dx)
  enclosure(work,[...boundary25,...boundary27].flatMap(yardWalls))
  office(work,wing25,{bays:6,eave:7.117,rise:3.691,paint:0xcaa788,door:4,chimney:[.415,.789],roof:0x894435})
  warehouse(work,stores25,{eave:4.513,rise:1.923,bays:4,paint:0xbe844c,frame:0x51392b,hatches:[0,2]})
  warehouse(work,short27,{bays:6,eave:7.292,rise:2.194,paint:0xc69b6b,upper:true,hatches:[1,4],frame:0x634737})
  const hook=loft(work,loft27,{floors:3,bays:7,eave:8.897,rise:4.024,colour:0xd9b47d,tile:0x93492f,hatch:3,door:0x485048})
  hoisting(work,hook,6.195)
  const place=stand(north),put=dress(north)
  barrow(g(254.696,27.817),-1.144,'cloth')
  place('cask',260.889,32.426,.034)
  place('cask',261.764,32.078,.417,1.133)
  place('chest',259.717,32.473,-.682)
  onDuty(g(259.229,31.814),g(259.64,32.421),6,'watch')
  onDuty(g(258.074,31.934),g(259.229,31.814),10,'talk')

  place('cask',272.268,27.792,.387)
  place('case',272.456,26.788,.087)
  put('sack',272.519,.346,26.771,.126)
  place('cask',272.512,28.651,.479,.913)
  place('cask',273.11,27.896,1.649,.889)
  place('roundwood',270.183,46.301,1.389)
  place('deals',269.782,51.271,1.448)
  put('saw',269.61,.768,51.222,.422)
  place('case',277.965,53.843,.062)
  put('case',277.954,.343,53.852,-.087)
  place('sack',278.733,53.794,.733)
  onDuty(g(277.518,52.724),g(276.481,54.887),3,'watch')
  onDuty(g(279.228,52.993),g(277.951,53.781),2,'wait')
  barrow(g(282.199,49.071),1.898,'empty')

  // Provisions come off the coasters. The cart stands clear of both
  // carriageways so a man with a sack can cut across to the warehouse.
  place('hawser',247.226,1.548,.351)
  place('cask',248.68,1.226,1.564)
  place('case',249.925,1.835,-.276)
  put('bundle',249.793,.355,1.91,.427)
  onDuty(g(250.686,2.043),g(249.871,1.754),3,'stoop')
  onDuty(g(248.451,2.487),g(251.084,1.972),5,'watch')
  place('lumber',258.034,1.605,.039)
  put('hawser',257.479,.962,1.598,.076)
  marketCart(g(268.974,2.071),angle+Math.PI-.079,3,'bundles')
  onDuty(g(265.263,2.722),g(265.513,1.661),3,'tend')
  onDuty(g(271.104,2.419),g(268.814,2.074),2,'talk')
  onDuty(g(270.831,3.535),g(271.104,2.419),7,'watch')
  place('sack',271.245,1.345,.741,1.221)
  place('case',272.174,1.343,.177)
  put('sack',272.197,.339,1.337,1.686,1.317)
  place('cask',273.217,1.168,.967,1.14)
  place('cask',272.882,2.065,.589,1.24)
  place('cask',273.936,1.915,.188,.948)
  place('deals',285.483,2.481,.014,.972)
  place('roundwood',285.446,1.075,.046,.913)
  put('hawser',286.211,.738,2.516,.082)
  onDuty(g(284.662,3.761),g(283.741,3.057),3,'talk')
  onDuty(g(283.55,3.209),g(284.662,3.761),4,'watch')
  barrow(g(297.962,2.152),angle-.176,'cargo')
}
