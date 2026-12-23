import type {P} from '../geometry'
import {foundations} from '../courts'
import {block,railing} from './lots'
import {outline} from './site'

function gateway(u:number,n:number,t:number,w:number,d:number,span:number){
  const g=block(u,n,t,w,d)
  const half=w*.5
  return {...g,span,footprints:foundations({p:g.p,gate:[half,half,span]})}
}
export const street=gateway(-85.929,8.936,-87.66,5.396,1.022,3.124)
export const portal=gateway(-33.858,6.213,-85.412,25.815,8.521,2.964)
const stairs=(offset:number)=>block(-27.819+offset*.08,6.213+offset*.9968,-85.412,4.244,4.231)
export const stairsNorth=stairs(10.071),stairsSouth=stairs(-10.071)
export const command=block(-80.539,27.775,-84.821,19.783,10.671)
export const stable=block(-76.67,41.187,-83.887,6.38,4.53)
export const streetWalls:P[][]=[
  [[-85.62,-.897],[-85.95,6.438]],
  [[-85.82,11.38],[-86.603,18.547]],
  [[-85.149,37.544],[-81.761,51.561],[-81.1,62.437],[-77.396,90.925]]
]

const steps=block(-81.513,17.254,5.179,7.377,1.764)
export const gateSite={name:'Slotsporten',x:portal.axis.x,z:portal.axis.z,
  omit:['Sankt Annæ Vester:490'],
  footprints:[...street.footprints,...portal.footprints,stairsNorth.p,stairsSouth.p,command.p,steps.p,stable.p,
    ...streetWalls.flatMap(a=>railing(a,.314))]}
export const toCastle=outline([-92.302,9.183],[-84.713,8.932],[-38.181,6.542],[-28.632,5.824],[-25.931,8.661],[-22.976,11.316],[-21.08,16.912])
