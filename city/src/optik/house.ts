import type {Group} from 'three'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {centre} from './plan'
import {fittings} from './room'
import {signs} from './sign'
import {street} from './street'

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  street(outer)
  signs(outer.trim)
  outer.body.finish(parent,'Silkegade No. 46',centre,237)
  outer.trim.finish(parent,'De gyldne Briller',centre,63)
  const inner={body:new Work(),trim:new Work()}
  fittings(inner)
  inner.body.finish(parent,'Smidt & Hansens Værksted',centre,48)
  inner.trim.finish(parent,'Værkstedets Skabe',centre,31)
  polish(inner.body.group)
  polish(inner.trim.group)
}
