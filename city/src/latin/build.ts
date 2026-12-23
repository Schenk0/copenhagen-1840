import type {Group} from 'three'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {buildVorFrue} from './cathedral'
import {plinth,point} from './site'

function visitors(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  const sexton=point(22.179,-5.431),parishioner=point(22.033,-3.744)
  resident(sexton,direction(sexton,parishioner)+.181,23,'talk',plinth)
  resident(parishioner,direction(parishioner,sexton)-.052,10,'watch',plinth)
  const student=point(57.041,5.524)
  resident(student,direction(student,point(55.782,7.043)),24,'watch',plinth)
}

export function buildLatin(parent:Group){
  buildVorFrue(parent)
  visitors()
}
