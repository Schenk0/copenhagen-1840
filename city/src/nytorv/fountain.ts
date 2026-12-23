import type {Group} from 'three'
import {Chapel} from '../latin/craft'
import {group} from './caritas'
import {monument} from './copper'
import {railings} from './fence'
import {spring} from './water'
import {centre} from './well'

export function buildFountain(parent:Group){
  const w=new Chapel()
  railings(w)
  monument(w)
  group(w)
  spring(w.trim.group)
  w.body.finish(parent,'Caritasbrønden',centre,207)
  w.trim.finish(parent,'Caritas · jern og kobber',centre,91)
  w.fine.finish(parent,'Caritas · forgyldning',centre,39)
}
