import type {Group} from 'three'
import {promenade} from '../company'
import {line} from '../faelled/site'
import type {P} from '../geometry'
import {stores as road} from '../groennelade/site'
import {departure} from './coach'
import {winding} from './reel'

export function gronlandRoad(parent:Group){
  const wind=winding(parent),leave=departure(parent)
  promenade(line(road,[-55,4],[-52,-3.69],[-44.73,-10.54],[-34.34,-5.921],[-32,3.98],[-16,11.31],[-6,13.41],[3,12.31],
    [5.76,10.06],[2,9.3],[-13,6.32],[-22,6.09],[-29,11.09],[-35,15.28],[-37,18.43],
    [-44.72,21.03],[-53.38,20.87],[-57.87,14.7],[-58.09,8.35]),133,[
    {at:2.88,clothes:[6]},{at:19.2,clothes:[8,19]},{at:47.21,clothes:[3]},
    {at:74.81,clothes:[12,4]},{at:98.63,clothes:[7]},{at:116.26,clothes:[9,17],pause:[108,6.8]}
  ])
  promenade(line(road,[74,-15.17],[95,-19.67],[116,-25.58],[143,-34.54],
    [151,-37.72],[159.38,-40.58],[168,-39.84],[180.2,-37.25],[188,-32],[193.96,-25],
    [191.44,-24.39],[180.44,-34.23],[169.2,-42.21],[147,-42.87],[124,-32.41],
    [98,-29.85],[81,-25.51],[71,-19.34]),213,[
    {at:14.19,clothes:[3,7]},{at:54.52,clothes:[4]},{at:92.47,clothes:[9,2]},
    {at:118.61,clothes:[12]},{at:144.33,clothes:[11,19]},{at:171.97,clothes:[5]},
    {at:218.64,clothes:[13,12]},{at:244.28,clothes:[17]}
  ])
  return (time:number,pos:P)=>{
    wind(time,pos)
    leave(time,pos)
  }
}
