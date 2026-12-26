import type {Group} from 'three'
import {farm} from './cottages'
import {burialGround} from './memorial'
import {duty} from './guards'
import {shores} from './shores'
import {carpenters} from './timber'

export function buildStadsgrav(parent:Group){
  farm(parent)
  burialGround(parent)
  shores(parent)
  duty(parent)
  return carpenters(parent)
}
