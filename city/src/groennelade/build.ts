import type {Group} from 'three'
import {MarketCloth} from '../marketCloth'
import {Work} from '../mason'
import {families,households} from './corner'
import {corner,stores} from './site'
import {artillery} from './stores'

export function buildGroennelade(parent:Group){
  const yard={body:new Work(),trim:new Work()}
  const linen=new MarketCloth()
  artillery(yard,linen)
  households(yard,linen,[35,36,37])
  linen.mesh(yard.body.group)
  yard.body.finish(parent,'Grønlands Gade',stores.point(33,-5),213)
  yard.trim.finish(parent,'Grønlands Gade · hjul',stores.point(33,-5),117)
  const south={body:new Work(),trim:new Work()}
  const wash=families(parent,south)
  south.body.finish(parent,'Ved Leopardlængen',corner.point(31,2),211)
  south.trim.finish(parent,'Ved Leopardlængen · blomster',corner.point(31,2),106)
  return wash
}
