import type {Group} from 'three'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {centre} from './plan'
import {cellarRoom} from './room'
import {cellarSteps,frontWall} from './threshold'

export function cellarShell(group:Group){
  const b=new Work()
  frontWall(b)
  cellarSteps(b)
  cellarRoom(group,b)
  b.finish(group,'Sæbekælderen',centre,104)
  polish(b.group)
}
