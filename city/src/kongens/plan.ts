import {angleterre,hotel} from './rank'
import {harsdorff} from './harsdorff/plan'
import {study} from './study/plan'
import {comedy} from './theatre/plan'
import type {District} from '../district'
import {stop} from '../holmen/yard/plan'
import {at,crown,fence,grade,horse,middle,offset,team,walk} from './site'

const statueView=at(15.093,-6.333)

export const kongens:District={
  level:(p,y)=>grade(p)||study.level?.(p,y),
  sites:[{name:'Hesten',x:middle[0],z:middle[1],omit:[],footprints:[fence]},angleterre,...comedy.sites,...study.sites,...harsdorff.sites],
  visits:[
    stop('Hesten',statueView,at(.533,-.866),3.216+crown-grade(statueView),
      'Lamoureux’s statue of Christian V was cast in lead. As the metal sagged the twisted figure of Envy beneath the horse helped bear its weight. The four figures on the base represent the virtues of a king.'),
    stop('Ved Jernkæderne',horse.point(-11.519,-4.975),horse.point(-8.118,-.874),1.009,
      'A reader in April 1835 often saw boys playing between the grille and the posts, by day and in the evening. They swung on the iron chains. One on the north side had come loose. We picture a quieter game here five years later.'),
    stop('Schæfferhøj',team.point(4.874,-2.541),team.point(1.034,.112),1.542,
      'In dry weather, blowing sand drove neighbours to close their windows. The raised ground and the heaps of stone earned the name Schæfferhøj, after the mayor. The paving was completed in 1840–41. The crews and the height of the rise are imagined.'),
    stop('Ved Hôtel d’Angleterre',hotel.point(-2.427,13.687),hotel.point(14.316,5.451),3.117,
      'Four one-horse cabs stood outside the hotel in 1828. By now half the rank has moved across the square. Today’s Berlingske announces extra stabling here for members of the horse breeding society, starting on 16 June.'),
    stop('Ved Nyhavns Sandkiste',at(62.272,29.65),at(69.7,38.94),1.492,
      'A cab for a passenger, a cart for a load. In January 1839 the cabmen’s chairman, Chr. Holst, told readers of Adresse-Avisen where to find the new rank. The cabs were to stand in front of the carters at the head of Nyhavn.'),
    ...comedy.visits,...study.visits,...harsdorff.visits
  ],
  passages:[
    ...[-offset,offset].map(n=>[walk.point(-53,n),walk.point(52,n)]),
    [at(62,0),at(32,-2.564),at(12,0),at(12,-13),at(-12,-13),at(-12,0),at(-32,2.564),at(-51,4)],
    ...comedy.passages,...study.passages,...harsdorff.passages
  ]
}
