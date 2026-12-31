import type {P} from '../geometry'
import type {Group} from 'three'
import {countryWalk} from './walks'
import {foreshore,inn,survey} from './promenade'
import {institute} from './institute'
import {garden,graves} from './garden'
import {countryHouse,waterside} from './rosendal'
import {buildWayside} from './wayside'
export function buildStrandvej(parent:Group){
  const cart=countryHouse(parent)
  buildWayside(parent)
  waterside(parent)
  graves(parent)
  garden(parent)
  survey(parent)
  inn(parent)
  foreshore(parent)
  countryWalk()
  const ball=institute(parent)
  return (time:number,dt:number,p:P)=>{
    ball(time,dt,p)
    cart(time,dt,p)
  }
}
