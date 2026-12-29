import {margins} from '../porte/margins'
import {forecourt} from '../porte/forecourt'
import {retaining} from './wall'
import {span} from './bridge'
import {duty} from './watch'
import {approachFront} from './front'
import type {Group} from 'three'
import {Work} from '../mason'
import {through} from './passage'
import {guardhouse,quarters} from './house'
import {north} from './site'

export function buildGates(parent:Group){
  forecourt(parent,north)
  const w={body:new Work(),trim:new Work()}
  through(w)
  quarters(w)
  approachFront(w)
  guardhouse(w)
  span(w.trim)
  retaining(w.trim)
  margins(w,north)
  duty(w)
  w.body.finish(parent,'Nørreport',north.point(0,-18),791)
  w.trim.finish(parent,'Nørreport · detaljer',north.point(0,-18),141)
}
