import type {District} from '../district'
import {look} from '../gates/site'
import {memorial} from './bank'
import {crane} from '../orlog/site'
import {arsenal,basin,battery,bench,cable,canal,capstan,channel,cheeks,circle,dryer,flight,
  footprint,gin,height,level,mark,path,pit,purchase,reach,reel,reserve,slip,stage,watch} from './site'

export const fladen:District={
  level,flight,
  sites:[
    mark('Kabeltromlen',reel,footprint(reel,4.325,4.273)),
    mark('Kanonbukken',gin,footprint(gin,5.831,4.552)),
    mark('Sejlene ved Værkstedet',dryer,...[-13,0,13].map(x=>footprint(dryer,.628,.689,x))),
    mark('Savladet',bench,footprint(bench,14.431,3.386)),
    mark('Ved Materialhuset',purchase,footprint(purchase,5.214,4.187)),
    mark('Tømmermændenes Stillads',stage,...cheeks),
    mark('Gangspillene',capstan,circle(capstan,2.973),...reserve.map(f=>circle(f,.741))),
    mark('Schrødersees Monument',memorial,footprint(memorial,1.291,1.291)),
    mark('Udkigget',watch,...[-1,1].flatMap(s=>[-1,1].map(d=>footprint(watch,.191,.191,s*1.551,d*1.181))))
  ],
  visits:[
    look('Kabeltromlen',cable.point(18.731,5.919),reel.point(-3,0),2.235,
      'A cable for the fleet. In working hours a ferry once carried people from this end of the ropewalk across to the dry dock.'),
    look('Hampen ved Kanalen',canal.point(-9.674,1.133),canal.point(5.647,3.599),1.591,
      'The navy needed great lengths of rope. Walk along this wall to feel the scale. On the other bank the yard built and repaired the fleet’s boats.'),
    look('Kanonbukken',arsenal.point(11.873,-3.27),gin.point(.597,-1.558),3.53,
      'Look for the short iron pins on the sides of the gun. Here a portable timber frame lifts the barrel by these trunnions above a waiting carriage.'),
    look('Sejlene ved Værkstedet',dryer.point(-18.013,10.994),dryer.point(1,0),3.668,
      'An airing of the great cloths. Pass beneath the sails to look for the carpenter’s shop on the opposite bank, on Frederiksholm.'),
    look('Savladet',bench.point(-4.633,-8.961),bench.point(-.701,.73),1.978,
      'Sawn boards were stacked clear of the damp ground. Look along the cut to see how the two men share the saw.'),
    look('Ved Materialhuset',basin.point(-15.618,-24.731),purchase.point(1.618,.182),4.426,
      'The water reaches deep into Frederiksholm beside the stores. The men have chosen a naturally curved piece of oak to fit a ship’s frame.'),
    look('Ved Slæbestedet',slip.point(3.094,7.608),slip.point(37,13.618),4.012,
      'The rails run down into the harbour. Climb the scaffold alongside to see how the hull is supported.'),
    look('Tømmermændenes Stillads',stage.point(12.598,.34),slip.point(63,1.493),6.281,
      'From this imagined staging look along the building ways. On the other side the quay leads to the mast crane.',height),
    look('Gangspillene',crane.point(-11.67,-8.542),capstan.point(-.736,.172),1.12,
      'Six capstans stood on the quay. The men pushing on the bars moved the ropes of the great mast crane. The bars could be removed when the work was done.'),
    look('Ved Rigets Flag',battery.point(6.519,-10.318),watch.point(-.612,-1.661),3.117,
      'Since 1788 the national flag has flown over the Sixtus battery. Ships saluted it on entering the harbour. Turn seaward here for the lookout’s view.')
  ],
  passages:[
    path(cable,[2,22],[2,5],[16,5],[30,4.7],[39,7.53]),
    path(canal,[-52,1.336],[-11,1.336],[21,1.336],[55,1.336]),
    path(arsenal,[68,-4],[20,-4],[6,-4],[-3,-4],[-3,-22],[-2,-43]),
    path(channel,[-6,41],[-6,10],[-5,-18],[-13,-21],[-34,-21],[-44,-9],[-43,11]),
    path(pit,[-25,12],[-12,14],[1,15],[31,14],[32,1]),
    path(basin,[-34,-16],[-16,-16],[-13,-6],[-4,-3],[0,-4],[0,-23]),
    path(stage,[-3,0],[reach+4,0]),
    path(crane,[-20,1.211],[-15,1.239],[-10,1.212],[-8,.173]),
    path(battery,[-26,-30],[-16,-17],[.977,-9.538],[11.815,-12.476],[19.272,-25.846])
  ]
}
