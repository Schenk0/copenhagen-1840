import type {Group} from 'three'
import {Batch} from '../geometry'
import {Work} from '../mason'
import {pt} from './plan'
import {remainingWalls} from './structure'
import {builders} from './builders'
import {scaffolds} from './scaffolds'
import {portal} from './gate'
import {stripped} from './plaster'
import {spoil} from './spoil'

export function buildVogngaard(parent:Group){
  const w={body:new Work(),trim:new Work()}
  const skin=new Batch()
  const at=pt(0,21)
  remainingWalls(w,skin)
  portal(w,skin)
  scaffolds(w)
  builders(w)
  spoil(w.trim.group)
  const surface=skin.mesh(w.body.group,stripped)
  if(surface)surface.name='Exposed plaster'
  w.body.finish(parent,'Vogngaarden',at,471)
  w.trim.finish(parent,'Vogngaarden · Brickwork and staging',at,128)
}
