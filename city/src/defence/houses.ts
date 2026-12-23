import type {Group} from 'three'
import {Work} from '../mason'
import {buildWing,type Exterior} from '../wing'
import {cottages} from './yard'
import {deck} from './site'

export function millers(parent:Group){
  for(const [i,house] of cottages.entries()){
    const work={body:new Work(),trim:new Work()}
    const long=i!==1
    const base:Exterior={family:'render',colour:i===2?0xc2b293:long?0xc2a879:0xa9957d,
      sash:0xc9be9a,cap:0xd9ccb0,wood:0x4e5243,bays:long?7:4,rows:long?[[.916,2.528]]:[[1.152,2.099]]}
    buildWing(work,house,{
      front:{...base,door:long?[3]:[1,2],shutter:long?[0,1,5,6]:[]},
      back:{...base,bays:long?6:3},end:{...base,bays:long?3:2},
      roof:{high:long?3.339:2.872,rise:long?3.141:2.793,hip:.853,
        tile:i===1?0x874432:0x92573e,dormers:long?[5.633,12.113]:[],stacks:long?[.206,.71]:[.26]}
    },295+i)
    const at=house.axis.point(0,0)
    work.body.finish(parent,'Møllerbolig',at,499)
    work.trim.finish(parent,'Møllerbolig • karme',at,125)
    for(const w of [work.body,work.trim]){
      w.group.position.y=deck
      w.group.updateMatrix()
    }
  }
}
