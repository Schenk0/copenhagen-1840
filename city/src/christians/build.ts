import {lehnHouse} from './lehn'
import {holmsYard} from './holmYard'
import {planting} from './planting'
import {longWarehouse} from './salt'
import {schoolhouse} from './school'
import {burialGround} from './memorials'
import {gates} from './gates'
import {keepers} from './keepers'
import {belfry} from './belfry'
import {altar} from './altar'
import {adornment} from './adornment'
import {organ} from './organ'
import {furnishings} from './communion'
import {shields} from './emblems'
import {pewBanks} from './seats'
import {Group} from 'three'
import {Chapel,plaster} from '../latin/craft'
import {source} from '../spirit/lights'
import {galleries} from './gallery'
import {pavement} from './pavement'
import {portico} from './porch'
import {boxFront} from './royal'
import {rooftops,shell} from './shell'
import {spire} from './spire'
import {churchgoers} from './walk'
import {axis,back,ceiling,churchName,front,pt,vestry} from './site'

export function buildChristiansChurch(group:Group){
  const outer=new Chapel()
  shell(outer)
  rooftops(outer)
  portico(outer)
  belfry(outer)
  spire(outer)
  const hall=new Chapel()
  shields(hall,outer)
  source(outer,'Christians window')
  const origin=pt(0,0)
  outer.body.finish(group,'Frederiks · flensborgsten',origin,482)
  outer.trim.finish(group,'Frederiks · sandsten',origin,148)
  outer.fine.finish(group,'Frederiks · vinduesjern',origin,108)

  pavement(hall)
  galleries(hall)
  boxFront(hall)
  altar(hall)
  organ(hall)
  pewBanks(hall)
  adornment(hall)
  furnishings(hall)
  hall.body.get('whitewash').box(plaster,axis,0,ceiling*.5,-(front+back)*.5,vestry*2,ceiling,front-back)
  hall.body.finish(group,'Frederiks · prædikestolskirke',origin,143)
  hall.trim.finish(group,'Frederiks · pulpiturer',origin,91)
  hall.fine.finish(group,'Frederiks · loger',origin,67)
}
export function buildChristians(parent:Group){
  const church=new Group()
  church.name=churchName
  parent.add(church)
  buildChristiansChurch(church)
  churchgoers()
  longWarehouse(parent)
  holmsYard(parent)
  lehnHouse(parent)
  const garden=new Chapel()
  planting(garden)
  keepers(garden)
  gates(garden)
  burialGround(garden)
  schoolhouse(garden)
  garden.body.finish(parent,'Frederiks · kirkegaard',pt(23,16),220)
  garden.trim.finish(parent,'Frederiks · træværk',pt(23,16),133)
  garden.fine.finish(parent,'Frederiks · tavler',pt(23,16),86)
}
