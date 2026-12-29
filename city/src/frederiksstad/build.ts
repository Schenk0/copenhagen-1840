import type {Group} from 'three'
import {Chapel} from '../latin/craft'
import {Work} from '../mason'
import {pairedHouses,hospital} from './buildings'
import {mansions} from './courts'
import {buildersYard,common,privateGarden} from './green'
import {greenCourt,quarter} from './life'
import {marbleChurch} from './ruin'
import {weatherChurch} from './ruinStone'
import {centrePoint} from './ruinPlan'
import {lawn,pt} from './site'
import {workshops} from './workshops'

export function buildFrederiksstad(parent:Group){
  const church={body:new Work('honed'),trim:new Work('honed')}
  marbleChurch(church)
  church.body.finish(parent,'Marmorkirkens Ruin',centrePoint,718)
  church.trim.finish(parent,'Marmorkirken · marmor',centrePoint,89)
  weatherChurch(church)

  const yard={body:new Work(),trim:new Work()}
  workshops(yard)
  buildersYard(yard)
  quarter()
  yard.body.finish(parent,'Marmorpladsen',centrePoint,341)
  yard.trim.finish(parent,'Marmorpladsen · værksteder',centrePoint,121)

  const hospitalWorks=new Chapel()
  hospital(hospitalWorks)
  common(hospitalWorks)
  greenCourt(hospitalWorks)
  hospitalWorks.body.finish(parent,'Frederiks Hospital',lawn(0,0),494)
  hospitalWorks.trim.finish(parent,'Frederiks Hospital · inventar',lawn(0,0),126)

  for(const m of mansions){
    const w={body:new Work(),trim:new Work()}
    const c=pt(m.s*47,142),name=m.s>0?'Bernstorffs Palæ':'Dehns Palæ'
    pairedHouses(w,m)
    privateGarden(w,m.s)
    w.body.finish(parent,name,c,517)
    w.trim.finish(parent,name+' · udsmykning',c,97)
  }
}
