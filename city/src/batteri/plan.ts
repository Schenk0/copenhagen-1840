import {foundations,type Wing} from '../courts'
import type {District,Site} from '../district'
import {look} from '../gates/site'
import type {P} from '../geometry'
import {pt} from '../toejhus/site'
import {alleys,backHouse,canopy,counting,council,depot,factory,frontStores,lerche,link,
  narrow,oven,palazzo,pans,porch,rear,red,salt,storm,sugar,white} from './site'

function yard(name:string,u:number,v:number,omit:number[],wings:Wing[],extra:P[][]=[]):Site{
  const [x,z]=pt(u,v)
  return {name,x,z,omit:omit.map(n=>'Strand:'+n),footprints:[...wings.flatMap(foundations),...extra]}
}

export const batteri:District={
  sites:[
    yard('Kancelliet',153,-5,[81],[porch,red,council]),
    yard('Storms Gaard',154,45,[80,79],[link,storm,...rear]),
    yard('Lerches Gaard',181,89,[78],[lerche,...palazzo],canopy),
    yard('Ved Børsgraven',228,136,[77,76,75,74],[salt,pans,white,counting],[depot.p,narrow.p,backHouse.p]),
    yard('Sukkerhuset',265,195,[73],[sugar,...factory],[oven.p]),
    yard('Uden for Proviantgaarden',189,182,[],frontStores)
  ],
  visits:[
    look('Den røde Bygning',pt(190,-23),pt(157,-7),9.846,
      'Twenty-three bays of the royal offices face the exchange. Peace and war share the great curved pediment. Go under it to reach the courtyard.'),
    look('Kancelligaarden',pt(126.9,-12),pt(150,6),6.282,
      'Here the long range bends round to meet the provision house. Clerks worked above vaulted archive rooms. The open arch towards the palace is an interpretation.'),
    look('Proviantgaden',pt(121.424,86.449),pt(118,62),5.23,
      'Small craft brought provisions to the arsenal basin. On Fridays the men of Holmen came for their rations. You can step through the gate to the water.'),
    look('Ved Rentekammeret',pt(138.28,48.95),pt(157,27.162),5.91,
      'A garden lay behind the house of the merchant Knud Storm. The high south windows of the council room once looked this way.'),
    look('Lerches Gaard',pt(191.223,99.372),pt(166,75),6.281,
      'A former princely house, now put to use by the administration. Follow the arch through the side wing to find a quiet patch of green.'),
    look('Palæets Have',pt(147.558,116.026),pt(145.497,101.218),2.855,
      'The garden and service yards behind the offices have been imagined within the outlines of the old plots. A gate to the south opens onto the harbour stores.'),
    look('Bag Børsen',pt(263.05,173.738),pt(218,101),4.583,
      'This narrow road stops at the water. The canal between it and the exchange is stagnant. Smaller craft find space against its timber walls.'),
    look('Sukkerhuset Phønix',pt(239.397,172.572),pt(244.761,187.899),4.11,
      'Sugar came here from Caribbean plantations worked by enslaved people. In the refinery hot syrup was poured into conical earthenware moulds.'),
    look('Havnegaarden',pt(194.826,185.413),pt(187.393,189.68),2.441,
      'Warehouses separate the yard from the harbour. There is still no public road running along this waterfront.'),
    look('Over Havnen',pt(233.426,216.612),[562,413],4.763,
      'Across the water a brig stands on the stocks. This view takes its cue from H. G. F. Holm’s painting of the yards across the harbour.'),
    look('Skuderne ved Bolværket',pt(163.857,202.667),pt(216,210.097),4.104,
      'Turn down the narrow strip between the warehouses and the water. The berths, crews and loads are staged for this June morning.')
  ],
  passages:alleys
}
