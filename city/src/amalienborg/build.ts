import type {Group} from 'three'
import {Work} from '../mason'
import {monument} from './bronze'
import {palace} from './facade'
import {gardens} from './garden'
import {household,visitors} from './life'
import {palaces,pt} from './site'
import {bridge,ranges} from './wings'

export function buildAmalienborg(parent:Group){
  for(const h of palaces){
    const w={body:new Work(),trim:new Work()}
    palace(w,h)
    ranges(w,h)
    gardens(w,h)
    household(parent,w,h)
    w.body.finish(parent,h.site.name,h.at(53,53),739)
    w.trim.finish(parent,h.site.name+' · murværk',h.at(53,53),97)
  }
  const columns={body:new Work(),trim:new Work()}
  bridge(columns)
  columns.body.finish(parent,'Harsdorffs Kolonnade',pt(-66,0),494)
  columns.trim.finish(parent,'Harsdorffs Kolonnade · træværk',pt(-66,0),86)
  const king={body:new Work('honed'),trim:new Work('honed')}
  monument(king)
  king.body.finish(parent,'Frederik den Femte',pt(0,0),471)
  king.trim.finish(parent,'Frederik den Femte · gitter',pt(0,0),95)
  visitors()
}
