import {game,players} from './play'
import {onDuty} from '../holmen/yard/exterior'
import {fountain} from './fountain'
import {visitors} from './visitors'
import {street} from './street'
import {kitchen} from './kitchen'
import {fishpond} from './pond'
import type {Group} from 'three'
import {Work} from '../mason'
import {pavilion} from './pavilion'
import {loge} from './site'

export function buildKingsGarden(parent:Group){
  const shore={body:new Work(),trim:new Work()}
  fishpond(shore)
  shore.body.finish(parent,'Fiskedammen',loge.point(-36,-34),442)
  shore.trim.finish(parent,'Ved Vandet',loge.point(-36,-34),215)
  kitchen(parent)
  fountain(parent)
  street(parent)
  visitors(parent)
  const body=new Work(),trim=new Work(),fine=new Work()
  pavilion({body,trim,fine})
  const centre=loge.point(0,-3)
  body.finish(parent,'Herkuleslogen',centre,503)
  trim.finish(parent,'Harsdorffs facade',centre,174)
  fine.finish(parent,'Marmoret',centre,83)
  onDuty(players[0],players[1],8,'throw')
  onDuty(players[1],players[0],17,'catch')
  return game(parent)
}
