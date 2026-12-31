import {errands} from '../errands'
import {onDuty} from '../holmen/yard/exterior'
import {at,offset,walk} from './site'

export function crossings(){
  const p=walk.point
  // Thread the worn crossings between the works and the old chains.
  errands([
    p(-44,-5.7),p(-39,-9.136),p(-32,-9.6),p(-17,-11.2),p(-3,-offset),
    p(9,-13.1),p(23,-11.8),p(31,-9.8),p(33.91,-8.81),p(35.1,-6.12),
    p(36.114,2.417),p(34.062,8.059),p(31,9.5),p(19,11.4),
    p(2,offset),p(-17,13.2),p(-31,10.3),p(-37,8.342),
    p(-43,6.12),p(-45.42,3.713),p(-45.13,-1.23)
  ],[5,7,6,2,4,3,14,9,11,5,8,2],1.118)
  errands([
    at(33.74,-3.11),at(29.35,-1.777),at(22.84,-1.52),at(12.05,-1.931),
    at(10.43,-6.11),at(5.2,-11.66),at(-3.23,-12.771),at(-10.81,-7.21),
    at(-13.83,.78),at(-20.62,5.551),at(-20.745,16.71),at(-15.27,22.94),
    at(-3.775,26.341),at(8.04,26.094),at(19.501,17.92),at(24.064,8.81),
    at(29.72,-.637),at(34.1,-2.291),at(36.814,-.816),at(37.111,3.611),
    at(35.814,11.666),at(33.381,16.35),at(34.884,12.254),at(36.422,4.104),
    at(36.966,-1.813)
  ],[11,2,15,4,6,5,17,3],.997)
  const pair=(x:number,n:number,id:number,u:number,v:number,companion:number)=>{
    onDuty(at(x,n),at(u,v),id,'talk')
    onDuty(at(u,v),at(x,n),companion,'talk')
  }
  pair(22.646,-5.474,6,23.273,-4.83,5)
  pair(16.619,15.137,2,17.523,15.842,4)
  pair(-14.321,-14.635,9,-14.687,-13.641,3)
  pair(-30.809,17.001,2,-31.636,16.411,13)
  onDuty(at(7.993,4.372),at(0,.39),10,'watch')
  onDuty(at(8.136,3.414),at(-1,-2),19,'watch')
}
