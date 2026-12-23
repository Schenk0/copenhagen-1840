import {type Group} from 'three'
import {Work} from '../mason'
import {pt} from './site'
import {planting} from './grass'
import {walls} from './walls'
import {graves} from './stones'

export function yard(parent:Group){
  const b=new Work(),t=new Work()
  walls(b,t)
  graves(b,t)
  planting(b,t)
  b.finish(parent,'Vor Frelsers · kirkegaard',pt(22,0),383)
  t.finish(parent,'Vor Frelsers · gravsteder',pt(22,0),128)
}
