import type {Frame} from '../geometry'
import {sides,type Work} from '../mason'
import {rod} from '../moulding'
import {beam} from '../timbers'
import {axis,floor,pos,press} from './plan'

export const oak=0xa2693c,heart=0x875431,stain=0x65402a,iron=0x413b32,copper=0xc16f41
export const bed=.902,thick=.071,felt=.034
export const topRadius=.174,bottomRadius=.133
export const upper=bed+felt+topRadius,lower=bed-thick-bottomRadius

// The two mortised cheeks hold the journals in line. The carriage
// passes between them on a pair of long rails supported by knee braces.
export function pressFrame({wood,iron:bolts}:Work){
  const at=(u:number,h:number,z:number)=>pos(press.x+u,floor+h,press.d+z)
  const f:Frame={...axis,pos:(u,h,n)=>at(u,h,-n)}
  for(const s of sides){
    const z=s*.46
    beam(wood,heart,at(-.812,.061,z),at(.812,.061,z),.164,.122)
    beam(wood,oak,at(0,.122,z),at(0,1.493,z),.181,.289,.016,axis)
    for(const t of sides){
      beam(wood,oak,at(t*.548,.109,z),at(t*.122,.544,z),.124,.126)
      beam(wood,heart,at(t*.135,.442,z),at(t*.889,.699,z),.101,.103)
      for(const r of [.251,.695]){
        rod(bolts,iron,at(t*r,.706,z),at(t*r,.706,z+s*.085),.02,6)
      }
    }
    beam(wood,oak,at(-1.134,.706,z),at(1.134,.706,z),.139,.148)
    beam(wood,stain,at(-1.134,.796,z*.798),at(1.134,.796,z*.798),.062,.062,.007)
    for(const y of [lower,upper]){
      bolts.box(iron,f,0,y,-z,.231,.202,.216)
      rod(bolts,0x96673b,at(0,y,z+s*.103),at(0,y,z+s*.131),.081,12)
      for(const t of sides)bolts.box(0x756144,f,t*.101,y,-z-s*.108,.015,.174,.017)
    }
    wood.box(heart,f,0,1.42,-z,.359,.099,.232)
    wood.box(stain,f,0,1.495,-z,.317,.062,.223)
    bolts.box(iron,f,0,1.338,-z,.298,.059,.203)
    for(const t of sides){
      rod(bolts,iron,at(t*.132,1.201,z+s*.07),at(t*.132,1.501,z+s*.07),.011)
      rod(bolts,0x7d6953,at(t*.132,1.501,z+s*.07),at(t*.132,1.538,z+s*.07),.021)
    }
  }
  for(const x of [-.558,.558])beam(wood,heart,at(x,.16,-.491),at(x,.16,.491),.081,.076)
  // Iron lever and its stop, on the far cheek of the press.
  rod(bolts,iron,at(.045,.709,.574),at(.766,.962,.574),.022,9)
  rod(wood,oak,at(.669,.928,.574),at(.915,1.014,.574),.031,9)
  bolts.box(iron,f,.536,.894,-.529,.039,.208,.148)
}
