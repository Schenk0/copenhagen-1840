import type {Group} from 'three'
import {buildings} from './buildings'
import {gardens} from './grounds'
import {exercises} from './cadets'
import {occupations} from './morning'
import {duty} from './night'
import {buildWard} from './ward'

export function buildHospital(areas:Group){
  buildWard(areas)
  duty()
  buildings(areas)
  gardens(areas)
  exercises(areas)
  occupations(areas)
}
