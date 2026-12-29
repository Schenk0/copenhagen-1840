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
import {oven} from './berths'
import {pile} from '../gammelholm/layout'
import {store} from '../gammelholm/timber'
import {Work} from '../mason'
import {prop} from '../world'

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
  const cargo={body:new Work(),trim:new Work()}
  for(const stack of [
    pile(oven,39.46,1.19,7.23,1.35,1.147),
    pile(oven,116.31,1.13,5.977,1.27,.862),
    pile(oven,135.02,1.24,6.14,1.48,1.311),
    pile(oven,144.01,1.19,6.54,1.39,.663)
  ]){
    store(cargo,stack)
    prop(stack.bounds)
  }
  const centre=oven.point(92,1.2)
  cargo.body.finish(parent,'Tømmer ved Christianshavns Canal',centre)
  cargo.trim.finish(parent,'Tømmer · snitflader',centre,137)
}
