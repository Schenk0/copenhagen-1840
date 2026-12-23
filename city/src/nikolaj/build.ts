import {DoubleSide,type Group, MeshBasicMaterial} from 'three'
import {Tower} from './masonry'
import {resident} from '../crowd'
import {axis,centre,pt,watch} from './site'
import {upper} from './upper'
import {lower} from './lower'
import {flights} from './flights'
import {equipment} from './equipment'
import {fireEquipment} from './fire'
import {station} from './station'
import {supports} from './supports'
import {loggia} from './loggia'
import {market} from './market'
import {earth} from './earth'
import {store} from './keeper'
import {yard} from './yard'
import {visitors} from './visitors'
import {houses} from './elevations'

export function buildWatchTower(parent:Group){
  const w=new Tower()
  upper(w)
  lower(w)
  supports(w)
  loggia(w)
  flights(w)
  station(w)
  equipment(w)
  fireEquipment(w)
  const source=w.windows.mesh(w.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(source){
    source.visible=false
    source.name='St. Nicolai window'
  }
  w.body.finish(parent,'St. Nicolai · taarn',centre,734)
  w.dress.finish(parent,'St. Nicolai · murværk',centre,258)
  w.close.finish(parent,'St. Nicolai · portal',centre,109)
  w.room.finish(parent,'St. Nicolai · vagt',centre,132)
  w.fittings.finish(parent,'St. Nicolai · udstyr',centre,84)
}

export function buildNikolaj(parent:Group){
  buildWatchTower(parent)
  market(parent)
  earth(parent)
  store(parent)
  yard(parent)
  visitors()
  houses(parent)
  resident(pt(5.245,-2.262),Math.atan2(axis.dx,axis.dz)-.223,23,'watch',watch+.145)
}
