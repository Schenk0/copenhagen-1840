import {look} from '../gates/site'
import {along,type P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {at,boats,island,local,quay,small} from '../orlog/site'

// Positive n faces across Arsenalbroen to the Arsenal arch.
const west:P=[1295.14,-205.56],east:P=[1332.2,-189.88]
export const gate=at(along(west,east),-3.116,0,Math.PI/2)
// The closed sides of the old mast pond, shared with the pilot's chart.
const bend=quay(-5.914,161.441)
export const booms=[[quay(-5.318,92.504),bend],[bend,quay(55.791,168.25)]]
export const pitch=boats.w/18
export const landing=1,passage=8
export const bay=(i:number)=>(i+.5)*pitch
const centre=bay(passage),d=boats.depth
const gateWidth=pitch/2-.182
const left=centre-gateWidth,right=centre+gateWidth
export const limits=[
  rectangle(boats.f,0,bay(landing)-gateWidth,0,-d),
  rectangle(boats.f,bay(landing)+gateWidth,left,0,-d),
  rectangle(boats.f,right,boats.w,0,-d),
  rectangle(boats.f,left,right,-.555,-.663)
]

// Keep the chase camera below the ties. Both aisles have a timber floor.
export function onBoards(p:P){
  if(Math.abs(p[0]-boats.f.x)>boats.w+1||Math.abs(p[1]-boats.f.z)>boats.w+1)return false
  const [u,n]=local(boats.f,p)
  return n>=-d&&n<=0&&(Math.abs(u-bay(landing))<pitch/2||Math.abs(u-centre)<pitch/2)
}

const yard=boats.f.point(centre,-d-11.24)
const aisle=boats.f.point(centre,-5.671)
const approach=gate.point(.037,-16.178)
const crane=quay(56.489,68.962)
const stores=quay(55.146,28.76)

export const holmViews=[
  look('Christiansholm',crane,small.point(0,0),12.518,
    'The western crane stands beside the fleet’s ferry crossing to Gammelholm. It handled heavy loads, including guns for the ships. Follow the quay north to the ferry steps.'),
  look('Barkasseskuret',yard,boats.f.point(centre,-d),2.684,
    'This shed held the Navy’s large rowing boats. Look between the boats towards Trangraven. Construction of a bridge in 1866 cost the shed part of this long frontage.'),
  look('I Barkasseskuret',aisle,boats.f.point(centre-1.11,-.115),1.389,
    'Daylight comes through the gates on the water. Eighteen boats are recorded here. The frames, launching ways and the empty place where you stand are reconstructed.'),
  look('Arsenalbroen',approach,gate.point(0,0),3.124,
    'The one road off Christiansholm led through the Arsenal. The two columns in an engraving from 1764 were already gone by 1780. Look for the long ranks of doors across the bridge.'),
  look('Søartilleriet',stores,quay(71.93,19.5),.895,
    'The fleet stored its guns on long beds here. The old outdoor practice battery was removed in 1827. The beds follow a later inventory. Their positions and how many lay in each row are estimates.'),
  look('Vagten paa Christiansholm',quay(52.148,30.136),quay(27.5,17.036),3.798,
    'The watch, offices and artillery school shared this building with a gunsmith’s shop from 1826. Follow the open door at the east end. Most of the dormers gave way to iron roof lights in 1839.'),
  look('Mastegraven paa Christiansholm',quay(59.851,121.327),quay(3.34,115.217),-.408,
    'Rows of piles mark the old mast pond. In maps the outline looks like part of the island. Water occupied the corner between the crane and the boat shed.')
]

export const yardWalk=[
  boats.f.point(bay(landing),-d-3.226),quay(116.72,148.631),yard,quay(96.76,131.221),quay(103.183,109.723),
  quay(113.992,97.525),approach,quay(100.134,86.174),quay(83.668,85.532),quay(67.812,81.89),crane
]
export const bridgeRoad=[approach,west,east]
export const aisleWalk=[yard,aisle,boats.f.point(centre,-1.558)]
export const point=(x:number,v:number,a=0)=>at(island,x,-v,a)
