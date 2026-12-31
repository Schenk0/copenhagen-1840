import type {Wing} from '../courts'
import {along,dist,type P} from '../geometry'
import type {Profile} from '../nytorv/houses'

export const centre:P=[-226.1,-576]
// Rosenborg 204 spanned two blocks. Only the Åbenrå house stood across the new route.
export const aabenraaSeed=183
export const former=[196,197,198,199,206,207].map(n=>'Rosenborg:'+n)

// Extent of the redivision, including the cut through to Kultorvet.
// Keep the domestic courts behind the *other* houses on the same block.
export const replanned:P[]=[
  [-298,-584],[-281,-599],[-270,-596],[-265,-611],[-234,-616],[-217,-617],[-209,-611],
  [-194,-605],[-185,-586],[-166,-569],[-176,-542],[-180,-519],[-190,-516],[-199,-531],[-245,-534],
  [-258,-548],[-284,-553],[-291,-564]
]

type Front=Wing & {bays:number;floors:number;shade:number; style?:Partial<Profile>}
const carriageHouse:Front={p:[[-249.3,-565.58],[-243.69,-552.16],[-255.76,-548.25],[-261.37,-560.45]],
    bays:6,floors:3,shade:0xc29877,style:{basementDoor:4,paint:0x793f2c}}
export const woodHouse:Front={p:[[-197.07,-554.69],[-200.91,-578.95],[-190.6,-580.43],[-186.75,-562.3]],
    bays:11,floors:4,shade:0xe7d9bb,style:{return:5,formal:true,gate:{spring:2.584,rise:.697,paint:0x44503c}}}
const [a,b,c,d]=woodHouse.p
// The February advert directs customers across the yard. Keep a through
// passage centred on the middle bay of the eleven-bay house.
// The rear wall is shorter. Place the back opening opposite the arch
// instead of using the midpoint, so the folded doors clear the walls.
woodHouse.gate=[dist(a,b)/2,6.387,2.1]
export const fuel=along(a,b),back=along(c,d)
export const lassen=along(carriageHouse.p[0],carriageHouse.p[1])
export const bedding=along([-221.5,-546.8],[-212,-551.5])

// Start each outline at its street edge. The much later houses either
// side of no. 32 make a modern photograph misleading here.
export const fronts:Front[]=[
  // The cut through the old Kultorvet frontage, looking back towards town.
  {p:[[-300.02,-571.7],[-303.19,-584.23],[-286.57,-587.6],[-284.27,-578.04]],
    bays:5,floors:3,shade:0xd9b381,style:{return:7}},
  {p:[[-297.1,-559.21],[-268.66,-573.26],[-265.05,-559.31],[-288.14,-557.95]],
    bays:12,floors:3,shade:0xdfc9a1},
  // West side. No. 11 turns back into Hausergade.
  {p:[[-254.55,-578.38],[-249.34,-565.71],[-264.91,-559.32],[-268.43,-573.35]],
    bays:6,floors:4,shade:0xe8c897,style:{return:6,formal:true}},
  carriageHouse,
  {p:[[-243.6,-552.03],[-235.91,-533.99],[-241.32,-530.51],[-251.44,-549.4]],
    bays:8,floors:4,shade:0xdbcdb4,style:{blind:3}},
  // South, before no. 10 gained its fourth floor in 1848.
  {p:[[-236.55,-521.57],[-220.72,-529.7],[-215.88,-520.49],[-230.87,-513.29]],
    bays:7,floors:3,shade:0xdfc195,style:{formal:true}},
  {p:[[-220.61,-529.76],[-210.41,-534.95],[-205.86,-525.41],[-215.78,-520.51]],
    bays:5,floors:5,shade:0xe4d8c1},
  {p:[[-210.29,-535.04],[-199.12,-539.65],[-190.74,-531.61],[-205.74,-525.44]],
    bays:5,floors:4,shade:0xc9ac8a,style:{blind:5}},
  {p:[[-190.73,-531.52],[-181.39,-521.57],[-188.08,-515.51],[-199.05,-527.95]],
    bays:6,floors:3,shade:0xe1c48d},
  // East and the return along Suhmsgade.
  woodHouse,
  {p:[[-175.05,-571.14],[-166.41,-561.83],[-173.71,-555.21],[-184.31,-564.04]],
    bays:6,floors:3,shade:0xdab989},
  {p:[[-200.92,-579.06],[-202.93,-591.36],[-192.09,-593.14],[-190.62,-580.58]],
    bays:7,floors:4,shade:0xe2c699,style:{masonry:'straw'}},
  {p:[[-202.96,-591.47],[-205.5,-607.3],[-196.2,-605.3],[-192.13,-593.28]],
    bays:7,floors:3,shade:0xd9bf9f,style:{blind:4}},
  // Northern approach, then the low twelve-bay house of the Richardt view.
  {p:[[-212.25,-610.05],[-219.97,-606.56],[-221.07,-620.61],[-211.86,-616.7]],
    bays:4,floors:3,shade:0xc3a17e,style:{return:3}},
  {p:[[-220.08,-606.52],[-227.31,-603.26],[-230.48,-610.61],[-221.01,-614.72]],
    bays:3,floors:1,shade:0xb49978},
  {p:[[-227.45,-603.2],[-251.08,-592.52],[-254.81,-601.54],[-231.22,-611.88]],
    bays:12,floors:2,shade:0xebe0c6,style:{arch:(_,row)=>row===0,cellar:.52,door:5}},
  {p:[[-254.24,-591.07],[-270.28,-583.68],[-274.69,-593.01],[-258.03,-600.17]],
    bays:7,floors:4,shade:0xdab582,style:{return:4}},
  {p:[[-270.43,-583.64],[-284.13,-578.09],[-286.46,-588.43],[-274.9,-593.12]],
    bays:6,floors:3,shade:0xceb598},
  // No. 32 and its warehouse. The passage was only built over later.
  {p:[[-251.51,-611.18],[-270.3,-602.91],[-273.1,-609.64],[-254.44,-617.66]],
    bays:7,floors:4,shade:0xc39c70,style:{masonry:'straw',sash:0x64513c}},
  {p:[[-269.69,-603.03],[-266.47,-596.74],[-272.53,-594.05],[-275.23,-600.49]],
    bays:3,floors:3,shade:0xd4bf96},
]

export const street:P[]=[[-306,-562],[-295,-566.5],[-255,-584],[-229,-595.92],[-208,-605],[-207.37,-612],[-207.81,-624],[-207.5,-631]]
export const tracks:P[][]=[street,
  [[-244,-526],[-227,-536],[-201,-547],[-194,-555],[-204,-569],[-220,-584],[-239,-590]],
  [[-259,-582],[-246,-585],[-232,-581],[-224,-562],[-218,-551],[-209,-545]],
]
