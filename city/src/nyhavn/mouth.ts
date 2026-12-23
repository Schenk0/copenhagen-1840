import {house} from '../holmen/yard/plan'
import {quay as g,row,type Front} from './fronts'

// The last sliver of the sunny row runs between the alchemist's neighbour
// and Kvæsthusgade, where a new corner house was built in the 1880s.
export const mouth=row(32,[
  [303.546,11.81,303.501,22.495],
  [316.27,11.83,316.914,22.737],
  [331.29,11.96,330.907,23.834],
  [338.62,12.00,338.246,23.237],
  [355.78,12.07,355.696,23.48]
],{
  32:{portal:{x:11.047,w:2.56,spring:3.076,rise:1.101}},
  35:{side:3}
})

// Gedde shows two courts on Larsen's projecting plot. The first is a
// narrow passage beside the side house. The second opens across the lot.
export const wing32:Front={lot:32,p:[
  g(311.742,22.823),g(311.881,38.841),g(317.087,38.864),g(316.926,22.862)
]}
export const court32=row(32,[
  [303.327,38.968,303.438,45.449],
  [317.117,38.932,317.165,45.376]
],{32:{portal:{x:11.433,w:3.015,spring:2.849,rise:.779}}})[0]
export const anne32=house(g(303.212,38.958),g(292.314,39.172),6.314)
export const store32=house(g(317.184,55.203),g(292.337,55.405),6.527)
export const side35=house(g(346.161,23.671),g(346.199,29.328),9.416)
export const wall32=[
  [g(303.411,22.654),g(303.251,30.119),g(291.414,30.916),g(292.237,62.199),g(317.407,62.026),
    g(317.344,29.644),g(330.671,29.641),g(345.993,29.378)]
]
export const shade32=[g(298.763,51.354),g(300.14,36.16)]

// The two owners divided a single double warehouse by lot in 1805.
// The short return in the shoreline marks the end of its canal front.
export const both=house(g(398.382,12.344),g(368.706,12.107),14.45)
