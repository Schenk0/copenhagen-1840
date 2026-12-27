import type {District} from '../district'
import {arsenal,footprint,mark,path} from '../fladen/site'
import {look} from '../gates/site'
import {along} from '../geometry'
import {at,parade} from '../orlog/site'

// The last straight reach of the southern revetment before the corner.
// Positive n is dry land. The dredger and its mud boat lie clear of it.
export const bank=at(along([1363.81,-68.18],[1413.47,-38.47]),29,0)
export const hull=at(bank,-.658,-5.921)
export const lighter=at(hull,10.971,-2.241,Math.PI/2)
export const bench=at(bank,4.963,13.957,-.193)
export const ties=[-12.324,14.612]

const view=bank.point(-12.31,11.754)
const team=bank.point(-4.818,1.274)
const stern=bank.point(10.937,1.451)
export const arsenalstrand:District={
  sites:[
    mark('Søbaggen',hull,...ties.map(x=>footprint(bank,.472,.464,x,.219))),
    mark('Skovlene',bench,footprint(bench,4.172,1.438))
  ],
  visits:[
    look('Søbaggen',view,hull.point(-.967,.017),1.513,
      'Look under the low roof of the boat. Horses helped to keep the naval anchorage deep enough for ships. This working dredger is imagined here from an older Nyholm design.'),
    look('Heste paa Vandet',team,hull.point(-2.863,.736),1.021,
      'Watch one horse make a full turn around the post. Its harness pulls a wooden arm, turning a shaft below deck. At the stern, a chain brings up mud from the bottom.'),
    look('Ved Mudderprammen',stern,hull.point(7.029,-.577),1.351,
      'The ground under your feet was made with mud from the harbour. Watch the lighterman rake the fresh load away from the chute. Across the channel lies the old Bodenhoffs Plads, sold to Hambro & Søn in 1832.')
  ],
  passages:[
    [arsenal.point(11.873,-3.27),...path(bank,[-104.2,3.8],[-102.6,1.6],[-89,4.173],[-84,5.62],[-69,5.646],[-41,9.21]),view,team,stern],
    [stern,...path(bank,[12.8,9.4],[8.2,22.56],[-7.73,33.65],[-29.5,72.19]),parade(9,65)]
  ]
}
