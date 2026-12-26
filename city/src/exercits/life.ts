import {barrow} from '../carts'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {pt as r} from '../ridebane/site'
import {pt} from '../toejhus/site'
import {coach,yard} from './site'

export function court(){
  onDuty(coach.point(5.362,-1.301),coach.point(5.529,-.701),23,'tend')
  onDuty(coach.point(6.552,.901),coach.point(6.726,1.713),3,'talk')
  onDuty(coach.point(6.749,1.841),coach.point(6.552,.901),5,'watch')
  onDuty(coach.point(-2.163,1.08),coach.point(-1.203,.741),1,'stoop')
  onDuty(r(-37.487,134.712),r(-30.721,129.122),23,'watch')
  onDuty(r(-37.631,133.991),r(-37.417,134.761),2,'talk')
  onDuty(r(-26.653,122.063),r(-28.977,130.362),9,'watch')
  onDuty(r(-27.438,122.551),r(-26.711,122.263),6,'talk')
  onDuty(r(-24.991,122.613),r(-27.539,127.331),19,'watch')
  onDuty(r(-1.041,128.845),r(-2.043,129.031),2,'greet')
  onDuty(r(-2.043,129.031),r(-1.041,128.845),8,'talk')
  onDuty(r(-2.281,130.014),r(-1.443,128.844),5,'watch')
}

export function observers(){
  const target=pt(57.83,150.267)
  onDuty(pt(58.078,155.773),target,13,'talk')
  onDuty(pt(37.719,149.049),target,12,'sentry')
  onDuty(pt(34.84,141.302),pt(38.636,145.033),4,'talk')
  onDuty(pt(35.451,141.584),pt(34.793,141.269),12,'sentry')
  onDuty(pt(45.516,123.216),pt(49.763,144.371),13,'watch')
  onDuty(pt(48.691,123.424),pt(47.063,143.383),12,'sentry')
  onDuty(pt(63.033,142.115),target,4,'watch')
  onDuty(pt(62.42,141.519),pt(63.033,142.115),3,'talk')

  const f=yard(-68.43,134.142,-.179)
  barrow(f.point(0,0),Math.atan2(f.dz,f.dx),'cargo')
  onDuty(f.point(-.314,1.34),f.point(-.214,.487),4,'tend')
  const set=stand(f),put=dress(f)
  set('tub',-3.871,-.132,.47)
  set('case',-2.807,.393,-.362)
  put('case',-2.79,.356,.368,-.407,.883)
  set('cask',-2.021,.17)
  onDuty(pt(-33.78,134.142),pt(-43.942,137.19),2,'watch')
  onDuty(pt(-33.312,134.856),pt(-33.78,134.142),4,'talk')
  onDuty(pt(-44.027,139.052),pt(-44.6,137.269),3,'watch')
}
