import type * as T from 'three'
import {Work} from '../../mason'
import {sunrise} from '../theatre/figures'
import {portico} from './facades'
import {front,middle} from './plan'
import {callers,roofs} from './yard'

export function buildHarsdorff(parent:T.Group){
  const work={body:new Work('honed'),trim:new Work('honed')}
  portico(work)
  roofs(work)
  sunrise(work.body.group)
  callers()
  const at=front.point(middle,-8.129)
  work.body.finish(parent,'Harsdorffs Huus',at,469)
  work.trim.finish(parent,'Kannelerede pilastre',at,166)
}
