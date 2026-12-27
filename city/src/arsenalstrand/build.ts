import type {Group} from 'three'
import {yaw} from '../fladen/kit'
import {traffic} from '../hyre/channel'
import {Work} from '../mason'
import {barge,mudBoat,shelter} from './barge'
import {ladder} from './ladder'
import {horseMill} from './mill'
import {bank,hull,lighter} from './plan'
import {shore} from './shore'

export function buildArsenalstrand(parent:Group){
  const body=new Work(),trim=new Work(),w={body,trim}
  barge(w)
  shelter(w)
  ladder(w)
  mudBoat(w)
  shore(w)
  traffic.add(hull.point(0,0),-yaw(hull),17.58,4.252)
  traffic.add(lighter.point(0,0),-yaw(lighter),10.686,1.845)
  body.finish(parent,'Søbaggen',bank.point(0,0),295)
  trim.finish(parent,'Søbaggen · Tovværk',bank.point(0,0),92)
  return horseMill(parent)
}
