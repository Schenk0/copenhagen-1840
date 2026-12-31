import {look} from '../gates/site'
import type {P} from '../geometry'
import {rectangle} from '../holmen/yard/plan'
import {at,barracks,local} from '../orlog/site'

// Start at the east gable and count the ground floor windows westward.
// Bauer manuscript pp. 288–89 gives the room sequence, the number of bays and the
// entrance. The depth of the rooms and the internal openings are estimates.
export const shop=at(barracks.f,0,-barracks.depth)
export const pitch=barracks.w/16
export const width=14*pitch,depth=6.294,ceiling=3.116
export const entrance=barracks.depth/2,door=.844,head=2.443
export const opening=2.913,half=.872
export const divisions=[5*pitch,7*pitch,13*pitch]
const atShop=shop.point
const wall=(l:number,r:number,a:number,b:number)=>rectangle(shop,l,r,a,b)
export const schoolWalls=[
  wall(0,barracks.w,depth,barracks.depth),wall(width,barracks.w,0,depth),
  wall(0,width,0,.276),
  wall(0,.277,.276,entrance-door),wall(0,.277,entrance+door,depth),
  ...divisions.flatMap(x=>[wall(x-.091,x+.091,.276,opening-half),wall(x-.091,x+.091,opening+half,depth)])
]

export function workshopRoof(p:P,y:number){
  if(y<2.243||Math.abs(p[0]-shop.x)>33||Math.abs(p[1]-shop.z)>19)return
  const [u,n]=local(shop,p)
  if(n<0||n>depth||u<-.25||u>width)return
  if(y>ceiling-.18||u<.52||divisions.some(x=>Math.abs(x-u)<.32))return true
}

export const shopViews=[
  look('Østgavlen paa Christiansholm',atShop(-7.913,8.558),atShop(.2,5.02),2.039,
    'The guard entered from the opposite gable. A later naval inventory puts the gunsmiths’ entrance at this end. Their rooms were on the north side below the school. We have opened the doors for this walk.'),
  look('Skurekammeret',atShop(1.217,4.528),atShop(8.054,1.111),1.51,
    'Five window bays for the cleaning room. Beyond them are two for the attached smithy. Bauer’s inventory describes the rooms in the 1860s. We have followed it back to 1840.'),
  look('Bøssemagernes Smedie',atShop(11.531,2.035),atShop(12.602,4.749),1.327,
    'This little forge served the gunsmiths. With sound on, the blows you hear follow the hammer. The position of the hearth and the men at work are our interpretation.'),
  look('Bøssemagerværkstedet',atShop(15.501,3.019),atShop(22.499,1.416),1.307,
    'Six bays of daylight for the benches. The February census lists two journeymen and two apprentices in Niels Staal Jessen’s household. It tells us their ages and trades, but cannot put all four at these benches this morning.'),
  look('Bøssemagerens Contoir',atShop(28.357,3.864),atShop(28.359,1.021),1.356,
    'Jessen’s office and workroom took up one bay at the end. He was given lodging at Nyboder and owed six or seven hours of work each day on Holmen. We imagine the master at his books.')
]
