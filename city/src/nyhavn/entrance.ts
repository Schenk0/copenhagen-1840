import type {District} from '../district'
import {stop} from '../holmen/yard/plan'
import {address,mass,quay as g} from './fronts'
import {anne32,both,court32,mouth,shade32,side35,store32,wall32,wing32} from './mouth'
import {trunks,yardWalls} from './yardPlan'

export const entrance:District={
  sites:[
    {name:'Kvæsthusgade',x:872,z:-268,omit:mouth.map(h=>address(h.lot)),
      footprints:[...mouth.flatMap(mass),...mass(court32),wing32.p,anne32.p,store32.p,side35.p,
        ...trunks(shade32),...wall32.flatMap(yardWalls).map(h=>h.p)]},
    {name:'Suhrs Pakhus',x:929,z:-249,omit:[address(36),address(37)],footprints:[both.p]}
  ],
  visits:[
    stop('Suhrs Pakhus',g(406.612,4.611),g(380.577,9.814),6.998,
      'Merchant Ole Bernt Suhr and Captain Just Ludvigsen built a double warehouse here in 1805. They drew lots to divide it. Suhr got the half facing Nyhavn and Ludvigsen the half towards the customs house.')
  ],
  passages:[
    [g(301.466,5.795),g(326.427,5.41),g(349.278,5.657),g(362.114,5.41),g(404.431,5.798),g(405.614,18.471)],
    [g(362.114,5.41),g(362.747,18.34),g(361.961,34.459)],
    [g(305.21,5.74),g(305.236,12.45),g(305.282,22.741),g(305.711,36.377),g(305.684,45.712),
      g(306.874,50.407),g(313.37,51.249)]
  ]
}
