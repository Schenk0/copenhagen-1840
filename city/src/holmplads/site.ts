import {look} from '../gates/site'
import {along,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {at,boats,island,quay,small} from '../orlog/site'

// The two pillars and the line of sight to the Arsenal follow the actual
// bridge in the game. Positive n faces across the water to the arch.
const west:P=[1295.14,-205.56],east:P=[1332.2,-189.88]
export const gate=at(along(west,east),-3.116,0,Math.PI/2)
export const pillars=[-3.832,3.832]
export const pitch=boats.w/18
export const passage=7
export const bay=(i:number)=>(i+.5)*pitch
const centre=bay(passage),d=boats.depth
const left=centre-pitch/2+.154,right=centre+pitch/2-.154
export const limits=[
  rectangle(boats.f,0,left,0,-d),rectangle(boats.f,right,boats.w,0,-d),
  rectangle(boats.f,left,right,-.555,-.663),
  ...pillars.map(x=>rectangle(gate,x-.867,x+.867,-.842,.842))
]

const yard=boats.f.point(centre,-d-11.24)
const aisle=boats.f.point(centre,-5.671)
const approach=gate.point(.037,-16.178)
const crane=quay(56.489,68.962)
const battery=quay(69.483,17.321)

export const holmViews=[
  look('Christiansholm',crane,small.point(0,0),12.518,
    'The western crane stands beside the fleet’s ferry crossing to Gammelholm. It handled heavy loads, including guns for the ships. Follow the quay north to the ferry steps.'),
  look('Barkasseskuret',yard,boats.f.point(centre,-d),2.684,
    'The Navy kept large rowing boats along Trangraven for carrying heavy stores. Step into the open bay between the boats. The bridge at the southeast corner came in 1866, after the Navy sold the island.'),
  look('I Barkasseskuret',aisle,boats.f.point(centre-1.11,-.115),1.389,
    'Daylight comes through the gates on the water. Eighteen boats are recorded here. The frames, launching ways and the empty place where you stand are reconstructed.'),
  look('Kongebroen',approach,gate.point(0,0),4.134,
    'Two columns marked the bridge to the Arsenal. The ships’ prows, globes and crowns follow a print published in 1764. Their condition in June 1840 is uncertain.'),
  look('Søartilleriet',battery,quay(85,7),1.992,
    'The Navy’s guard and school shared this northern shore with a training battery. The arrangement of the guns and the morning class are imagined.')
]

export const yardWalk=[
  quay(121.372,156.758),quay(116.72,148.631),yard,quay(96.76,131.221),quay(103.183,109.723),
  quay(113.992,97.525),approach,quay(100.134,86.174),quay(83.668,85.532),quay(67.812,81.89),crane
]
export const bridgeRoad=[approach,west,east]
export const aisleWalk=[yard,aisle,boats.f.point(centre,-1.558)]
export const point=(x:number,v:number,a=0)=>at(island,x,-v,a)
