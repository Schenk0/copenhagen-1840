import {foundations} from '../courts'
import type {District} from '../district'
import {box} from '../faelled/site'
import {look} from '../gates/site'
import {path} from '../vestre/site'
import {approach,at,close,frontage,helper,mare,plate,reading,yard} from './site'

export const listing={face:plate,x:0,n:.105,y:.024}
export const rodhoppe:District={
  sites:[{
    name:'Vesterbro Nr. 73',x:yard.x,z:yard.z,omit:[],
    footprints:[
      ...frontage.flatMap(foundations),box(plate,0,0,.252,.24),
      box(mare,.145,0,2.648,.992),box(mare,1.243,-.603,.594,.501)
    ]
  }],
  visits:[
    look('Vesterbro Nr. 73',approach,at(.619,1.521),2.289,
      'The number in this morning’s paper belongs to a plot on the south side of the road. Look for the wooden post. The arch and the buildings around it are imagined from a plan of 1841.'),
    look('Gaardskarlen',helper,mare.point(1.397,-.337),1.267,
      '“Anvises af Gaardskarlen.” The yard man will show the mare. Here he steadies a wooden measure while she takes a mouthful of oats.'),
    look('Den røde Hoppe',close,mare.point(1.536,.029),1.289,
      'A five-year-old chestnut mare for sale. Watch her ears when she looks up. The notice gives her age and colour but leaves us guessing about her markings.'),
    look('Opslaget ved Hestebommen',reading,plate.point(.526,.105),1.52,
      'Read the two lines about the mare in the left column. A little above her is a different mare, also five years old. The chestnut is offered without a price.')
  ],
  passages:[
    [...path([128,-5],[190,-9],[246,-11],[308,-16]),at(-17,-9.6),approach,reading,helper,close],
    [close,at(2.34,-5.121),at(2.278,1.871),at(2.273,10.461),at(1.635,14.58),at(-7.713,15.873)]
  ]
}
