import {exercises} from './guard'
import {kommandant} from './command'
import {portbygning} from './westGate'
import {approach} from './streetGate'
import {outings} from './outings'
import {greenBridge} from './bridge'
import {barracks,rails} from './yard'
import {lawns} from './lots'
import type {Group} from 'three'
import {Work} from '../mason'
import {centre,pt} from './site'
import {roofs} from './lead'
import {structure} from './structure'
import {redwash} from './wash'

export function buildRosenborg(parent:Group){
  const body=new Work(),detail=new Work(),relief=new Work()
  const w={body,detail,relief}
  structure(w)
  roofs(w)
  outings()
  greenBridge(parent)
  const yard={body:new Work(),trim:new Work()}
  barracks(yard)
  approach(yard)
  portbygning(yard)
  kommandant(yard)
  yard.body.finish(parent,'Fodgardens Caserne',pt(-73,-119),505)
  yard.trim.finish(parent,'Vagten',pt(-73,-119),182)
  const fence={body:new Work(),trim:new Work()}
  for(const path of lawns)rails(fence,path,0xc0ad8e)
  fence.body.finish(parent,'Havens Hegn',pt(68,51),209)
  fence.trim.finish(parent,'Hegnsstolper',pt(68,51),82)
  const masonry=body.get('red').mesh(body.group,redwash)
  if(masonry)masonry.name='Rosenborg · rød kalk'
  body.finish(parent,'Rosenborg Slot',centre,961)
  detail.finish(parent,'Rosenborg · stenarbejde',centre,202)
  relief.finish(parent,'Rosenborg · masker',centre,73)
  return exercises(parent)
}
