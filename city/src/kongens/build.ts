import {chainGame} from './chains'
import {callers} from './callers'
import {buildAngleterre} from './angleterre'
import {cabs} from './rank'
import {buildHarsdorff} from './harsdorff/build'
import {observers} from './study/figures'
import {buildStudy} from './study/build'
import type {P} from '../geometry'
import {waiting} from './theatre/carriage'
import {buildTheatre} from './theatre/build'
import {resurfacing} from './paving'
import {crossings} from './square'
import type * as T from 'three'
import {Work} from '../mason'
import {monument} from './monument'
import {crown,middle} from './site'

let arrivals:ReturnType<typeof waiting>[]=[]
export function animateKongens(clock:number,pos:P){
  for(const update of arrivals)update(clock,pos)
}

export function buildKongens(parent:T.Group){
  buildTheatre(parent)
  buildStudy(parent)
  observers()
  buildHarsdorff(parent)
  buildAngleterre(parent)
  arrivals=[chainGame(parent),waiting(parent),...cabs.map(c=>waiting(parent,c))]
  const plaza={body:new Work(),trim:new Work()}
  monument(plaza)
  for(const w of [plaza.body,plaza.trim]){
    w.group.position.y=crown
    w.group.updateMatrix()
  }
  plaza.body.finish(parent,'Hesten',middle,445)
  plaza.trim.finish(parent,'Hesten · gitter og kæder',middle,142)
  crossings()
  callers()
  const works={body:new Work(),trim:new Work()}
  resurfacing(works)
  works.body.finish(parent,'Kongens Nytorv',middle,445)
  works.trim.finish(parent,'Schæfferhøj · brosten',middle,142)
}
