import type {Group} from 'three'
import {resident} from '../crowd'
import {Work} from '../mason'
import {polish} from '../nyhavn/lodging/polish'
import {hangingSign} from './brig'
import {house} from './house'
import {centre,point,shopWindows,visitor} from './plan'
import {demonstration} from './show'
import {printShop} from './stock'
import {displays} from './toys'

export function buildFrimand(parent:Group){
  house(parent)
  const goods=new Work()
  hangingSign(goods)
  displays(goods)
  printShop(goods)
  goods.finish(parent,'Legetøi og Søkaarter',centre,44)
  polish(goods.group)
  const [x,z]=point(shopWindows[1].x,.414)
  resident(visitor,Math.atan2(x-visitor[0],z-visitor[1]),19,'watch')
  return demonstration(parent)
}
