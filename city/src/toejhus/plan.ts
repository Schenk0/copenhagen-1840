import type {District} from '../district'
import {look} from '../gates/site'
import {along,dist} from '../geometry'
import {pt,route} from './site'
import {hall,gates,rows,endDoors,length} from './floor'
import {jettyHeight,edgeLimit,depth} from './jetty'
import {yard,plan,library,annex,gatehouse,log,shed,stores,galley,sheds,yards,tools,brewery,fence} from './layout'

const partitions=fence.map(([p,q])=>{
  const f=along(p,q),w=dist(p,q)
  return [p,q,f.point(w,.369),f.point(0,.369)]
})
export const toejhus:District={
  sites:[
    yard('Lange Tøjhus',-32,40,[83],[],plan),
    yard('Det kongelige Bibliothek',36,-33,[],[library,annex,gatehouse,log,shed]),
    yard('Proviantgaarden',94,37,[82],stores),
    yard('Tøjhushavnen',41,69,[],[galley,...sheds]),
    yard('Staldmestergaarden',-99,-19,[84],[...yards,...tools],partitions),
    yard('Christian IVs Bryghus',-123,110,[88],brewery)
  ],
  visits:[
    look('Kanonhallen',hall.point(8.13,3.98),hall.point(51,4.2),3.22,
      'Two naves run the length of the arsenal. Slip between the guns for a view down the line of sandstone arches.'),
    look('Tøjhushavnen',pt(-7,60.9),pt(47,-15),5.87,
      'A sheltered dock behind the palace. The arsenal and the long provision store flank the water.'),
    look('Kongens Bryghus',pt(-92.031,87.11),pt(-135.243,109.261),14.586,
      'Follow the yard walls to the great stepped roof of the former royal brewhouse, now used for storage.'),
    look('Staldmestergaarden',pt(-94.363,4.118),pt(-109,-26),6.44,
      'The stable master’s long residence faces the palace. The horse yards open south towards the harbour.'),
    look('Landingsbroen',pt(51.828,11.8),pt(-8,46),5.48,
      'Descend the timber steps to the little landing, just above the water between the moored boats.',depth),
    look('Proviantgaarden',pt(77,-11),pt(93,15),6.327,
      'The long store across the quay kept provisions for Christian IV’s fleet. Walk through its central arch to the eastern yards.'),
    look('Lange Tøjhus',pt(-7,75),pt(-19.9,21),5.41,
      'The stair towers punctuate the long brick frontage. Enter through a side gate to reach the vaulted hall.'),
    look('Tøjhusgade',pt(-41,-49),pt(-31,-39),5,
      'The twin doors open onto two rows of vaults. To the east stands the Royal Library, a former home of the Kunstkammer.')
  ],
  passages:[
    ...endDoors.map(n=>[hall.point(-8,n),hall.point(2,n),...rows.map(x=>hall.point(x,n*.798)),hall.point(length-2,n),hall.point(length+8,n)]),
    ...gates.map(index=>[-16,16].map(n=>hall.point(rows[index],n))),
    route([87.666,-49],[87.666,-2],[50,-2],[48,-3.227],[44,-3.227],[41,-2],[-8,-2],[-8,136]),
    route([87,2],[87,56.851],[122,56.851]),
    route([87,56.851],[87,92],[61.382,92],[61.382,146]),
    route([-98.022,-43],[-98.022,2],[-108,2],[-108,31]),
    route([-65,86.031],[-47,86.031],[-47,132],[-88,132],[-88,102])
  ],
  level:jettyHeight,limit:edgeLimit
}
