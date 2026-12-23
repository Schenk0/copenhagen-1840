import {house} from '../holmen/yard/plan'
import {quay as g,row} from './fronts'

// The corner house predates both nineteenth-century heightenings.
// Its gable faced the cross street. The entrance was at the far right.
export const kirketerp=row(25,[
  [245.14,11.92,245.163,25.011],
  [258.92,11.82,259.591,23.681],
  [265.82,11.84,266.493,23.129],
  [278.22,11.87,278.623,23.292],
  [284.55,11.94,284.914,22.657],
  [290.75,11.83,290.782,22.341],
  [297.17,11.82,297.177,22.379],
  [303.546,11.81,303.501,22.495]
],{
  25:{side:1,portal:{x:1.591,w:2.527,spring:3.127,rise:.843}},
  27:{portal:{x:1.539,w:2.466,spring:3.006,rise:.512}}
})
export const wing25=house(g(245.217,25.178),g(245.213,38.621),7.813)
export const stores25=house(g(265.783,32.923),g(254.025,34.503),3.398)
export const courtTree=[g(263.173,30.446)]
export const boundary25=[
  [g(259.672,23.809),g(259.894,28.829),g(266.411,28.426),g(266.407,36.663),g(253.156,38.421)]
]

// Two timber framed storehouses behind Madame Tofte's house.
export const short27=house(g(271.443,38.844),g(271.188,23.611),4.065)
export const loft27=house(g(283.771,55.256),g(268.549,55.758),5.973)
export const yard27=[g(277.827,45.707)]
export const boundary27=[
  [g(266.701,23.342),g(267.632,62.119),g(285.804,61.93),g(284.929,35.067),
    g(278.78,35.131),g(278.366,23.411)]
]
