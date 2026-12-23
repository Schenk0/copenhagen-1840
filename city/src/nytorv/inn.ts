import type {Group} from 'three'
import {Chapel} from '../latin/craft'
import {gallery} from './gallery'
import {spices} from './holm'
import {innName} from './innPlan'
import {lassen} from './obel'
import {pt} from './site'
import {stables} from './stable'

export function vestergade(parent:Group){
  const w=new Chapel()
  lassen(w)
  gallery(w)
  spices(w)
  stables(w,parent)
  const at=pt(-153.794,-46.191)
  w.body.finish(parent,innName,at,312)
  w.trim.finish(parent,innName+' · sidehuset',at,103)
  w.fine.finish(parent,innName+' · staldene',at,69)
}
