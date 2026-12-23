import type {YardWork} from '../../wing'
import {drapery} from './drapery'
import {Textiles} from './textiles'
import {windowGarden} from './windowGarden'
import {pictures} from './pictures'
import {tables} from './table'
import {cabinet} from './cabinet'
import {seating} from './seating'

export function furnish(work:YardWork){
  const fabric=new Textiles()
  drapery(work,fabric)
  seating(work,fabric)
  cabinet(work)
  tables(work)
  pictures(work)
  windowGarden(work)
  fabric.finish(work.body.group)
}
