import type {Group} from 'three'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {drapes} from './linen'
import {centre} from './plan'
import {linenPress} from './press'
import {fittings} from './room'
import {street} from './street'

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  street(outer)
  outer.body.finish(parent,'Peder Madsens Gang No. 313',centre,194)
  outer.trim.finish(parent,'Hjørnet af Pistolstræde',centre,62)
  const inner={body:new Work(),trim:new Work()}
  const cloth=new Textiles()
  fittings(inner,cloth)
  linenPress(inner)
  drapes(inner,cloth)
  cloth.finish(inner.body.group)
  inner.body.finish(parent,'Stuen',centre,48)
  inner.trim.finish(parent,'Ved Sybordet',centre,31)
}
