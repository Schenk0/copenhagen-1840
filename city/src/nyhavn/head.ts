import type {District} from '../district'
import {house,stop} from '../holmen/yard/plan'
import {address,mass,quay as g,row,type Front} from './fronts'
import {trunks,yardWalls} from './yardPlan'

// Jürgensen's wine shop and the low adjoining gateway shared the
// sharp corner of Nyhavn with Store Strandstræde.
export const wine=row(1,[
  [-16.641,11.459,-2.154,27.357],[-6.389,11.269,4.981,21.762]
],{1:{side:1}})[0]
export const gate:Front={lot:1,p:[
  g(-1.211,11.205),g(-6.389,11.269),g(-2.298,15.045),g(1.49,14.912)
]}
export const oldTown=[wine,...row(2,[
  [-1.211,11.205,5.97,20.964],
  [9.71,11.24,17.386,21.918],
  [21.48,11.28,27.279,21.663],
  [32.2,11.39,35.516,21.148],
  [40.43,11.49,40.804,21.44],
  [50.71,11.54,52.875,21.486],
  [58.94,11.59,58.867,20.887],
  [66.09,11.53,66.174,21.271],
  [76.76,11.46,78.316,19.103]
],{6:{portal:{x:1.817,w:2.732,spring:3.102,rise:1.042}},9:{side:3}})]
export const annex:Front={lot:9,p:[
  g(79.1,23.155),g(78.316,19.103),g(66.174,21.271),g(66.241,23.626)
]}

// The sugar works ran behind three smaller houses on the same quay.
// Gedde shows the store at an angle and a second wing set back from it.
export const steward=house(g(45.65,33.619),g(45.52,21.589),4.131)
export const backWing=house(g(49.833,45.149),g(42.4,35.768),3.761)
export const warehouse6=house(g(54.018,26.236),g(62.378,44.632),7.214)
export const ovens=house(g(62.007,44.964),g(46.183,56.963),4.215)
export const shade6=[g(45.774,48.26)]
export const walls6=[
  [g(45.554,33.843),g(42.146,35.567)],
  [g(46.759,47.544),g(43.91,48.253),g(46.141,50.252),g(41.614,53.174),g(45.929,57.854)],
  [g(52.929,21.761),g(53.93,26.041),g(59.15,23.667),g(59.34,21.177)]
]

export const head:District={
  sites:[
    {name:'Store Strandstræde',x:591,z:-376,omit:oldTown.map(h=>address(h.lot)),
      footprints:[...oldTown.flatMap(mass),gate.p,annex.p,steward.p,backWing.p,warehouse6.p,ovens.p,
        ...trunks(shade6),...walls6.flatMap(yardWalls).map(h=>h.p)]}
  ],
  visits:[
    stop('Sukkerraffinaderiet',g(54.816,4.259),g(46.316,11.498),3.788,
      'The figure above the gate holds a sugarloaf and a clay mould. Ludvig Ferdinand Rømer invested money from the trade in enslaved people in this refinery. The 1840 census lists sugar master Johan Thomsen in grocer Harboe’s household.')
  ],
  passages:[
    [g(-3.52,-15.46),g(-7.74,-.071),g(-17.912,8.981),g(-20.202,12.144),g(-12.848,21.057),g(-1.907,32.51)],
    [g(54.816,4.259),g(48.961,6.347),g(48.89,11.63),g(50.753,21.449),g(51.307,30.246),g(54.323,38.379),g(53.767,44.272)]
  ]
}
