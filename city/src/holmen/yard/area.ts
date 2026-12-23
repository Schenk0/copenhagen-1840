import type {District} from '../../district'
import type {P} from '../../geometry'
import {admiralty,anchors,ancient,boatyard,captain,cauldron,cooper,foreman,forge,
  frost,hemp,launches,limeHouse,loft,modern,oldArchive,outfitter,pavilion,pitch,quarters,
  rope,sailLoft,sailmakers,salvage,secondary,spars,stables,stores,surgeon,tarShed,wash,yarn} from './grounds'
import {drawbridge} from './gatePlan'
import {face,house,rectangle,stop} from './plan'

export const ropeDoor=119.30,ropeClear=3.729
export const ropeEnds=[
  house(rope.p[0],rope.f.point(ropeDoor-ropeClear,0),rope.depth),
  house(rope.f.point(ropeDoor+ropeClear,0),rope.p[1],rope.depth)
]
export const doorLeft=126.912,doorRight=135.27
export const sheds=[
  house(boatyard.p[0],boatyard.f.point(doorLeft,0),boatyard.depth),
  house(boatyard.f.point(doorRight,0),boatyard.p[1],boatyard.depth)
]
export const trestle=face(anchors,1).f
export const shipyardTrees:P[]=[
  [437.73,49.12],[447.62,42.38],[449.26,23.89],
  [491.04,30.77],[500.59,14.39],[513.1,37.28],[518.72,22.94],
  [526.55,33.15],[551.76,35.65],[556.36,30.54],[567.45,78.91],
  [443.1,101.78],[409.48,100.63],[419.63,104.7],[466.45,117.57],
  [500.35,-29.56],[512.43,-36.92],[540.51,-49.83],[643.12,-138.38],[732.18,-19.57]
]

export const yard:District={
  sites:[
    {name:'Admiralitetet',x:469,z:31,omit:['Gammelholm'],footprints:[
      admiralty.p,outfitter.p,cooper.p,...shipyardTrees.map(([x,z]):P[]=>[[x-.22,z],[x,z-.22],[x+.22,z],[x,z+.22]])
    ]},
    {name:'Hovedmagasinet',x:492,z:-68,omit:[],footprints:[stores.p,modern.p,ancient.p,pavilion.p]},
    {name:'Ankersmedien',x:542,z:65,omit:[],footprints:[
      loft.p,forge.p,anchors.p,rectangle(trestle,4.29,7.77,.631,3.519),
      ...Array.from({length:10},(_,i)=>rectangle(forge.f,forge.w*i/9-.097,forge.w*i/9+.097,1.598,1.397))
    ]},
    {name:'Værftchefens Bolig',x:453,z:91,omit:[],footprints:[
      captain.p,...quarters.map(h=>h.p),wash.p,stables.p,salvage.p
    ]},
    {name:'Gamle Dok',x:585,z:33,omit:[],footprints:[
      sailLoft.p,sailmakers.p,pitch.p,oldArchive.p,limeHouse.p
    ]},
    {name:'Reberbanen',x:604,z:-112,omit:[],footprints:[...ropeEnds.map(h=>h.p),hemp.p,yarn.p,tarShed.p]},
    {name:'Baadebyggerpladsen',x:687,z:-46,omit:[],footprints:[...sheds.map(h=>h.p),launches.p,cauldron.p,surgeon.p]},
    {name:'Masteværftet',x:863,z:-171,omit:[],footprints:[spars.p,secondary.p,foreman.p,frost.p]}
  ],
  visits:[
    stop('Ankersmedien',[593.42,35.451],[541.3,54.64],7.66,
      'A steam engine worked the anchor hammer. Twelve hearths filled the long forge beyond. Looking west along the workshops you can see Holmens Kirke, itself an earlier anchor forge.'),
    stop('Holmens Kanal',[441.31,-72.6],[485.63,-68.91],8.707,
      'A pavilion held the navy’s archive and a high room for its ship models. Two long storehouses met here. The grass strip by the canal was wide enough for a goat to graze.')
  ],
  passages:[
    [drawbridge.point(17.88,.18),[414.43,58.4],[438.23,60.1],[468.19,59.1],[504.63,51.57],[548.5,42.94],[575.95,39.36],[593.42,35.451]],
    [[438.23,60.1],[458.16,42.04],[455.23,28.28],[451.19,15.46],[482.91,-32.82],[511.68,-47.94]],
    [[414.43,58.4],[395.58,78.73],[398.9,96.22],[406.89,110.41],[442.26,111.1],[480.95,101.41],[551.44,86.49],[572.62,63.68],[575.95,39.36]],
    [[575.95,39.36],[584.81,30.14],[587.44,6.51],[580.11,-16.73],[562.61,-41.22],[581.32,-57.18],[614.09,-36.66],[656.58,64.04],[673.58,64.24],[692.44,53.42],[703.6,47.69],[711.72,37.42]],
    [[511.68,-47.94],[555.92,-95.84],[531.48,-162.42],[542.85,-160.43],[557.41,-172.89],[535.49,-221.59],[523.07,-222.17],[515.5,-246.06]],
    [[711.72,37.42],[699.31,-12.63],[672.66,-47.61],[666.0,-81.64],[637.85,-142.17],boatyard.f.point(131.32,-15),[600.88,-180.36],[582.39,-169.8],rope.f.point(ropeDoor,-16),[542.85,-160.43]],
    [[699.31,-12.63],[726.22,-31.63],[749.39,-25.13],[767.72,-31.56],[789.78,-53.49],[846.24,-109.27],[870.35,-134.12],[875.71,-142.47],[884.34,-143.79],[895.32,-156.23],[897.42,-164.15],[896.66,-181.71],[836.81,-211.97],[791.02,-231.58]]
  ]
}
