import {contacts} from './contacts'
import {oldBoard} from './board'
import type {Group} from 'three'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {centre} from './plan'
import {cellarShell} from './shell'
import {soapCounter} from './scoop'
import {soapGoods} from './goods'

export function soapCellar(group:Group){
  cellarShell(group)
  const b=new Work()
  soapCounter(b)
  soapGoods(b)
  oldBoard(b)
  contacts(b.group)
  b.finish(group,'Sæbehandel',centre,26)
  polish(b.group)
}
