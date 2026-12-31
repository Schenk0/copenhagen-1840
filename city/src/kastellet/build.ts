import {outworks} from '../frederik77/posts'
import {quarter} from '../frederik77/yard'
import {duty} from './life'
import type {Group} from 'three'
import {postMill} from '../defence/post'
import {blades} from '../defence/sails'
import {courts,project} from './buildings'
import {ground} from './ground'
import {gatesAndBridge} from './gates'
import {mill} from './plan'
import {chapel} from './chapel'

export function buildKastellet(parent:Group){
  ground(parent)
  courts(parent)
  chapel(parent)
  gatesAndBridge(parent)
  duty(parent)
  quarter(parent)
  outworks(parent)
  project(parent,mill.name,[742,-1616],work=>postMill(work,mill,3),1460)
  return blades(parent,mill,3)
}
