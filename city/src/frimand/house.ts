import type {Group} from 'three'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {proscenium} from './frame'
import {centre} from './plan'
import {fittings} from './room'
import {street} from './street'

export function house(parent:Group){
  const outside={body:new Work(),trim:new Work()}
  street(outside)
  outside.body.finish(parent,'Store Kjøbmagergade No. 68',centre,273)
  outside.trim.finish(parent,'Vinduerne',centre,53)
  const inside={body:new Work(),trim:new Work()}
  fittings(inside)
  proscenium(inside)
  inside.body.finish(parent,'Blankensteiners Boutik',centre,42)
  inside.trim.finish(parent,'Theatret',centre,28)
  polish(inside.body.group)
  polish(inside.trim.group)
}
