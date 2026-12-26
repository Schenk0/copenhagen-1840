import type {Group} from 'three'
import {Chapel} from '../latin/craft'
import {source} from '../spirit/lights'
import {crown,exterior} from './fabric'
import {galleries,lustre,pews} from './gallery'
import {fittings} from './retable'
import {nave} from './site'

export function buildChurch(parent:Group){
  const church=new Chapel(),centre=nave.point(21,0)
  exterior(church)
  crown(church)
  source(church,'Garnisons window')
  church.body.finish(parent,'Garnisons Kirke',centre,628)
  church.trim.finish(parent,'Garnisons Kirke · portaler',centre,127)
  church.fine.finish(parent,'Garnisons Kirke · sprosser',centre,83)
  const naveWork=new Chapel()
  galleries(naveWork)
  pews(naveWork)
  fittings(naveWork)
  for(const x of [11.77,18.64,26.49,34.03])lustre(naveWork,nave,x,0,4.406,7.93,x===26.49?1.138:.871)
  naveWork.body.finish(parent,'Garnisons Kirke · skib',centre,129)
  naveWork.trim.finish(parent,'Garnisons Kirke · stolestader',centre,94)
  naveWork.fine.finish(parent,'Garnisons Kirke · alter',centre,62)
}
