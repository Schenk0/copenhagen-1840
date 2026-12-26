import type {Group} from 'three'
import {baths} from './bath'
import {post,steamMill} from './mills'
import {walk} from './walk'

export function buildVestervold(areas:Group){
  walk(areas)
  baths(areas)
  steamMill(areas)
  return post(areas)
}
