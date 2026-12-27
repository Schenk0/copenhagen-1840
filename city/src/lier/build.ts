import type {Group} from 'three'
import {Work} from '../mason'
import {fronts} from './fronts'
import {passages} from './passages'
import {centre,houses} from './plan'
import {roof} from './roofs'
import {lesson} from './school'
import {yard} from './yard'

export function buildLier(parent:Group){
  const work={body:new Work(),trim:new Work()}
  for(const h of houses){
    fronts(work,h)
    roof(work.body,h)
  }
  passages(work)
  yard(work.trim)
  work.body.finish(parent,'Liers Huse',centre,354)
  work.trim.finish(parent,'Portene paa Nørrevold',centre,67)
  return lesson(parent)
}
