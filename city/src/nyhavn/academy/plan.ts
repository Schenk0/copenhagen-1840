import {foundations,type Opening} from '../../courts'
import type {District} from '../../district'
import {house,stop,type House} from '../../holmen/yard/plan'
import {at} from '../garden/plan'
import {yardWalls} from '../yardPlan'

// The National Art Library’s plan fitted to Øster no. 271. The two carriageways
// meet off-centre, on the line of the side gate facing Nyhavn.
export const end=-38.774,east=20.452,north=45.442,south=94.718
export const side=8.892,across=-4.171,axis=(north+south)*.5
export const recess=-34.152,court=-21.372,studio=12.947,back=19.951
export const margin=north+side,limit=south-side
function passage(h:House,x:number,w:number){
  const gate:Opening=[x,x,w]
  return {...h,gate}
}

export const canal=passage(house(at(end,north),at(east,north),side),across-end,2.973)
export const service=passage(house(at(east,south),at(end,south),side),east-across,2.973)
export const front=passage(house(at(recess,limit),at(recess,margin),court-recess),limit-axis,3.717)
// The eastern arcade had been enclosed as rooms by 1840.
export const gallery=house(at(back,margin),at(back,limit),back-studio)
export const rooms=house(at(east,102.331),at(9.504,102.331),102.331-south)
export const stair=house(at(9.504,96.713),at(6.184,96.713),96.713-south)
export const shed=house(at(-13.389,102.688),at(-3.163,102.688),4.115)
export const fence=[
  ...yardWalls([at(-23.951,96.27),at(-13.567,96.39),at(-13.56,106.628),at(-13.304,106.637)]),
  ...yardWalls([at(-3.169,106.478),at(2.399,99.429),at(9.562,103.14),at(9.602,102.378)])
]

export const academy:District={
  sites:[{name:'Charlottenborg',x:526,z:-316,omit:['Øster:271'],
    footprints:[...[front,canal,service].flatMap(foundations),gallery.p,rooms.p,stair.p,shed.p,...fence.map(f=>f.p)]}],
  visits:[
    stop('Charlottenborg',at(-57.129,77.315),at(recess,axis),6.891,
      'The palace houses the Royal Danish Academy of Fine Arts. Through the gate, beneath the copper cupola, is the studio where visitors came to see Bertel Thorvaldsen’s sculptures. The three arches visible today were then enclosed.'),
    stop('Maleren i baggården',at(-.923,99.084),at(-2.273,100.255),1.283,
      'Look past the easel at the pump, old tubs and sheets, then back at the panel. This scene imagines an Academy student copying Frederik Sødring’s 1828 study of a back yard here. The artist in the square studies a view by Albert Küchler.')
  ],
  passages:[
    [at(-57.129,77.315),at(-44.511,axis),at(-29.817,axis),at(across,axis),at(10.726,axis)],
    [at(-3.235,32.513),at(across,42.309),at(across,axis),at(across,99.643),at(-9.798,99.659)]
  ]
}
