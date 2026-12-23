import type {P,V} from '../../geometry'
import {anchors,forge} from './grounds'
import {mintFlue} from './mintPlan'

// Source positions are the mouths of the two anchor-shop stacks, then
// three of the flues serving the row of heavy smiths' hearths.
export const forgeFlues:V[]=[
  anchors.f.pos(17.614,20.936,-18.445),
  anchors.f.pos(6.483,18.028,-5.117),
  ...[8.826,28.76,48.689].map(x=>forge.f.pos(x,11.178,-5.617))
]

export const ironworksFlues=[...forgeFlues,mintFlue]

// Timber travels along the smithy lane and returns below the captain's
// house. Stay out of the landing next to the crane at the west end.
export const shipyardCircuit:P[]=[
  [407.37,58.67],[416.88,56.52],[427.04,57.56],[439.08,60.71],
  [452.55,61.14],[467.86,58.55],[481.74,56.36],[494.28,53.79],
  [508.55,50.9],[520.92,48.71],[536.12,45.46],[551.78,42.57],
  [563.23,41.91],[571.34,46.17],[574.89,53.71],[574.25,63.02],
  [570.16,71.25],[561.08,80.34],[550.13,85.62],[536.55,89.77],
  [520.71,92.23],[505.64,94.08],[491.25,96.47],[478.14,100.51],
  [465.02,105.57],[449.29,108.98],[432.75,111.42],[416.43,111.31],
  [407.82,109.32],[401.86,104.72],[398.25,97.84],[395.62,85.42],
  [395.77,75.12],[399.65,66.1]
]
