import type {District} from '../district'
import {look} from '../gates/site'
import {scaleAt,weighing} from './signals'

export const torvekod:District={
  sites:[],
  visits:[
    look('Slagterne paa Nytorv',weighing.point(-1.642,3.874),scaleAt,1.264,
      'On Wednesdays and Saturdays the butchers drive in from Vesterbro. At this hour, households get first choice of the pork. Dealers must wait until ten to buy for resale. The weighing and the positions of the carts are imagined.')
  ],
  passages:[]
}
