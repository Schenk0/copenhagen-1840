import type {Group} from 'three'
import {Works} from './building'
import {burned} from './remnant'
import {correction} from './correction'
import {workshops} from './workshop'
import {courtyard} from './courtyard'
import {business} from './visits'
import {gates} from './gates'

export function buildRasphus(parent:Group){
  const w=new Works()
  burned(w)
  correction(w)
  gates(w)
  workshops(w)
  courtyard(w)
  business(w)
  w.finish(parent,'Tugt-, Rasp- og Forbedringshuset',59,30)
}
