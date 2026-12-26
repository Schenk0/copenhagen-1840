import type {Group} from 'three'
import type {P} from '../geometry'
import {towers} from './towers'
import {magazines} from './magazines'
import {forage} from './meadow'
import {pottery} from './pottery'
import {guardWalk} from './parapet'
import {exercises,march} from './inspection'
import {inclinedWay,shoals,haulage} from './works'

export function buildPatrouille(areas:Group){
  towers(areas)
  magazines(areas)
  guardWalk(areas)
  shoals(areas)
  inclinedWay(areas)
  exercises(areas)
  pottery(areas)
  forage(areas)
}
export function updatePatrouille(pos:P,clock:number,dt:number){
  haulage(pos,clock)
  march(pos,clock,dt)
}
