import {margins} from './margins'
import {forecourt} from './forecourt'
import {bridge,gardenGate} from './bridges'
import {duty} from './life'
import type {Group} from 'three'
import {Work} from '../mason'
import {gates,westGate} from './approaches'
import {facades} from './facades'
import {houses} from './houses'
import {halmtorv} from './halmtorv'
import {through} from './masonry'

export function buildPorte(areas:Group){
  for(const g of gates){
    forecourt(areas,g.f)
    const w={body:new Work(),trim:new Work()}
    through(w,g)
    facades(w,g)
    margins(w,g.f)
    houses(w,g===westGate)
    bridge(w,g)
    if(g===westGate)gardenGate(w)
    duty(w,g)
    const at=g.f.point(0,g.cross)
    w.body.finish(areas,g.name,at,540)
    w.trim.finish(areas,g.name+' · beslag og træværk',at,194)
  }
  halmtorv(areas)
}
