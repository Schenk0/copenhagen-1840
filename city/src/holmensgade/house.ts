import type {Group} from 'three'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {goods} from './goods'
import {loom} from './loom'
import {centre} from './plan'
import {interior,shell} from './shell'

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  shell(outer)
  outer.body.finish(parent,'Laxegade No. 215',centre,204)
  outer.trim.finish(parent,'Lunds Vinduer',centre,61)
  const inner={body:new Work(),trim:new Work()},cloth=new Textiles()
  interior(inner)
  goods(inner,cloth)
  loom(inner,cloth)
  cloth.finish(inner.body.group)
  inner.body.finish(parent,'Strømpefabriken',centre,48)
  inner.trim.finish(parent,'Strømpestolens Naale',centre,24)
}
