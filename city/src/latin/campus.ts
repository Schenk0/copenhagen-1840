import {gardens,grounds,plazaEdges} from './grounds'
import type {Group} from 'three'
import {cp} from './campusPlan'
import {Chapel} from './craft'
import {university} from './university'
import {metropolitan} from './metropolitan'
import {quarter} from './college'

export function buildCampus(parent:Group){
  const u=new Chapel(),a=cp(0,8.48)
  university(u)
  plazaEdges(u.trim)
  u.body.finish(parent,'Universitetet · Hovedbygningen',a,468)
  u.trim.finish(parent,'Universitetet · Mallings port',a,164)
  u.fine.finish(parent,'Universitetet · vinduer',a,108)

  const q=new Chapel(),c=cp(0,51.358)
  quarter(q)
  grounds(q.body)
  gardens(q.trim)
  q.body.finish(parent,'Universitetet · Konsistoriegården',c,416)
  q.trim.finish(parent,'Universitetet · Kommunitetet',c,171)
  q.fine.finish(parent,'Universitetet · enkeltheder',c,116)

  const m=new Chapel(),s=cp(63.519,-27.652)
  metropolitan(m)
  m.body.finish(parent,'Metropolitanskolen',s,392)
  m.trim.finish(parent,'Metropolitanskolen · galleriet',s,126)
  m.fine.finish(parent,'Metropolitanskolen · vinduer',s,79)
}
