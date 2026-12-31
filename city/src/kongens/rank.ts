import type {Wing} from '../courts'
import {turn} from '../faelled/site'
import {along,dist} from '../geometry'
import {numberedHouses} from '../properties'
import {square} from './site'

const [lot,outline]=numberedHouses.find(([id])=>id==='Købmager:356')!
const [a,b,c,,,,,d]=outline
export const hotel=along(a,b)
export const span=dist(a,b)
const [x,z]=hotel.point(span/2,-5)
export const angleterre={name:'Hôtel d’Angleterre',x,z,omit:[lot],footprints:[outline]}
export const palais={p:[a,b,c,d]} satisfies Wing

// Leave the entrance and the crossing from Østergade open. The
// standing lane recedes from the building towards the garden gate.
const cab=(u:number,n:number,angle:number,coat:number,driver:number,paint:number,folded=false)=>
  ({coach:turn(hotel,u,n,Math.PI+angle),coat,driver,paint,folded})
export const cabs=[
  cab(7.44,8.52,-.092,0,3,0x765030),
  cab(15.17,7.61,.086,3,5,0x3e473c,true),
  cab(29.3,5.99,-.079,1,2,0x6d3329,true),
  cab(36.53,4.703,.091,4,4,0x383e45)
]

// At the mouth of Nyhavn the working carters, unlike the cabmen,
// can be hired to take freight away from the quays.
export const carters=[
  {f:turn(square,72.25,36.3,.334),coat:4,cargo:'bundles'},
  {f:turn(square,71.73,42.32,-.127),coat:1,cargo:'tubs'},
  {f:turn(square,78.91,50.34,2.964),coat:0,cargo:'wicker'}
] as const
