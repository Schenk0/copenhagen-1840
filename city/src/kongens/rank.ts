import type {Wing} from '../courts'
import {turn} from '../faelled/site'
import {along,dist,type Frame} from '../geometry'
import {numberedHouses} from '../properties'
import {square} from './site'

const [lot,outline]=numberedHouses.find(([id])=>id==='Købmager:356')!
const [a,b,c,,,,,d]=outline
export const hotel=along(a,b)
export const span=dist(a,b)
const [x,z]=hotel.point(span/2,-5)
export const angleterre={name:'Hôtel d’Angleterre',x,z,omit:[lot],footprints:[outline]}
export const palais={p:[a,b,c,d]} satisfies Wing

// In January 1839 Holst assigned half the cabs to Nyhavns Sandkiste,
// in front of the freight carts. Keep both hotel entrances clear.
const cab=(coach:Frame,coat:number,driver:number,paint:number,folded=false)=>
  ({coach,coat,driver,paint,folded})
export const cabs=[
  cab(turn(hotel,15.17,7.61,Math.PI+.086),3,5,0x3e473c,true),
  cab(turn(hotel,29.3,5.99,Math.PI-.079),1,2,0x6d3329),
  cab(turn(square,66.883,34.643,1.533),0,3,0x765030,true),
  cab(turn(square,67.369,42.747,1.431),4,4,0x383e45)
]

// At the mouth of Nyhavn the working carters, unlike the cabmen,
// can be hired to take freight away from the quays.
export const carters=[
  {f:turn(square,72.25,36.3,.334),coat:4,cargo:'bundles'},
  {f:turn(square,71.73,42.32,-.127),coat:1,cargo:'tubs'},
  {f:turn(square,78.91,50.34,2.964),coat:0,cargo:'wicker'}
] as const
