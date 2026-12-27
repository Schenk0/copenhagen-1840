import type {Group} from 'three'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {fittings} from './office'
import {parcel} from './parcel'
import {centre} from './plan'
import {interior,wing} from './wing'

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  parcel(outer)
  wing(outer)
  outer.body.finish(parent,'Østergade No. 63',centre,226)
  outer.trim.finish(parent,'Porten til Adresse-Contoiret',centre,67)
  const inner={body:new Work(),trim:new Work()},cloth=new Textiles()
  interior(inner,cloth)
  fittings(inner)
  cloth.finish(inner.body.group)
  inner.body.finish(parent,'Adresse-Contoiret',centre,41)
  inner.trim.finish(parent,'Ved Skranken',centre,23)
}
