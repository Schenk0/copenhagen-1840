import {DoubleSide,type Group,MeshBasicMaterial} from 'three'
import {Chapel} from './craft'
import {burialChapels} from './kapel'
import {rectory} from './parsonage'
import {boundary} from './petriWalls'
import {memorials} from './petriMemorials'
import {burialGround} from './petriGarden'
import {pt} from './petriSite'
import {masonry} from './petriStone'
import {ribVaults} from './petriNave'
import {tower} from './petriTower'
import {floor} from './petriFloor'
import {reredos} from './petriAltar'
import {furnishings} from './petriPews'
import {galleries} from './petriGallery'
import {bronzeWork} from './petriBronze'
import {portal} from './petriPortal'
import {steeple} from './petriSpire'

export function buildPetri(parent:Group){
  burialChapels(parent)
  const yard=new Chapel(),garden=pt(-24.731,8.48)
  rectory(yard)
  boundary(yard)
  burialGround(yard.body,yard.trim)
  memorials(yard)
  yard.body.finish(parent,'Sankt Petri · mure og præstegård',garden,252)
  yard.trim.finish(parent,'Sankt Petri · kirkegård',garden,154)
  yard.fine.finish(parent,'Sankt Petri · indgange',garden,115)
  const church=new Chapel(),centre=pt(0,0)
  masonry(church)
  tower(church)
  steeple(church)
  portal(church)
  const inside=new Chapel()
  ribVaults(inside)
  floor(inside)
  reredos(inside)
  furnishings(inside)
  galleries(inside)
  bronzeWork(inside)
  inside.body.finish(parent,'Sankt Petri · hvælv',centre,127)
  inside.trim.finish(parent,'Sankt Petri · pulpitur',centre,98)
  inside.fine.finish(parent,'Sankt Petri · stoleværk',centre,73)
  const sources=church.windows.mesh(church.body.group,new MeshBasicMaterial({side:DoubleSide,vertexColors:true}),false)
  if(sources){
    sources.name='Sankt Petri window'
    sources.visible=false
  }
  church.body.finish(parent,'Sankt Petri · kirke',centre,665)
  church.trim.finish(parent,'Sankt Petri · murværk',centre,184)
  church.fine.finish(parent,'Sankt Petri · sprosser',centre,113)
}
