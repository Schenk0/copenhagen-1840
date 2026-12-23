import {bustle} from './crew'
import {ginHouse,pumping} from './pump'
import {houses} from './houses'
import type {Group} from 'three'
import {Work} from '../mason'
import {at} from './site'
import {planking} from './shell'
import {fittings} from './deck'
import {basin} from './basin'

export function buildDock(parent:Group){
  const yards={body:new Work(),trim:new Work()}
  houses(yards)
  ginHouse(yards)
  yards.body.finish(parent,'Dokken · Vagt og Værksteder',at(21,-3),1147)
  yards.trim.finish(parent,'Dokken · bindingsværk',at(21,-3),194)
  const w={body:new Work(),trim:new Work()}
  basin(w)
  planking(w)
  fittings(w)
  bustle(parent,w)
  w.body.finish(parent,'Dokken · linieskibet',at(0,0),1240)
  w.trim.finish(parent,'Dokken · beslag',at(0,0),157)
  return pumping(parent)
}
