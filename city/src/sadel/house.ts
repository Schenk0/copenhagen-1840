import {DoubleSide,MeshStandardMaterial,type Group} from 'three'
import {Batch} from '../geometry'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {supplies} from './bench'
import {clamp} from './clamp'
import {harness} from './harness'
import {centre} from './plan'
import {fittings} from './room'
import {saddles} from './saddles'
import {horseHead} from './sign'
import {street} from './street'

const leather=new MeshStandardMaterial({vertexColors:true,side:DoubleSide,roughness:.431})

export function house(parent:Group){
  const outer={body:new Work(),trim:new Work()}
  street(outer)
  horseHead(outer.trim)
  outer.body.finish(parent,'Hyskenstræde No. 145',centre,217)
  outer.trim.finish(parent,'Den forgyldte Hest',centre,63)
  const inner={body:new Work(),trim:new Work()}
  const hide=new Batch()
  fittings(inner)
  saddles(inner.trim,hide)
  harness(inner.trim,hide)
  supplies(inner.trim,hide)
  clamp(inner.trim,hide)
  hide.mesh(inner.trim.group,leather)
  inner.body.finish(parent,'Værkstedet',centre,48)
  inner.trim.finish(parent,'Sadelmagerens Arbejde',centre,32)
  polish(inner.body.group)
  polish(inner.trim.group)
}
