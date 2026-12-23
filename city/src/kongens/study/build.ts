import type * as T from 'three'
import {Work} from '../../mason'
import {polish} from '../../nyhavn/lodging/polish'
import {Textiles} from '../../nyhavn/lodging/textiles'
import {apparatus} from './camera'
import {shades} from './sunshade'
import {fittings} from './fittings'
import {foundry} from './front'
import {rooms} from './rooms'
import {middle,point} from './site'
import {yard} from './yard'

export function buildStudy(parent:T.Group){
  const work={body:new Work(),trim:new Work()}
  foundry(work)
  yard(work)
  const here=point(middle,12)
  work.body.finish(parent,'Gjethuset',here,511)
  work.trim.finish(parent,'Gjethusets frontispice',here,169)
  const lab={body:new Work(),trim:new Work()}
  rooms(lab)
  fittings(lab)
  const cloth=new Textiles()
  shades(lab,cloth)
  apparatus(lab,cloth)
  cloth.finish(lab.body.group)
  lab.body.finish(parent,'Den militære Høiskole',here,111)
  lab.trim.finish(parent,'Salen',here,86)
  for(const w of [lab.body,lab.trim])polish(w.group)
  for(const w of [work.body,lab.body]){
    for(const item of w.group.children)if(item.name.endsWith(' crownGlass'))item.name='Study window'
  }
}
