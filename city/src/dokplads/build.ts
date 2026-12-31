import type {Group} from 'three'
import {pt} from '../gammelholm/layout'
import {Work} from '../mason'
import {Textiles} from '../nyhavn/lodging/textiles'
import {limeYard} from './lime'
import {buildLaunch} from './launch'
import {sparRack,fittings} from './shore'
import {shipwright} from './shipwright'

export function buildDokplads(parent:Group){
  const w={body:new Work(),trim:new Work()}
  const cloth=new Textiles(),centre=pt(45,-28)
  buildLaunch(w,cloth)
  limeYard(w)
  sparRack(w,cloth)
  fittings(w)
  cloth.finish(w.body.group)
  w.body.finish(parent,'Gamle Dok · Arbejdspladsen',centre,252)
  w.trim.finish(parent,'Gamle Dok · Flækker og beslag',centre,108)
  return shipwright(parent)
}
