import type {Group} from 'three'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {rounded} from './corner'
import {guest} from './guest'
import {inn} from './inn'
import {centre,chamber,quist} from './plan'

export function house(parent:Group){
  const corner={body:new Work(),trim:new Work()}
  rounded(corner)
  corner.body.finish(parent,'Hjørnet af Fiolstræde',quist.centreBay,208)
  corner.trim.finish(parent,'Quists Hjørne',quist.centreBay,59)
  const street={body:new Work(),trim:new Work()}
  inn(street)
  street.body.finish(parent,'Tvermoes’s Gaard',centre,218)
  street.trim.finish(parent,'Rosengaarden 126 & 127',centre,64)
  const inner={body:new Work(),trim:new Work()}
  const cloth=new Textiles()
  guest(inner,cloth)
  cloth.finish(inner.body.group)
  inner.body.finish(parent,'Gæstekammeret',chamber,49)
  inner.trim.finish(parent,'Himmelsengen',chamber,31)
}
