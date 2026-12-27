import type {Group} from 'three'
import {resident} from '../crowd'
import {Yard} from '../faelled/yard'
import type {P} from '../geometry'
import {groundContact} from '../traffic'
import {lakeside} from './bank'
import {cottage} from './cottage'
import {equipment} from './gear'
import {rescueHouse} from './shed'
import {deck,face,grounds,keeper,lineHand,passage,shed,workingAngle} from './site'

function faceTowards(a:P,b:P){return Math.atan2(b[0]-a[0],b[1]-a[1])}

export function buildPeblinge(parent:Group){
  const w=new Yard()
  cottage(w)
  rescueHouse(w)
  equipment(w)
  lakeside(w)
  const angle=Math.atan2(face.dz,face.dx)
  groundContact(face.point(0,-2.85),angle,9.87,5.74,.81)
  groundContact(shed.point(0,-1.9),angle,5.986,3.8,.767)
  resident(keeper,faceTowards(keeper,passage[3]),2,'keys',grounds(keeper))
  resident(lineHand,workingAngle,9,'splice',deck)
  w.finish(parent,'Peblingebroen',face,582,119)
}
