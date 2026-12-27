import type {Group} from 'three'
import {Work} from '../mason'
import {notice} from '../shop'
import {pewter,townhouse} from './house'
import {origin,passage} from './plan'
import {demonstration} from './seat'
import {wagonBody} from './wagon'

export function buildSilkegade(parent:Group){
  const house={body:new Work(),trim:new Work()}
  townhouse(house)
  const {trim}=house
  notice(trim.group,'Købmager:42',trim.wood,trim.iron)
  house.body.finish(parent,'Silkegade No. 42',passage,172)
  trim.finish(parent,'I Stuen',passage,61)
  const sale={body:new Work(),trim:new Work()}
  wagonBody(sale)
  pewter(sale)
  sale.body.finish(parent,'Brædevognen',origin,35)
  sale.trim.finish(parent,'Vognbeslag',origin,28)
  return demonstration(parent)
}
