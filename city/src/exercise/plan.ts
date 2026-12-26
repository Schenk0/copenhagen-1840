import type {District} from '../district'
import {line,site} from '../christianshavn/site'
import {pt,path,rect} from '../frelsers/site'
import {look} from '../gates/site'
import {east,surface} from '../christiansvold/site'
import {boards,colours,guns,leanTo,sheds,stacks,sties,tents} from './site'

const bank=east.stroll(404,-1.23)
export const exercise:District={
  sites:[
    {name:'Eksercerpladsen',x:colours.x,z:colours.z,omit:[],footprints:[
      ...boards.flatMap(row=>line(row,.066)),
      ...guns.map(f=>rect(f,-2.496,1.52,-.934,.934)),
      ...stacks.map(f=>rect(f,-1.793,1.793,-1.703,1.703)),
      ...tents.flatMap(f=>[
        rect(f,-2.47,-1.16,-2.6,2.77),rect(f,1.16,2.47,-2.6,2.77),
        rect(f,-1.16,1.16,-2.662,-2.39)
      ])
    ]},
    site('Østre Plads',[],sheds,[rect(leanTo,0,20.78,-4.47,.127),
      ...sties.map(f=>rect(f,-8.913,8.913,-8.7,8.7))])
  ],
  visits:[
    look('Eksercerpladsen',pt(200.77,-66.48),pt(215.91,-61.3),1.395,
      'Listen for the hoofbeats behind you. In 1836 the first artillery regiment moved onto land reclaimed from marsh. Imagine a morning drill here with the carriages rolled out beside the tents.'),
    look('Ridebanen',pt(248.48,-129.77),pt(202.12,-106.393),2.021,
      'Two mounted men trace opposing circuits in the dust in front of the long stable wing. The horses lived below the soldiers. The arrangement of this riding lesson is imagined.'),
    look('Over Kasernen',pt(...bank),pt(252.32,-170.65),3.955,
      'Follow the rampart past the stables to see how little of the planned barracks has been built. There is still room between the sheds for small trees and cut hay.',surface(...bank)),
    look('Svinestierne',pt(546.11,49.12),pt(534.58,57.58),1.128,
      'The steam mill supplied feed as well as rice. Hambro kept pigs on the premises and used the discarded husks to feed them. The pens here are a conjecture within the yard on Sterm’s map.')
  ],
  passages:[
    path([120.352,-143.636],[134,-144],[150,-127],[149,-92],[156,-72],[180.934,-68.258],
      [253,-68.2],[264,-76],[266,-117],[259,-131.2],[248.48,-129.77]),
    path([248.48,-129.77],[253,-139],[240,-165],[250,-189],[273,-194],[319,-194],
      [330,-204],[330,-243],[319,-267],[318,-278]),
    path([113,4.59],[121.41,5.664],[145,5.78],[176,7.264],[184.28,7.35],
      [184.11,-26.883],[191.36,-26.73],[214,-25.13],[214,7.112],[241,7.311],[241.4,71.64]),
    path([328,39],[365,39],[388,39],[443,40],[476,36],[492,34],[502,41],[533,42],[546.11,49.12],[552,74],[552,109]),
    path([388,41],[403,75],[403,101],[420,106],[432,102],[430,52],[443,40])
  ]
}
