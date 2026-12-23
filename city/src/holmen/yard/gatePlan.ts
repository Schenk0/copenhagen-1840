import type {District} from '../../district'
import {along,type P} from '../../geometry'
import {house,rectangle,stop} from './plan'

// Øster 266. Enter opposite Holmensgade, then turn past the guardhouse
// to take the bridge. The gate on the far bank closed at the morning roll.
export const frontage=along([332.71,44.95],[409.37,-10.04])
const g=frontage.point
export const gate=44.32
export const archive=house(g(.72,.02),g(16.22,.02),8.56)
export const stable=house(g(91.68,-4.87),g(47.78,-4.87),4.49)
export const guard=house([354.89,50.74],[377.83,56.12],13.41)
export const sideReturn=house(guard.f.point(13.13,-13.41),guard.f.point(18.47,-13.41),3.29)
export const walls=[[16.22,gate-2.34],[gate+2.34,94.34]]
export const drawbridge=along([381.14,56.27],[393.65,59.21])
export const inspector=house(drawbridge.point(17.021,3.83),drawbridge.point(13.127,3.83),3.33)
export const belfry=drawbridge.point(18.47,11.02)
export const entryTrees:P[]=[g(20.3,-7.77),g(28.6,-7.38),g(33.62,-12.66),g(30.03,-19.77),[405.1,43.97],[410.31,36.93],[415.98,29.88]]
const approach=g(gate-5.826,12.681)
const forecourt=g(43.27,-16.88)
export const entrance:District={
  sites:[{
    name:'Holmens Hovedvagt',x:364.2,z:33.7,omit:['Øster:266'],
    footprints:[archive.p,stable.p,guard.p,sideReturn.p,
      inspector.p,rectangle(drawbridge,17.119,19.821,9.592,12.443),
      ...[-1,1].map(s=>rectangle(drawbridge,12.991,15.731,s*2.735-.143,s*2.735+.143)),
      ...walls.map(([l,r])=>rectangle(frontage,l,r,.38,-.38)),
      ...[-1,1].map(s=>rectangle(frontage,gate+s*2.38-.12,gate+s*2.38+.12,-.33,-2.61)),
      ...entryTrees.map(([x,z]):P[]=>[[x-.22,z],[x,z-.22],[x+.22,z],[x,z+.22]])
    ]
  }],
  visits:[stop('Kongeligt Værft',approach,g(gate+.862,-.77),3.29,
    'The gate opposite Holmensgade led to the naval guardhouse. A bell signalled the start of the working day. In summer the gate closed on the last stroke at five. The walk gives you access to the yard beyond the bridge.')],
  passages:[
    [g(-2.51,7.92),approach,g(gate,-4.5),forecourt,drawbridge.point(-3,0),drawbridge.point(17.88,.18)],
    [forecourt,g(23.8,-13.27),g(8,-10.47)],
    [forecourt,g(69,-8.22),g(86.7,-6.61)]
  ]
}
