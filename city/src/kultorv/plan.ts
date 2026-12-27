import type {District} from '../district'
import {look} from '../gates/site'
import {at,bargain,bridle,close,measure,overview,through,turf} from './site'

export const kultorv:District={
  sites:[],
  visits:[
    look('Kultorvet',overview,at(-3.391,-1.462),1.354,
      'The road from Nørreport opens into a market for fuel. Charcoal burners have brought their loads down from North Zealand to sell to households and craftsmen. Peat carts share the pitch.'),
    look('Ved Bidslet',bridle,at(3.807,-.014),1.212,
      'The journey in with a full load was a slow one. On the way home, the charcoal burners had a reputation for racing their empty carts. Here we imagine a boy making friends with a horse.'),
    look('En Skjæppe Trækul',close,measure.point(-1.187,-.557),1.168,
      'Watch the burner turn the measure over the sack. Burners selling their own charcoal used the grain measure. A skæppe held about seventeen litres, with a heap of charcoal above the rim.'),
    look('Tørvebønderne',bargain,turf.point(-2.114,-1.72),1.093,
      'The brown slabs are turf cut from a bog and dried for fuel. Bernhard Olsen, who grew up nearby, remembered how insistently the peat farmers pressed passers-by to buy a load. The people and these particular sales are imagined.')
  ],
  passages:[through]
}
