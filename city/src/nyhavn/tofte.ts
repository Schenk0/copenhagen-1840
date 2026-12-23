import type {District} from '../district'
import {address,mass,quay as g} from './fronts'
import {boundary25,boundary27,kirketerp,loft27,short27,stores25,courtTree,wing25,yard27} from './kirketerp'
import {trunks,yardWalls} from './yardPlan'

export const tofte:District={
  sites:[
    {name:'Madam Toftes Gård',x:823,z:-298,omit:kirketerp.map(h=>address(h.lot)),
      footprints:[...kirketerp.flatMap(mass),wing25.p,stores25.p,short27.p,loft27.p,
        ...trunks([...courtTree,...yard27]),...[...boundary25,...boundary27].flatMap(yardWalls).map(h=>h.p)]}
  ],
  visits:[],
  passages:[
    [g(238.71,6.661),g(246.394,5.384),g(272.362,5.259),g(301.466,5.795)],
    [g(257.33,5.461),g(257.343,12.254),g(257.951,24.196),g(256.226,31.346)],
    [g(276.43,5.33),g(276.633,12.571),g(277.006,23.467),g(274.74,30.456),
      g(274.42,39.771),g(274.591,51.952),g(282.19,52.396)]
  ]
}
