import type {Group} from 'three'
import {Work} from '../mason'
import {merchant} from './merchant'
import {quay} from './fronts'
import {cargo} from './landing'
import {quayRounds} from './duties'
import {houses} from './houses'
import {lille,lodging} from './lille'
import {fittings} from './shops'
import {buildHouse} from './street'

export function buildNyhavn(parent:Group){
  const work={body:new Work(),trim:new Work()}
  const shops=fittings(work)
  for(const h of lille){
    buildHouse(work,h,houses[h.lot])
    shops.front(h,houses[h.lot])
  }
  shops.finish()
  cargo(work)
  quayRounds()
  buildHouse(work,lodging,{floors:3,bays:2,eave:10.35,rise:3.595,paint:0xc2b39b,
    roof:0x9a4932,door:1,tavern:0,join:0x584134})
  merchant(work)
  const p=quay(119,17)
  work.body.finish(parent,'Lille Strandstræde',p,431)
  work.trim.finish(parent,'Nyhavn • rammer',p,123)
}
