import type {District} from '../district'
import {house,stop} from '../holmen/yard/plan'
import {address,mass,quay as g,row,type Front} from './fronts'
import {west,east,front280,lobby,floor,point} from './lodging/site'
import {trunks,yardWalls} from './yardPlan'

// On the shady bank the right side of a doorway, seen from the water,
// points towards Kongens Nytorv. The old numbering still runs east.
export const gardenRow=[
  ...row(273,[
    [111.61,-45.33,111.567,-56.203],
    [120.89,-45.34,120.874,-56.215],
    [130.11,-45.34,130.109,-56.219],
    [141.14,-45.32,141.197,-56.269],
    [153.21,-45.31,153.186,-56.196],
    [166.45,-45.3,166.533,-56.256],
    [176.93,-45.29,177.332,-56.364],
    west
  ],{
    273:{side:3},
    277:{portal:{x:1.817,w:2.901,spring:3.196,rise:1.206}},
    278:{portal:{x:8.711,w:2.773,spring:3.037,rise:1.121}}
  }),
  front280,
  ...row(282,[
    east,
    [223.12,-45.24,222.922,-56.362],
    [233.28,-45.23,233.305,-56.389]
  ],{283:{side:1}})
]

// The warehouses at 277 and 278 are now one site. Their property line
// here follows the plan before the 1904 merger.
export const ravenStore=house(g(153.421,-78.227),g(166.417,-78.265),8.712)
export const eastStore=house(g(166.701,-79.514),g(177.197,-79.619),7.933)
export const westWing=house(g(162.176,-77.978),g(162.163,-56.453),4.115)
export const eastWing=house(g(170.666,-56.57),g(170.65,-79.305),3.817)
export const gardenWing:Front={lot:281,p:[
  g(202.092,-81.213),g(202.086,-56.56),g(206.585,-56.568),g(206.489,-81.219)
]}
export const side280=house(g(193.007,-64.226),g(193.089,-78.328),3.671)
export const washHouse=house(g(189.341,-81.774),g(198.095,-81.801),5.528)
export const return283:Front={lot:283,p:[
  g(233.305,-56.389),g(233.306,-66.933),g(225.146,-66.978),g(225.253,-56.401)
]}
export const gardenTrees=[g(160.524,-70.448),g(172.014,-64.813),g(195.541,-77.819),g(200.959,-84.477)]
export const partition=[
  [g(153.346,-56.373),g(153.505,-78.166)],
  [g(166.633,-56.428),g(166.584,-78.146)],
  [g(177.358,-56.612),g(177.335,-79.476)],
  [g(188.973,-56.594),g(189.085,-87.775),g(206.655,-87.718),g(206.612,-81.405)]
]
export const quiet:District={
  sites:[
    {name:'Charlottenborgsiden',x:700,z:-269,
      omit:[...gardenRow.map(h=>address(h.lot)),address(281)],
      footprints:[...gardenRow.flatMap(h=>h===front280?lobby():mass(h)),ravenStore.p,eastStore.p,westWing.p,eastWing.p,
        gardenWing.p,side280.p,washHouse.p,return283.p,...trunks(gardenTrees),
        ...partition.flatMap(yardWalls).map(h=>h.p)]}
  ],
  visits:[
    stop('Andersens gamle logi',g(211.631,-34.727),g(195.184,-45.317),6.937,
      'Hans Christian Andersen wrote his first fairy tales upstairs in the red house with two gables. He moved out in 1838. Go through the open arch and look left for green doors in the yard. Climb two floors and turn right into the bedchamber.'),
    {...stop('Ved vinduet i Nyhavn',point(2.582,1.132),point(2.151,-18.483),-.356,
      'Andersen’s landlady Karen Sophie Larsen and her family still lived on this floor in 1840. We do not know who used his two rooms after he left in 1838. The furnishings follow his letter of 1835. Try eye level for a view across the harbour.'),height:floor}
  ],
  passages:[
    [g(101.34,-31.844),g(110.322,-37.003),g(141.911,-37.43),g(155.033,-37.421),
      g(175.644,-37.412),g(193.314,-33.275),g(207.341,-37.864),g(211.631,-34.727),g(238.261,-37.967),g(239.955,-58.327)],
    [g(155.033,-37.421),g(155.013,-56.541),g(158.043,-60.716),g(158.212,-69.267)],
    [g(175.644,-37.412),g(175.611,-56.339),g(174.097,-60.193),g(174.314,-71.381)],
    [g(193.314,-33.275),g(190.772,-45.21),g(190.824,-56.451),g(194.661,-60.236),
      g(197.539,-67.793),g(197.981,-76.331),g(200.114,-82.441)]
  ]
}
