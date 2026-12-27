import type {District} from '../district'
import {box} from '../faelled/site'
import {look} from '../gates/site'
import {approach,at,bank,board,drying,field,lookBack,pool,rinsing,stand,through} from './site'

export const blegdamme:District={
  sites:[{
    name:'En Dam paa Blegen',x:pool.x,z:pool.z,omit:[],
    footprints:[
      bank,box(board,-.414,0,1.269,1.199),box(field,0,0,2*stand+.647,1.071),
      box(field,-3.479,1.858,1.668,1.171)
    ]
  }],
  visits:[
    look('De hvide Baner',approach,at(-1.861,.831),1.079,
      'These long strips of grass ran from the road down to the lake. Households sent their cloth out here to whiten in the sun. At night the bleachers kept watch with cow horns.'),
    look('Lærred paa Blegen',drying,at(.216,0),1.193,
      'Watch the wave travel along the linen. Otto Wroblewski remembered the white strips lying side by side and the young workers handling enormous rolls here in the 1830s.'),
    look('Banketærskelen',rinsing,at(4.234,.053),1.087,
      'The short wooden bat helps beat traces of ash out of the cloth when rinsing. Look for its broad tip and the little carved star.'),
    look('Udsigt over Blegdammen',lookBack,at(2.469,.12),.936,
      'Look across the pool towards Sortedams Sø. A local memoir describes small basins among the bleaching grounds. This one, its timber lining and the people are imagined.')
  ],
  passages:[through]
}
