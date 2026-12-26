import {hedemanns,updateHoist} from './sugar'
import type {P} from '../geometry'
import {pump,updatePump} from './waterworks'
import type {Group} from 'three'
import {finishDomestic} from '../backyards/domestic'
import {tværgade,linenYard} from './gardens'
import {eckerts} from './carriages'
import {stiftelsen} from './housing'
import {joinery} from './joinery'
import {Work} from '../mason'
import {buildings} from './houses'
import {courts,zones} from './site'

export function buildBorgergade(parent:Group){
  for(const zone of zones){
    const w={body:new Work(),trim:new Work()}
    const {name,at}=courts[zone]
    buildings(w,zone)
    if(zone==='garden')tværgade(w)
    if(zone==='linen')linenYard(w)
    if(zone==='wheels')eckerts(w)
    if(zone==='machines'){pump(w);joinery(w)}
    if(zone==='sugar')hedemanns(w)
    if(zone==='relief')stiftelsen(w)
    finishDomestic(w.trim)
    w.body.finish(parent,name,at,416)
    w.trim.finish(parent,name+' · gaard',at,106)
  }
}

export function updateBorgergade(pos:P,time:number,dt:number){
  updatePump(pos,time,dt)
  updateHoist(pos,time,dt)
}
