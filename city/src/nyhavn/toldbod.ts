import {house} from '../holmen/yard/plan'
import {quay as g,row} from './fronts'

// The old sailmaker's court fills part of no. 24. The recessed
// connector and the reshaped corner belong to the 1845 remodelling.
export const toldbod=[
  ...row(17,[
    [148.61,11.76,149.169,22.822],
    [158.12,11.82,158.629,23.932],
    [166.69,11.88,166.916,23.883],
    [176.21,11.93,176.37,23.833],
    [184.89,11.93,184.929,23.181],
    [194.34,11.89,194.411,22.698],
    [205.07,11.91,205.086,23.007],
    [213.96,11.78,213.892,22.04]
  ],{22:{portal:{x:1.829,w:2.923,spring:3.102,rise:1.134}},23:{side:3}}),
  ...row(24,[[220.751,11.799,220.629,21.417],[232.918,11.83,232.729,20.247]],{24:{side:3}})
]
export const sailLoft=house(g(220.517,18.417),g(214.084,18.727),3.326)

// The narrow entrance of no. 22 opens onto an L-shaped court with an
// old warehouse on the cross arm and a long range beside the stables.
export const gallery=house(g(198.543,33.011),g(198.494,22.841),3.746)
export const westStore=house(g(173.311,40.615),g(194.222,38.075),4.013)
export const longStore=house(g(194.553,66.236),g(192.451,44.067),3.719)
export const stables=house(g(209.138,64.346),g(194.681,66.192),4.263)
export const coach=house(g(203.182,43.04),g(204.881,62.567),4.003)
export const yardLimes=[g(184.174,41.873),g(199.852,49.172)]
export const precinct=[
  [g(194.55,22.875),g(194.565,33.364),g(168.101,36.788),g(169.035,44.889),
    g(188.246,42.984),g(190.917,71.996),g(210.218,69.417),g(206.14,32.221),
    g(204.842,32.221),g(204.789,23.136)]
]
