import {barrow} from '../carts'
import {marketCart} from '../farm'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {north,quay as g} from './fronts'
import {billets} from './landing'

// Leave the centre of the quiet bank open, with most of the work
// beside the lighters and at the shade of the front steps.
export function deliveries(work:YardWork){
  const turn=Math.atan2(north.dz,north.dx)
  const set=stand(north),put=dress(north)
  const cloth=new MarketCloth()

  onDuty(g(111.057,-42.791),g(109.805,-43.115),5,'talk')
  onDuty(g(109.751,-43.153),g(111.087,-42.83),10,'watch')
  set('hawser',115.451,-32.072,-.061)
  set('cask',116.601,-32.415,.082,.911)
  set('chest',121.968,-43.872,.113)
  put('bundle',121.942,.459,-43.971,.248)
  onDuty(g(122.762,-43.843),g(121.99,-43.872),3,'stoop')

  billets(work,north,133.116,-32.311,8,13,cloth)
  billets(work,north,136.128,-32.244,6,14)
  barrow(g(139.612,-32.94),turn-.036,'empty')
  set('case',131.336,-32.867,-.061)
  put('axe',131.329,.352,-32.824,.107)
  put('saw',136.481,1.127,-32.211,.061)
  onDuty(g(135.875,-33.198),g(135.902,-32.291),3,'browse')
  onDuty(g(134.763,-33.592),g(135.897,-33.187),7,'talk')

  set('cask',151.071,-43.813,.181,1.163)
  set('cask',151.871,-44.008,.141)
  set('cask',151.711,-43.213,.524,.954)
  onDuty(g(151.094,-42.697),g(152.42,-42.763),2,'talk')
  onDuty(g(152.434,-42.773),g(151.043,-42.691),4,'watch')
  onDuty(g(159.645,-32.152),g(162.721,-28.017),5,'wait')
  onDuty(g(160.686,-32.371),g(159.481,-31.928),19,'talk')

  set('hawser',167.419,-32.681,-.053)
  set('case',168.624,-32.517,.241)
  put('sack',168.641,.352,-32.476,.682)
  set('cask',169.589,-32.417,.842,1.178)
  onDuty(g(169.751,-33.241),g(169.43,-32.412),3,'browse')
  set('chest',184.584,-43.827,.282)
  set('case',185.771,-43.872,.032)
  put('case',185.786,.351,-43.874,-.098)
  put('rugs',185.754,.702,-43.865,-.081,.812)
  onDuty(g(186.751,-43.718),g(185.737,-42.814),11,'talk')
  onDuty(g(185.741,-42.798),g(186.757,-43.711),8,'watch')

  // A delivery at Boels Gård, leaving both routes to the arch clear.
  marketCart(g(203.088,-32.883),turn+3.211,3,'wicker')
  onDuty(g(199.183,-34.083),g(199.967,-33.018),3,'tend')
  onDuty(g(204.746,-33.517),g(205.519,-34.477),7,'talk')
  onDuty(g(205.582,-34.523),g(204.766,-33.458),5,'wait')
  set('wicker',201.591,-34.367,.664)
  set('stand',202.517,-34.131,.341,1.112)
  put('greens',202.501,.524,-34.141,.163,.814)
  onDuty(g(202.106,-34.951),g(202.517,-34.131),8,'stoop')
  onDuty(g(200.684,-43.281),g(199.47,-42.958),6,'watch')
  onDuty(g(199.467,-42.94),g(200.72,-43.312),5,'talk')

  set('deals',217.886,-32.372,.038)
  set('case',220.173,-32.371,-.376,1.128)
  set('cask',221.091,-32.748,.164)
  set('sack',219.83,-33.169,-.711)
  set('hawser',228.497,-32.311,.392)
  set('nested',229.771,-32.412,.092)
  onDuty(g(230.565,-32.699),g(229.789,-32.441),3,'stoop')
  onDuty(g(231.081,-33.541),g(230.374,-32.558),2,'watch')
  onDuty(g(232.417,-43.458),g(232.382,-42.229),10,'watch')
  onDuty(g(232.393,-42.243),g(232.43,-43.407),4,'talk')
  cloth.mesh(work.body.group)
}
