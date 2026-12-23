import type {District} from '../district'
import * as lodgingStair from './lodging/climb'
import {academyLevel,academyLimit,academyBlocked,academyFlight} from './academy/walk'
import {stop} from '../holmen/yard/plan'
import {head,shade6} from './head'
import {quiet,gardenTrees} from './quiet'
import {academy} from './academy/plan'
import {botanical} from './garden/plan'
import {entrance} from './entrance'
import {shade32} from './mouth'
import {tofte} from './tofte'
import {courtTree,yard27} from './kirketerp'
import {cross} from './cross'
import {yardLimes} from './toldbod'
import {address,mass,quay} from './fronts'
import {backHouse,boundary,lille,lodging,orchard,shed,sideHouse,store} from './lille'
import {trunks,yardWalls} from './yardPlan'

const g=quay
export const nyhavnTrees=[...shade6,...gardenTrees,...orchard,...yardLimes,...courtTree,...yard27,...shade32]

export const nyhavn:District={
  level:(p,y)=>academyLevel(p,y)??lodgingStair.level(p,y),
  flight:(p,y)=>academyFlight(p,y)??lodgingStair.flight(p,y),
  limit:(p,y,pad)=>academyLimit(p,y,pad)??lodgingStair.limit(p,y,pad),
  blocked:(p,y)=>academyBlocked(p,y)??lodgingStair.blocked(p,y),
  sites:[
    ...head.sites,...quiet.sites,...botanical.sites,...academy.sites,
    {name:'Lille Strandstræde',x:668,z:-351,omit:lille.map(h=>address(h.lot)),
      footprints:[...lille.flatMap(mass),lodging.p,sideHouse.p,backHouse.p,
        shed.p,store.p,...trunks(orchard),...yardWalls(boundary).map(e=>e.p)]},
    ...cross.sites,...tofte.sites,...entrance.sites
  ],
  visits:[
    stop('Nyhavn',g(101.34,-31.844),g(101.31,11.44),6.745,
      'The house just beyond the corner of Lille Strandstræde was number 11 in 1840. The February census lists a master shoemaker and his workers on the ground floor. Two sailors lodged with the tavern keeper below.'),
    stop('Sejlmagerens gård',g(215.011,3.519),g(219.988,12.351),3.012,
      'Master sailmaker Rasmus Holm lived at Nyhavn 24 on the corner of Toldbodgade. The 1840 census lists four apprentices in his household, the youngest just sixteen. The drying sail is imagined.'),
    stop('Madam Toftes Gård',g(273.283,44.206),g(276.211,55.377),5.067,
      'Behind Nyhavn 27 stood two timber-framed warehouses. The 1840 census lists grocer Erich Nisson and his family on the second floor of the street house. The scene at the loading hatch is imagined.'),
    ...entrance.visits,...head.visits,...quiet.visits,...botanical.visits,...academy.visits
  ],
  passages:[
    [g(-3.52,-15.46),g(-4.916,-8.544),g(-4.819,1.21),g(4.151,5.447),g(83.397,5.845),g(115.937,5.374),g(149.86,5.229)],
    [g(-3.52,-15.46),g(-3.235,-32.513),g(4.773,-36.873),g(91.445,-36.493),g(101.34,-31.844)],
    [g(83.397,5.845),g(82.167,15.46),g(87.071,36.071)],
    [g(149.86,5.229),g(147.052,9.546),g(147.654,23.314),g(148.01,30.387),g(149.406,35.693),g(149.142,43.378)],
    ...cross.passages,...tofte.passages,...entrance.passages,...head.passages,...quiet.passages,...botanical.passages,...academy.passages
  ]
}
