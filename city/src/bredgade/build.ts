import type {Group} from 'three'
import {Work} from '../mason'
import {baroque,oldCorner} from './east'
import {kanneworff} from './kanneworff'
import {paired} from './pair'
import {point} from './plan'
import {watch} from './watch'

export function buildBredgade(parent:Group){
  const body=new Work(),trim=new Work()
  const at=point(23.059,1.077),work={body,trim}
  paired(work)
  watch(work)
  oldCorner(work)
  baroque(work)
  kanneworff(parent)
  body.finish(parent,'Fra Hovedvagten til Store Kongensgade',at,330)
  trim.finish(parent,'Kongens Nytorv · nær',at,116)
}
