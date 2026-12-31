import {angleterre,hotel} from './rank'
import {harsdorff} from './harsdorff/plan'
import {study} from './study/plan'
import {comedy} from './theatre/plan'
import type {District} from '../district'
import {stop} from '../holmen/yard/plan'
import {at,crown,fence,grade,middle,offset,team,walk} from './site'

const statueView=at(15.093,-6.333)

export const kongens:District={
  level:(p,y)=>grade(p)||study.level?.(p,y),
  sites:[{name:'Hesten',x:middle[0],z:middle[1],omit:[],footprints:[fence]},angleterre,...comedy.sites,...study.sites,...harsdorff.sites],
  visits:[
    stop('Hesten',statueView,at(.533,-.866),3.216+crown-grade(statueView),
      'Lamoureux’s statue of Christian V was cast in lead. As the metal sagged the twisted figure of Envy beneath the horse helped bear its weight. The four figures on the base represent the virtues of a king.'),
    stop('Schæfferhøj',team.point(4.874,-2.541),team.point(1.034,.112),1.542,
      'In dry weather, blowing sand drove neighbours to close their windows. The raised ground and the heaps of stone earned the name Schæfferhøj, after the mayor. The paving was completed in 1840–41. The crews and the height of the rise are imagined.'),
    stop('Ved Hôtel d’Angleterre',hotel.point(-2.427,13.687),hotel.point(14.316,5.451),3.117,
      'In May 1828 four one-horse carriages went into service here. A visitor could hire one at the hotel. Across the square at the head of Nyhavn the carters waited for goods to carry.'),
    ...comedy.visits,...study.visits,...harsdorff.visits
  ],
  passages:[
    ...[-offset,offset].map(n=>[walk.point(-53,n),walk.point(52,n)]),
    [at(62,0),at(32,-2.564),at(12,0),at(12,-13),at(-12,-13),at(-12,0),at(-32,2.564),at(-51,4)],
    ...comedy.passages,...study.passages,...harsdorff.passages
  ]
}
