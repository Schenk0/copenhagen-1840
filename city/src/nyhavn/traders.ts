import {barrow} from '../carts'
import {marketCart} from '../farm'
import {onDuty} from '../holmen/yard/exterior'
import {MarketCloth} from '../marketCloth'
import {dress} from '../models'
import {stand} from '../placement'
import type {YardWork} from '../wing'
import {north,quay as g} from './fronts'
import {billets} from './landing'
import {sandMarket} from './sand'
import {refinery} from './sugar'

export function traders(work:YardWork){
  sandMarket(work)
  refinery(work)
  const angle=Math.atan2(north.dz,north.dx)
  const set=stand(north),put=dress(north),sheets=new MarketCloth()
  // Wine for Jürgensen and lengths of cloth outside the hosier’s.
  barrow(g(-4.121,8.941),angle-.037,'cloth')
  onDuty(g(-5.141,7.636),g(-4.42,8.738),3,'watch')
  set('cask',-2.52,10.513,.037,1.164)
  set('cask',-1.383,10.492,.064)
  set('cask',-.417,9.828,.051)
  set('case',-14.841,10.843,-.093)
  put('bolts',-14.84,.351,10.876,-.202)
  onDuty(g(-14.654,10.086),g(-13.801,9.911),7,'talk')
  onDuty(g(-13.62,9.921),g(-14.615,10.087),10,'watch')
  set('hawser',5.312,1.084,.517)
  set('case',6.911,1.118,.942)
  set('chest',6.692,2.139,.013)
  set('case',7.842,1.707,.064)
  put('bundle',7.798,.355,1.674,-.221)
  onDuty(g(7.561,2.453),g(7.803,1.731),3,'stoop')
  onDuty(g(8.562,2.114),g(7.654,2.413),4,'talk')
  onDuty(g(18.065,10.282),g(18.933,9.873),2,'talk')
  onDuty(g(19.121,9.91),g(18.19,10.341),5,'watch')
  marketCart(g(24.552,2.083),angle+.024,1,'bundles')
  onDuty(g(27.753,3.124),g(27.432,2.108),3,'tend')
  set('sack',24.933,.74,.116)
  set('case',22.694,1.554,.121)
  put('sack',22.661,.348,1.574,.36)
  onDuty(g(23.987,3.463),g(24.591,2.383),3,'browse')
  set('nested',29.738,1.127,.613)
  set('washTub',30.114,2.163,.111)
  put('pail',29.942,.054,2.204,.222)
  billets(work,north,35.371,1.991,7,18,sheets)
  set('case',37.671,1.812,.463)
  put('saw',37.72,.359,1.76,.051)
  onDuty(g(36.753,3.24),g(37.434,2.293),3,'watch')
  onDuty(g(35.61,3.191),g(36.617,3.223),19,'talk')

  // Opposite the refinery two porters check the unloading.
  set('cask',50.874,1.161,.173,1.249)
  set('cask',51.947,1.185,.139)
  set('cask',52.829,1.118,.277,1.119)
  set('cask',52.421,2.081,.249)
  set('case',51.274,2.441,.873)
  put('sack',51.274,.339,2.441,.718)
  put('bundle',52.038,.829,1.163,-.103)
  onDuty(g(50.487,2.667),g(51.143,2.448),3,'stoop')
  onDuty(g(50.847,3.572),g(50.684,2.694),5,'wait')
  onDuty(g(45.689,10.532),g(45.144,9.644),6,'talk')
  onDuty(g(44.721,10.161),g(45.71,10.518),10,'watch')
  set('deals',60.233,1.461,-.137)
  put('hawser',60.072,.781,1.522,.045)
  barrow(g(69.283,2.613),angle+3.33,'cargo')
  onDuty(g(68.261,1.172),g(68.787,2.621),3,'watch')
  set('sack',70.961,2.377,-.836,1.131)
  set('cask',70.827,1.373,.551)
  onDuty(g(69.184,10.236),g(70.276,9.614),4,'talk')
  onDuty(g(70.276,9.614),g(69.184,10.236),8,'watch')
  sheets.mesh(work.body.group)
}
