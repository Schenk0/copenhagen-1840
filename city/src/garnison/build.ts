import {visitors} from './visitors'
import {manors} from './architecture'
import {morning} from './morning'
import {workyards} from './workyards'
import {gardens} from './gardens'
import {enclosures} from './enclosures'
import type {Group} from 'three'
import {buildChurch} from './church'
import {buildMuseum} from './museum'

export function buildGarnison(parent:Group){
  buildChurch(parent)
  buildMuseum(parent)
  manors(parent)
  enclosures(parent)
  gardens(parent)
  morning(parent)
  workyards(parent)
  visitors()
}
