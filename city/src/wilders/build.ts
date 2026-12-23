import type {Group} from 'three'
import {spoil} from './earth'
import {cargo} from './loading'
import {lofts} from './lofts'
import {ranges} from './ranges'
import {warehouses} from './stores'
import {lumber} from './timber'
import {builders} from './ways'
import {worksite} from './worksite'

export function buildWilders(parent:Group){
  lofts(parent)
  warehouses(parent)
  ranges(parent)
  builders(parent)
  lumber(parent)
  worksite(parent)
  cargo(parent)
  spoil(parent)
}
