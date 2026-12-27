import type {Group} from 'three'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {cabinet} from './cabinet'
import {house} from './house'
import {instruments} from './instruments'
import {centre} from './plan'
import {displays} from './stock'
import {telescopes} from './telescope'
import {grinding,polishingBench} from './worker'

export function buildOptik(parent:Group){
  house(parent)
  const stock=new Work()
  instruments(stock)
  telescopes(stock)
  polishingBench(stock)
  displays(stock)
  cabinet(stock)
  stock.finish(parent,'Kikkerter og mathematiske Instrumenter',centre,36)
  polish(stock.group)
  return grinding(parent)
}
