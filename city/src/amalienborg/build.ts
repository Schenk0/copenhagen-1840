import type {Group} from 'three'
import {carriage,pair} from '../exercits/coach'
import {onDuty} from '../holmen/yard/exterior'
import {Work} from '../mason'
import {prop} from '../world'
import {monument} from './bronze'
import {palace} from './facade'
import {gardens} from './garden'
import {household,visitors} from './life'
import {berlin,palaces,pt,rectangle} from './site'
import {bridge,ranges} from './wings'

export let updateAmalienborg:ReturnType<typeof pair>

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
  const coach={body:new Work(),trim:new Work()}
  carriage(coach,berlin,0x293449)
  const centre=berlin.point(2.1,0)
  coach.body.finish(parent,'Vognen ved Schacks Palæ',centre,95)
  coach.trim.finish(parent,'Vognens beslag',centre,45)
  prop(rectangle(berlin,.303,0,4.217,1.942))
  prop(rectangle(berlin,4.592,0,2.966,2.014))
  onDuty(berlin.point(5.358,1.383),berlin.point(5.52,.493),23,'tend')
  onDuty(berlin.point(-.36,1.5),berlin.point(0,.625),12,'wait')
  updateAmalienborg=pair(parent,berlin)
  visitors()
}
