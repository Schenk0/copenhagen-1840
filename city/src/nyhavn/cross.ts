import type {District} from '../district'
import {address,mass,quay as g} from './fronts'
import {coach,gallery,longStore,precinct,sailLoft,stables,toldbod,westStore,yardLimes} from './toldbod'
import {trunks,yardWalls} from './yardPlan'

export const cross:District={
  sites:[
    {name:'Toldbodgade',x:751,z:-326,omit:toldbod.map(h=>address(h.lot)),
      footprints:[...toldbod.flatMap(mass),sailLoft.p,gallery.p,westStore.p,longStore.p,stables.p,coach.p,
        ...trunks(yardLimes),...precinct.flatMap(yardWalls).map(h=>h.p)]}
  ],
  visits:[],
  passages:[
    [g(149.86,5.229),g(192.531,5.516),g(232.681,5.411),g(238.71,6.661),g(238.977,43.219)],
    [g(202.873,5.447),g(203.195,12.541),g(203.228,23.402),g(201.529,32.613),g(198.717,39.562),
      g(196.87,43.774),g(197.205,49.854),g(199.022,60.737)],
    [g(198.717,39.562),g(192.751,39.343),g(184.987,40.459),g(173.21,42.397)]
  ]
}
