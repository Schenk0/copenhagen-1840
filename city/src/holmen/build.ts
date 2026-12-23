import type * as T from 'three'
import {Work} from '../mason'
import {burialChapel} from './chapel'
import {church} from './church'
import {gates} from './gates'
import {garden} from './garden'
import {point} from './plan'
import {parishioners} from './parish'
import {buildEntry} from './yard/entry'
import {buildShipyard} from './yard/build'

export function buildHolmen(parent:T.Group){
  const work={body:new Work(),trim:new Work()}
  church(work)
  const yard={body:new Work(),trim:new Work()}
  gates(yard)
  garden(yard)
  parishioners()
  buildEntry(parent)
  buildShipyard(parent)
  yard.body.finish(parent,'Urtegården',point(20,8),440)
  yard.trim.finish(parent,'Urtegården • smedejern',point(20,8),128)
  const gallery={body:new Work(),trim:new Work()}
  burialChapel(gallery)
  gallery.body.finish(parent,'Gravkapellet',point(35,-17),565)
  gallery.trim.finish(parent,'Gravkapellet • tavler og gitre',point(35,-17),128)
  work.body.finish(parent,'Holmens Kirke',point(0,0),660)
  work.trim.finish(parent,'Holmens Kirke • hugne sten',point(0,0),124)
}
