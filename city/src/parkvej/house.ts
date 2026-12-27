import type {Group} from 'three'
import {Work} from '../mason'
import {tenement} from './front'
import {axle,centre} from './plan'
import {smithshed} from './shed'

export function house(parent:Group){
  const front={body:new Work(),trim:new Work()}
  tenement(front)
  front.body.finish(parent,'Gothersgade No. 6',centre,193)
  front.trim.finish(parent,'Ved Hjulet',centre,67)

  const yard={body:new Work(),trim:new Work()}
  smithshed(yard)
  yard.body.finish(parent,'Smedjen',axle,126)
  yard.trim.finish(parent,'Essen',axle,46)
}
