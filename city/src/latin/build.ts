import type {Group} from 'three'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {buildCampus} from './campus'
import {cp} from './campusPlan'
import {buildVorFrue} from './cathedral'
import {plinth,point} from './site'
import {studentWalks} from './students'

function visitors(){
  const direction=([x,z]:P,[u,v]:P)=>Math.atan2(u-x,v-z)
  const sexton=point(22.179,-5.431),parishioner=point(22.033,-3.744)
  resident(sexton,direction(sexton,parishioner)+.181,23,'talk',plinth)
  resident(parishioner,direction(parishioner,sexton)-.052,10,'watch',plinth)
  const student=point(57.041,5.524)
  resident(student,direction(student,point(55.782,7.043)),24,'watch',plinth)
  const professor=cp(-11.336,-5.127),pupil=cp(-12.806,-4.133)
  resident(professor,direction(professor,pupil)+.222,2,'talk')
  resident(pupil,direction(pupil,professor)-.121,5,'watch')
  const mother=point(97.488,35.516),child=point(96.554,36.911)
  resident(mother,direction(mother,child)-.226,10,'watch')
  resident(child,direction(child,mother)+.084,19,'greet')
  const lady=cp(-18.478,36.162),gentleman=cp(-17.469,36.876)
  resident(lady,direction(lady,gentleman)+.089,8,'talk')
  resident(gentleman,direction(gentleman,lady)-.238,5,'watch')
}

export function buildLatin(parent:Group){
  buildVorFrue(parent)
  buildCampus(parent)
  visitors()
  studentWalks()
}
