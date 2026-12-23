import {resurfacing} from './paving'
import {parade} from './square'
import type * as T from 'three'
import {Work} from '../mason'
import {monument} from './monument'
import {middle} from './site'

export function buildKongens(parent:T.Group){
  const plaza={body:new Work(),trim:new Work()}
  monument(plaza)
  parade(plaza)
  resurfacing(plaza)
  plaza.body.finish(parent,'Kongens Nytorv',middle,445)
  plaza.trim.finish(parent,'Hesten · gitter og kæder',middle,142)
}
