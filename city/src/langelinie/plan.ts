import type {District} from '../district'
import {look} from '../gates/site'
import {rectangle} from '../holmen/yard/plan'
import {approach,avenue,cannon,coast,east,faceRoute,fence,gatePiers,green,ground,height,
  hut,jetty,line,lodge,painter,lower,moor,office,picket,ridge,seats,signs,strand,west,westCrest} from './site'

export const langelinie:District={
  level:ground,
  sites:[
    {name:'Esplanaden',x:1077,z:-1312,omit:[],footprints:[rectangle(painter,-.52,.40,-1.147,-.245),...seats.map(f=>rectangle(f,-1.691,1.691,-.406,.412))]},
    {name:'Langelinies Bom',x:1236.81,z:-1388.267,omit:[],footprints:[
      lodge.p,...gatePiers,rectangle(fence,3.54,8.243,-.094,.088),...signs.map(s=>rectangle(fence,s*3.108-.087,s*3.108+.087,.292,3.346))
    ]},
    {name:'Quarantainebroen',x:1244,z:-1593,omit:[],footprints:[
      office.p,hut.p,...picket,rectangle(jetty,32.642,32.752,-1.88,1.88)
    ]},
    {name:'Islands Batteri',x:1232,z:-1712,omit:[],
      footprints:cannon.map(f=>rectangle(f,-1.931,1.94,-1.384,1.384))}
  ],
  visits:[
    look('Esplanaden',[1076.171,-1298.373],[1146.646,-1320.087],3.572,
      'The city promenade follows the open glacis between Toldbodvejen and the citadel. In 1781 Wilhelm von Huth began planting trees on these military grounds.'),
    look('Kastelsbroen',[979.715,-1268.291],[959.858,-1425.019],4.471,
      'The approach from the city crossed a series of wet ditches and low outer works. The game combines the crossings into one long bridge to the King’s Gate.',height([979.715,-1268.291])),
    look('Ved Kastelsgraven',painter.point(1.289,.659),painter.point(-.47,-1.093),3.746,
      'At eye level, look over the student’s shoulder. The canvas shows Christen Købke’s view from the rampart towards Trekroner, painted around 1831–34. The student copying it here is imagined.',height(painter.point(1.289,.659))),
    look('Langelinies Bom',[1222.512,-1364.22],[1234.979,-1385.623],2.713,
      'The sea walk is military ground. In 1840 a civilian usually needed a paid pass to come here. The sentry and open barrier suggest that threshold.'),
    look('Den lange Linie',[1242.671,-1470.816],[1223.795,-1577.18],2.467,
      'Follow the bank between the sea and the moat. Walkers and riders came out here for the air, the shade of trees and the view of ships in the Sound.'),
    look('Quarantainebroen',[1228.611,-1604.478],[1252.478,-1590.721],2.192,
      'The 1839 plan marks a quarantine landing here. Walk to the flag at the end of the pier. The small buildings and fenced garden take their form from a later drawing.'),
    look('Paa Rheden',[1266.51,-1592.614],[1388.17,-1621.37],6.873,
      'Ships lie at anchor beyond the customs barrier. Boats connect their crews with the shore. The vessels under sail here are imagined.'),
    look('Pinnebergs Reduit',[1167.491,-1596.813],[1147.999,-1604.51],2.614,
      'Look across the lower road to a small work jutting into the moat. The 1841 plate marks a building here. Its keeper’s house and wood yard are reconstructed.'),
    look('Islands Batteri',[1219.874,-1731.776],[1234.129,-1714.142],2.024,
      'The bank bends around a battery looking out to sea. The timber platforms and number of guns are estimates.',height([1219.874,-1731.776])),
    look('Toldbodens Pynt',[1337.198,-1253.891],[1195.163,-1197.68],6.869,
      'From this narrow spur look south along the warehouses, then turn inland to find the start of Langelinie. The shoreline would shift with later infilling.'),
    look('Skibene i Sundet',[1247.1,-1570.13],[1373,-1597.74],.591,
      'Look past the flag on Quarantainebroen. The ships closer to shore ride at anchor while others cross the Sound. The hulls and rigs follow period views. Their names, numbers and movements that morning are unknown.')
  ],
  passages:[
    avenue,approach,east,west,ridge,westCrest,green,lower,strand,faceRoute,moor,coast,
    line([1225.144,-1592.3],[1235.61,-1592.3],[1248.42,-1592.3],[1281.92,-1592.3]),
    line([1225.144,-1592.3],[1175.13,-1592.171],[1159.511,-1596.783],[1141.727,-1603.663]),
    line([1212.529,-1738.201],[1221.546,-1731.685],[1225.63,-1704.441],[1218.56,-1688.348])
  ]
}
