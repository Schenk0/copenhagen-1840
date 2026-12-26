import type {Group} from 'three'
import {Work} from '../mason'
import {husar} from './barracks'
import {meadow} from './grounds'
import {buildMagasin} from './magasin'
import {pt} from './site'
import {duty} from './life'

export function buildOestervold(parent:Group){
  buildMagasin(parent)
  meadow(parent)
  const body=new Work(),trim=new Work(),centre=pt(337,35)
  husar({body,trim})
  duty({body,trim},parent)
  body.finish(parent,'Husarkasernen',centre,503)
  trim.finish(parent,'Husarkasernen · staldene',centre,159)
}
