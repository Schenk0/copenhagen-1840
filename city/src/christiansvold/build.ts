import {traces} from './traces'
import {ditch} from './brink'
import {quartermasters} from './streets'
import {powderHouses} from './magazine'
import {assembly} from './people'
import {approach} from './bridge'
import {millYards} from './mills'
import type {Group} from 'three'
import {Work} from '../mason'
import {port,porter} from './gate'
import {amager} from './site'

export function buildSouthWall(parent:Group){
  const w={body:new Work(),trim:new Work()}
  port(w)
  porter(w)
  approach(w.body)
  assembly(w.body)
  ditch(parent)
  traces(w.body.group)
  w.body.finish(parent,'Amagerport',amager.point(0,-17.21),825)
  w.trim.finish(parent,'Amagerport · detaljer',amager.point(0,-17.21),134)
  powderHouses(parent)
  quartermasters(parent)
  return millYards(parent)
}
