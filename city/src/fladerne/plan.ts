import type {District} from '../district'
import {look} from '../gates/site'
import {box} from '../gammelholm/layout'
import {fladerneTracks,geese,half,landing,marsh,net,path,saddle,school,sheep,spades,sun,wheel} from './site'

export const fladerne:District={
  sites:[
    {name:'Sænkenettet',x:net.x,z:net.z,omit:[],footprints:[
      box(net,0,landing+.661,half*2,.131),
      ...[-1,1].map(s=>box(net,s*half,landing/2, .127,landing+1.12))
    ]},
    {name:'Uldboden',x:sheep.x,z:sheep.z,omit:[],footprints:[
      ...[-1,1].flatMap(s=>[
        box(sheep,s*6.654,0,.178,6.273),
        box(sheep,s*4.429,-3.033,4.59,.131)
      ])
    ]},
  ],
  visits:[
    look('Maalebordet paa Fladerne',marsh.point(10.318,-5.665),marsh.point(-2.282,1.081),1.497,
      'Low and wet, the flats extended along the outside of the fortifications. The land survey is imagined. Ownership of this ground would come before the courts later in the decade.'),
    look('Gjæs i Sivene',geese.point(3.695,-1.47),geese.point(-5.641,2.573),.127,
      'Look across the rushes and the shallow water towards the outer defences. In the 1840s the north side of the common still had extensive marshland.'),
    look('Sænkenettet',net.point(17.416,-4.973),net.point(.247,11.774),2.303,
      'Follow the boards out over the water. As the long spar tips up, four bent rods pull a square net to the surface. The fishing stage and its crew are an interpretation.'),
    look('Yderst paa Broen',net.point(-.197,4.367),net.point(.094,15.148),2.223,
      'Watch for the net to clear the water. The lashings stay taut while the net hangs under its own weight. The geography here is simplified for the walk.',.109),
    look('Ridning paa Fælleden',school.point(19.231,-26.311),school.point(-6.762,-14.921),1.671,
      'A rider circles makeshift markers in the open meadow. The movement of horses on the common is staged. No permanent racecourse is shown.'),
    look('Ved Opstigningen',saddle.point(8.271,7.662),saddle.point(1.11,-.241),1.361,
      'Off the track a groom has brought his horse to a mounting block. Take the short path beyond the trees back towards the watering place.'),
    look('Grøftegraverne',spades.point(-5.371,6.724),spades.point(1.147,-.711),.811,
      'A line of damp spoil traces a boundary across the grazing land. These men are tending a short field drain. Large-scale drainage of the northern flats lay in the future.'),
    look('Uldboden',sheep.point(1.164,14.666),sheep.point(.177,.327),1.641,
      'Walk under the thatch and out to the other side. The flock, sorting tables and preparations for shearing are staged on the June pasture.'),
    look('Det løse Hjul',wheel.point(-4.178,5.641),wheel.point(.161,.152),1.091,
      'A wagon has been raised onto blocks so its wheel can be turned by hand. Watch how the spokes move through the shadow of the cart bed.'),
    look('Morgenrast',sun.point(11.335,11.841),sun.point(-1.566,.013),1.571,
      'Across the long pasture the herdsmen have found a little shelter. Their tents and morning meal are imagined. The meadows once continued beyond the limits of this walk.')
  ],
  passages:[...fladerneTracks,path(net,[0,-6],[0,0],[0,landing-.384])]
}
