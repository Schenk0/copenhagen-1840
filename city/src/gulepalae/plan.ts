import {type Wing,foundations} from '../courts'
import type {District} from '../district'
import {look} from '../gates/site'
import {type P,along} from '../geometry'
import {house,rectangle} from '../holmen/yard/plan'

// Lot 123 runs from Amaliegade to Toldbodgade. The coach house to
// the north belongs to Schack's Palace and had no opening here in 1840.
export const home=house([833.618,-641.544],[842.8,-663.9],13.29)
export const {f,w}=home
export const centre=w/2,span=2.971
export const at=(u:number,d:number)=>f.point(u,-d)
export const yard=(...points:P[])=>points.map(([u,d])=>at(u,d))
export const front:Wing={p:home.p,gate:[centre,centre,span]}
const far=81.32
export const lodge=house(at(25.136,far),at(.064,far),7.91)
export const service:Wing={p:lodge.p,gate:[lodge.w*.5,lodge.w*.5,3.291]}
export const divide=[[home.depth,42.38],[45.62,far-lodge.depth]]
export const carriage=along(at(4.62,21.39),at(4.22,17.42))
export const curbs=[31.76,56.21]
const posts=curbs.flatMap(d=>[centre-2.118,centre+2.118].map(x=>
  rectangle(f,x-.357,x+.357,-d-.357,-d+.357)))
export const planting:P[]=[
  [2.77,27.57],[21.4,27.93],[2.43,36.98],[21.65,37.36],
  [2.37,50.73],[21.67,50.43],[3.62,59.15],[21.92,62.12]
]
export const limes=planting.map(([x,d],i)=>({
  at:at(x,d),scale:.79+.117*(i%3),height:1.04+.067*(i%4)
}))
export const gule:District={
  sites:[{
    name:'Amaliegade 123',x:at(centre,7)[0],z:at(centre,7)[1],
    omit:['Sankt Annæ Øster:123'],
    footprints:[...foundations(front),...foundations(service),...posts,
      ...divide.map(([a,b])=>rectangle(f,.073,.337,-a,-b)),
      rectangle(carriage,-1.89,2.4,-.997,.997)]
  }],
  visits:[
    look('Amaliegade 123',at(2.013,-18.669),at(centre,0),7.073,
      'The Yellow Palace is still grey. Its yellow paint probably dates to 1842. Frederik Bargum ran his Danish Guinea Company from this house. It traded in enslaved people. Prince Christian of Glücksburg now lives behind the nine bays.'),
    look('Bag Prinsens Palæ',at(centre+1.228,48.76),at(centre,home.depth),4.724,
      'Look back through the limes to the carriage arch. The coach house on the right belonged to the palace next door. The passage through its wall came in 1853. The garden, the rear building and access to the adjoining yards are imagined.')
  ],
  passages:[
    yard([centre,-8.19],[centre,15],[centre,44],[centre,59],[lodge.w*.5+.064,67],[lodge.w*.5+.064,87]),
    yard([centre,44],[.21,44],[-1.411,44])
  ]
}
