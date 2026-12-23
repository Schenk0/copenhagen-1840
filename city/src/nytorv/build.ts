import {Group} from 'three'
import {Chapel} from '../latin/craft'
import {connections} from './arch'
import {prison} from './prison'
import {watch} from './watch'
import {vestibule} from './vestibule'
import {alleys} from './paving'
import {service} from './service'
import {morning} from './walk'
import {portico} from './temple'
import {wings} from './wings'
import {buildFountain} from './fountain'
import {poultry} from './poultry'
import {north} from './north'
import {vestergade} from './inn'
import {pt} from './site'

export function buildNytorv(parent:Group){
  const court=new Group(),centre=pt(0,-11.641)
  court.name='Raad- og Domhuset'
  parent.add(court)
  const w=new Chapel()
  portico(w)
  wings(w)
  connections(w)
  prison(w)
  watch(w)
  service(w)
  alleys(w)
  morning()
  vestibule(court)
  buildFountain(parent)
  poultry(parent)
  north(parent)
  vestergade(parent)
  w.body.finish(court,'Domhuset · Nytorv',centre,413)
  w.trim.finish(court,'Domhuset · gesimser',centre,148)
  w.fine.finish(court,'Domhuset · kapitæler',centre,97)
}
