import {buildHarsdorff} from './harsdorff/build'
import {observers} from './study/figures'
import {buildStudy} from './study/build'
import type {P} from '../geometry'
import {waiting} from './theatre/carriage'
import {buildTheatre} from './theatre/build'
import {resurfacing} from './paving'
import {parade} from './square'
import type * as T from 'three'
import {Work} from '../mason'
import {monument} from './monument'
import {middle} from './site'

let arrivals:ReturnType<typeof waiting>
export function animateKongens(clock:number,pos:P){
  arrivals(clock,pos)
}

export function buildKongens(parent:T.Group){
  buildTheatre(parent)
  buildStudy(parent)
  observers()
  buildHarsdorff(parent)
  arrivals=waiting(parent)
  const plaza={body:new Work(),trim:new Work()}
  monument(plaza)
  parade(plaza)
  resurfacing(plaza)
  plaza.body.finish(parent,'Kongens Nytorv',middle,445)
  plaza.trim.finish(parent,'Hesten · gitter og kæder',middle,142)
}
