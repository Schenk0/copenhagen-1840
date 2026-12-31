import {angleterre,hotel} from './rank'
import {harsdorff} from './harsdorff/plan'
import {study} from './study/plan'
import {comedy} from './theatre/plan'
import type {District} from '../district'
import {stop} from '../holmen/yard/plan'
import {at,fence,middle,offset,team,walk} from './site'

export const kongens:District={
  level:study.level,
  sites:[{name:'Hesten',x:middle[0],z:middle[1],omit:[],footprints:[fence]},angleterre,...comedy.sites,...study.sites,...harsdorff.sites],
  visits:[
    stop('Hesten',at(15.093,-6.333),at(.533,-.866),3.216,
      'Lamoureux’s statue of Christian V was cast in lead. As the metal sagged the twisted figure of Envy beneath the horse helped bear its weight. The four figures on the base represent the virtues of a king.'),
    stop('Schæfferhøj',team.point(4.874,-2.541),team.point(1.034,.112),1.542,
      'Heaps of paving stones lay here for years. Copenhageners nicknamed them Schæfferhøj after the mayor in charge. The work ended in 1840–41. This crew and its work on this particular morning are imagined.'),
    stop('Ved Hôtel d’Angleterre',hotel.point(-2.427,13.687),hotel.point(14.316,5.451),3.117,
      'In May 1828 four one-horse carriages went into service here. A visitor could hire one at the hotel. Across the square at the head of Nyhavn the carters waited for goods to carry.'),
    ...comedy.visits,...study.visits,...harsdorff.visits
  ],
  passages:[
    ...[-offset,offset].map(n=>[walk.point(-53,n),walk.point(52,n)]),
    [at(62,0),at(32,-2.564),at(8,0),at(8,-11),at(-8,-11),at(-8,0),at(-32,2.564),at(-51,4)],
    ...comedy.passages,...study.passages,...harsdorff.passages
  ]
}
