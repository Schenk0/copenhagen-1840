import type {Group} from 'three'
import type {P} from '../geometry'
import {margins} from './banks'
import {lakeBoats} from './sail'
import {farm} from './cottages'
import {burialGround} from './memorial'
import {duty} from './guards'
import {shores} from './shores'
import {carpenters} from './timber'

export function buildStadsgrav(parent:Group){
  margins(parent)
  farm(parent)
  burialGround(parent)
  shores(parent)
  duty(parent)
  const work=carpenters(parent),boats=lakeBoats(parent)
  return (time:number,eye:P)=>{
    work(time,eye)
    boats(time,eye)
  }
}
