import {ridingYard} from './school/earth'
import {exercises} from './school/yard'
import {wings} from './school/wings'
import {smithy} from './school/arcade'
import {forgeWork} from './school/farrier'
import type {Group} from 'three'
import {Works} from './building'
import {burned} from './remnant'
import {correction} from './correction'
import {workshops} from './workshop'
import {courtyard} from './courtyard'
import {business} from './visits'
import {gates} from './gates'

export function buildSmithy(parent:Group){
  const school=new Works()
  smithy(school)
  forgeWork(school)
  school.finish(parent,'Veterinairskolen',86,-46)
}

export function buildRasphus(parent:Group){
  buildSmithy(parent)
  const campus=new Works()
  wings(campus)
  exercises(campus,parent)
  ridingYard(campus.main.group)
  campus.finish(parent,'Veterinairskolen · sygestald og professorbolig',86,-46)
  const w=new Works()
  burned(w)
  correction(w)
  gates(w)
  workshops(w)
  courtyard(w)
  business(w)
  w.finish(parent,'Tugt-, Rasp- og Forbedringshuset',59,30)
}
