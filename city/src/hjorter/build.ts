import type {Group} from 'three'
import {Work} from '../mason'
import {diligence} from './coach'
import {tend} from './groom'
import {houses} from './houses'
import {inn,stall} from './plan'
import {stable} from './stable'

// Build after the horses and costumes load, before arranging street
// stock. The rider system owns the horse. Only the groom needs a tick.
export function buildHjorter(parent:Group){
  const street={body:new Work(),trim:new Work()}
  houses(street)
  diligence(street)
  const here=inn.point(.127,-6.41)
  street.body.finish(parent,'Vestergade 11 og 12',here,326)
  street.trim.finish(parent,'Tre Hjorter',here,51)
  const yard={body:new Work(),trim:new Work()}
  stable(yard)
  const there=stall.point(3.9,-1.813)
  yard.body.finish(parent,'Stald og Høloft',there,129)
  yard.trim.finish(parent,'Seletøj',there,39)
  return tend(parent)
}
