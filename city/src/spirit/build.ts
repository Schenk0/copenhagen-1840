import {Group} from 'three'
import {Chapel} from '../latin/craft'
import {reredos} from './altar'
import {amagertorv} from './amagertorv'
import {additions} from './annex'
import {choirFurniture} from './choir'
import {baptism} from './font'
import {portals} from './doors'
import {fittings,parishioners} from './entry'
import {pavement} from './floor'
import {benches,galleries} from './gallery'
import {burialGround} from './grounds'
import {graves} from './graves'
import {burialHall} from './hospital'
import {source} from './lights'
import {kokkegade} from './kokkegade'
import {lights} from './lighting'
import {linenShops} from './linen'
import {kastens} from './organ'
import {pulpit} from './pulpit'
import {shell} from './shell'
import {pt} from './site'
import {steeple} from './tower'
import {ceiling} from './vault'
import {enclosure} from './walls'
import {morning} from './walks'

export function buildSpirit(parent:Group){
  const church=new Group()
  church.name='Helliggeistes Kirke'
  parent.add(church)
  const centre=pt(22.13,0)
  const body=new Chapel()
  shell(body)
  steeple(body)
  portals(body)
  source(body,'Helliggeistes window')
  body.body.finish(church,'Helliggeistes · kirke',centre,514)
  body.trim.finish(church,'Helliggeistes · vinduer',centre,141)
  body.fine.finish(church,'Helliggeistes · portaler',centre,111)
  const nave=new Chapel()
  pavement(nave)
  ceiling(nave)
  galleries(nave)
  benches(nave)
  reredos(nave)
  kastens(nave)
  pulpit(nave)
  choirFurniture(nave)
  baptism(nave)
  lights(nave)
  fittings(nave)
  parishioners()
  nave.body.finish(church,'Helliggeistes · hvælv',centre,126)
  nave.trim.finish(church,'Helliggeistes · inventar',centre,98)
  nave.fine.finish(church,'Helliggeistes · stole',centre,81)
  burialHall(parent)
  linenShops(parent)
  morning()
  kokkegade(parent)
  amagertorv(parent)
  const yard=new Chapel()
  additions(yard)
  enclosure(yard)
  burialGround(yard.body,yard.trim)
  graves(yard)
  const garden=pt(24.753,24.137)
  yard.body.finish(parent,'Helliggeistes · kapeller',garden,201)
  yard.trim.finish(parent,'Helliggeistes · urtegård',garden,117)
  yard.fine.finish(parent,'Helliggeistes · gesimser',garden,84)
}
