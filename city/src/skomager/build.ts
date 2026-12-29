import type {Group} from 'three'
import {dress} from '../models'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {skomager} from '../shopfront'
import {shoemaking} from './bench'
import {cuttingTable} from './cutting'
import {hides} from './hides'
import {shoemakerRoom} from './room'
import {shoes} from './stock'

export function workshop(group:Group){
  const trim=new Work()
  const sill=shoemakerRoom(group,trim)
  shoes(trim,sill)
  shoemaking(trim)
  cuttingTable(trim)
  hides(trim)
  const {f,floor}=skomager
  const put=dress(f)
  put('chest',.567,floor,-7.59,.094,.971)
  put('broom',.53,floor,-6.754,.942)
  put('case',5.38,floor+1.972,-8.12,.044,1.08)
  put('wicker',6.801,floor+1.972,-8.128,-.107,.823)
  trim.finish(group,'Skomagerens Værksted',skomager.centre,29)
  polish(trim.group)
}
