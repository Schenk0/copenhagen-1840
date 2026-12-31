import type {Group} from 'three'
import type {P} from '../geometry'
import {practice} from './race'
import type {PassingBeat} from '../hoof'
import {watering} from './water'
import {countryWalks} from './walks'
import {outingKite} from './kite'
import {encampment,muster,sheep} from './camp'
import {barkMill,timber} from './bark'
import {keeper,village} from './village'

export function buildFaelled(parent:Group){
  countryWalks()
  village(parent)
  timber(parent)
  keeper(parent)
  encampment(parent)
  sheep(parent)
  const drill=muster(parent),wind=barkMill(parent),ride=practice(parent)
  const geese=watering(parent),fly=outingKite(parent)
  return (time:number,p:P,hoof?:PassingBeat)=>{
    geese(time,p)
    fly(time,p)
    ride(time,p,hoof)
    wind(time,p)
    drill(time,p)
  }
}
