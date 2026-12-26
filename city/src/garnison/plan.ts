import type {District} from '../district'
import {look} from '../gates/site'
import {rectangle} from '../holmen/yard/plan'
import {type P} from '../geometry'
import {blocked,chapelWalls,churchLevel,cross,deck,displays,flight,hall,hallWalls,islands,limit,nave,naveBenches,pedestals,pt,route,stairEdges} from './site'

import {estates,outlooks,passages} from './courts'

const cp=nave.point,mp=hall.point
const devotions=[
  rectangle(nave,30.523,32.043,2.273,3.54),
  rectangle(nave,29.383,31.228,-3.963,-2.116),
  ...[-1,1].flatMap(s=>[
    rectangle(nave,3.59,4.417,s*2.9,s*3.788),
    rectangle(nave,35.136,37.14,s*.852,s*2.316)
  ])
]

export const garnison:District={
  sites:[...estates,
    {name:'Garnisons Kirke',x:nave.x,z:nave.z,omit:['Sankt Annæ Øster:108'],
      footprints:[...chapelWalls,...naveBenches,...stairEdges,...devotions]},
    {name:'Det Kongelige Konstmuseum',x:hall.x,z:hall.z,omit:[],
      footprints:[...hallWalls,...islands,...pedestals,...displays]}
  ],
  visits:[...outlooks,
    look('Garnisons Kirke',pt(-287.54,146.271),cp(18.34,6.677),12.509,
      'The garrison has worshipped here since 1706. The lower lantern, clock and walls painted stone grey recall the church before its Victorian rebuilding. Enter from the square beneath the middle window.'),
    look('Kirkeskibet',cp(5.971,-.164),cp(33.212,.339),5.769,
      'A straight aisle is a novelty here. Only five years ago the old block of seats in the middle was taken out for good. Beyond the brass chandeliers stands the black marble altar.'),
    look('Pulpituret',cp(18.013,4.953),cp(28.791,-1.318),4.592,
      'Two pearl-grey tiers give the soldiers a view above the pews. Walk towards the organ to find the stairs down. The upper tier and organ loft remain closed.',deck),
    look('Det Kongelige Konstmuseum',mp(22.017,.043),mp(-2.268,1.224),2.671,
      'Visitors could arrange a showing at number 274 in Dronningens Tværgade. Here the Royal Art Museum kept many treasures of the old royal cabinet. The paintings had gone to Christiansborg.'),
    look('Kunstkammeret',mp(-5.777,-.619),mp(-2.743,3.177),1.489,
      'Thomsen took charge in 1839. The task was to bring order to a collection of very different things. These imagined cases put antiquities, metalwork and instruments within a few steps of each other.'),
  ],
  passages:[...passages,
    [pt(-292.171,107.864),cp(cross,16.763),cp(cross,12.41),cp(cross,0),cp(cross,-11.416),cp(cross,-18.874)],
    [cp(-7.431,0),cp(3,0),cp(11,0),cp(cross,0),cp(34,0),cp(36.241,0)],
    [cp(2.31,0),cp(2.313,5.336),cp(4.171,5.336),cp(8.756,5.336)],
    [mp(26.77,0),mp(0,0),mp(-26.884,0)]
  ],
  level:churchLevel,flight,limit,blocked
}
