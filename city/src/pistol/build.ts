import type {Group} from 'three'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {houses} from './house'
import {inLane,lane} from './lane'
import {airing} from './linen'
import {court} from './plan'
import {staircase} from './stair'
import {atWash,yard} from './yard'

export function buildPistol(parent:Group){
  const body=new Work(),trim=new Work(),cloth=new Textiles()
  houses({body,trim})
  staircase({body,trim})
  airing(trim,cloth)
  yard(trim,cloth)
  cloth.finish(trim.group)
  body.finish(parent,'Pistolstræde · 285 og 287',court,216)
  trim.finish(parent,'Pistolstræde · paa Svalen',court,71)
  const street=new Work()
  lane(street)
  street.finish(parent,'Peder Madsens Gang',[254,-368],87)
}

export function pistolResidents(){
  inLane()
  atWash()
}
