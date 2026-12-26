import {promenade} from '../company'
import {resident} from '../crowd'
import type {P} from '../geometry'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {rectangle,stand} from '../placement'
import {prop} from '../world'
import {deck,floor,hall,nave} from './site'

export function visitors(){
  const m=hall.point,c=nave.point
  onDuty(m(13.517,1.666),m(13.31,2.471),3,'browse')
  onDuty(m(14.381,1.547),m(13.31,1.666),8,'talk')
  onDuty(m(-3.52,-1.686),m(-3.181,-2.212),2,'watch')
  onDuty(m(-4.169,-1.687),m(-3.632,-2.211),19,'browse')
  onDuty(m(-19.324,1.677),m(-19.592,2.191),10,'watch')
  const props=dress(hall)
  stand(hall)('table',22.317,-3.486,.031,1.368)
  props('ledger',22.754,1.098,-3.31,-.317)
  props('ink',22.529,1.102,-3.635,.46)
  props('stationery',22.093,1.097,-3.568,.913)
  props('calf',21.973,1.097,-3.272,-.226,.787)
  stand(hall)('empireChair',23.314,-3.766,.819)
  onDuty(m(22.45,-2.639),m(22.623,-3.37),5,'browse')
  onDuty(m(21.756,-2.522),m(22.588,-2.667),24,'watch')
  promenade([m(20.77,-.331),m(-14.733,-.5),m(-21,-.596),m(-22.428,-.689),m(-22.544,.682),
    m(-20,.416),m(15.85,.543),m(22.514,.695),m(22.895,-.44)],83,[
    {at:11,clothes:[5],pause:[13.41,4.572]},{at:47,clothes:[8],pause:[68,6.728]}
  ])
  const toward=(a:P,b:P)=>Math.atan2(b[0]-a[0],b[1]-a[1])
  const at=c(13.461,4.458)
  resident(at,toward(at,c(32.83,-1.79)),12,'watch',deck)
  onDuty(c(25.151,7.416),c(25.19,8.489),12,'talk')
  onDuty(c(25.245,8.538),c(25.214,7.236),13,'watch')
  onDuty(c(29.79,-1.243),c(30.11,-3.04),3,'watch')
  onDuty(c(34.56,2.811),c(37.416,.27),2,'watch')
  const put=dress(nave)
  put('pail',32.671,-.001+floor,-3.829,.294)
  put('broom',32.642,floor,-3.379,.647,1.023,.179)
  onDuty(c(32.104,-3.352),c(32.679,-3.416),7,'stoop')
  for(const s of [-1,1]){
    for(const n of [4.925,6.13]){
      put('empireChair',37.442,floor,s*n,Math.PI*.517)
    }
    put('case',38.166,floor,s*5.431,.173)
    prop(rectangle(nave,37.963,s*5.386,1.723,2.38))
  }
  promenade([c(5.213,.717),c(23.842,.713),c(26.417,.726),c(31.916,.621),c(33.117,.148),
    c(32.717,-.41),c(11.119,-.737),c(3.651,-.733),c(3.463,.603)],62,[
    {at:18,clothes:[12],pause:[27,5.41]},{at:45,clothes:[3],pause:[36,4.551]}
  ])
}
