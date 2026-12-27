import type {Group} from 'three'
import {promenade} from '../company'
import {onDuty} from '../holmen/yard/exterior'
import {Work} from '../mason'
import {dress} from '../models'
import {boundary} from './boundary'
import {exterior} from './church'
import {engineHouse} from './engine'
import {graveside} from './graves'
import {grounds} from './grounds'
import {lantern} from './lantern'
import {Lettering} from './lettering'
import {roof} from './roof'
import {centre,pt,route,street} from './site'

function morning(){
  const put=dress(street)
  onDuty(pt(6.78,-9.843),pt(6.57,-9.274),2,'stoop')
  put('pail',6.57,.032,-9.274,.51,1.116)
  put('broom',32.682,.032,-5.27,1.591,1,.216)
  onDuty(pt(-2.968,-39.374),pt(-4.33,-39.512),10,'wait')

  promenade(route([18.827,-4.331],[18.243,-8.399],[19.9,-10.98],[24.46,-13.02],
    [28.63,-15.46],[29.04,-16.88],[27.61,-17.67],[19,-16.52],[17.71,-16.6],[16.839,-17.263],
    [16.066,-17.073],[15.856,-15.91],[16.47,-11.6],[16.702,-4.568],[17.835,-2.536]),
    57,[{at:12.41,clothes:[3],pause:[30.517,6.6]}])
}

export function buildReformert(parent:Group){
  const w={body:new Work(),trim:new Work('honed'),fine:new Work('honed')}
  const letters=new Lettering()
  exterior(w,letters)
  roof(w)
  lantern(w)
  const yard={...w,body:new Work()}
  grounds(yard)
  engineHouse(yard)
  boundary(yard)
  graveside(yard,letters)
  letters.finish(w.fine)
  w.body.finish(parent,'Reformert Kirke',centre,680)
  yard.body.finish(parent,'Reformert Kirke · kirkegaard',centre,188)
  w.trim.finish(parent,'Reformert Kirke · stenhugger',centre,139)
  w.fine.finish(parent,'Reformert Kirke · detaljer',centre,72)
  morning()
}
