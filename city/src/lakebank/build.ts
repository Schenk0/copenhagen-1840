import type {Group} from 'three'
import type {P} from '../geometry'
import {homesteads} from './estate'
import {ironworks} from './iron'
import {excursion} from './outing'
import {waterways} from './water'

export function buildLakebank(parent:Group){
  homesteads(parent)
  const pour=ironworks(parent)
  const ride=excursion(parent)
  const water=waterways(parent)
  return (time:number,dt:number,p:P)=>{
    pour(time,p)
    ride(time,dt,p)
    water(time,p)
  }
}
