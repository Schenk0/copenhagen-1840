import type {Group} from 'three'
import {Work} from '../mason'
import {pt} from '../rosenborg/site'
import {orangery,pits} from './glass'
import {household} from './life'
import {quarters,walls} from './lodge'
import {plantings} from './plants'
import {mills} from './mills'
import {verge} from './roadlife'

export function buildNordervold(areas:Group){
  const street={body:new Work(),trim:new Work()}
  quarters(street)
  walls(street)
  street.body.finish(areas,'Slotsgartnerboligen',pt(-59,154),485)
  street.trim.finish(areas,'Slotsgartnerboligen · beslag',pt(-59,154),156)
  const garden={body:new Work(),trim:new Work()}
  const plants=plantings(garden.body.group)
  orangery(garden,plants)
  pits(garden,plants)
  household(garden,plants)
  plants.finish()
  garden.body.finish(areas,'Driverihaven',pt(-11,155),295)
  garden.trim.finish(areas,'Driverihaven · lys og løv',pt(-11,155),116)
  verge(areas)
  return mills(areas)
}
