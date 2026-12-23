import {promenade} from '../company'
import {sentryBox} from '../sentry'
import type {Group} from 'three'
import {Work} from '../mason'
import {pt,path} from '../frelsers/site'
import {stableHorse} from '../rider'
import {onDuty} from '../holmen/yard/exterior'
import {stand} from '../placement'
import {barrow} from '../carts'
import {enclosure} from './grounds'
import {infirmary} from './hospital'
import {cargo,manufactory} from './mill'
import {artillery} from './regiment'
import {railings,quarters,gallery} from './site'

function stable(parent:Group){
  const f=quarters[1].face,here=f.point,angle=Math.atan2(f.dz,f.dx)
  const oil=stand(f)
  for(const [x,n,s,id] of [[5.318,4.611,.174,3],[8.572,5.584,.37,5],[14.932,3.669,-.287,1]]){
    const p=here(x,n),q=here(x+s,n+1)
    stableHorse(parent,p,.034,Math.atan2(p[1]-q[1],q[0]-p[0]),id)
  }
  onDuty(here(6.094,5.678),here(5.47,5.65),3,'tend')
  onDuty(here(9.857,7.266),here(7.98,7.319),24,'watch')
  onDuty(here(7.899,7.243),here(9.857,7.266),19,'talk')
  onDuty(here(24.146,4.431),here(26,3.129),23,'wait')
  oil('pail',5.81,6.392)
  oil('cask',1.479,1.671)
  barrow(here(17.998,3.286),angle-.34,'empty')
}

export function buildChristianshavn(parent:Group){
  stable(parent)
  const w={body:new Work(),trim:new Work()}
  infirmary(w)
  artillery(w)
  manufactory(w)
  cargo(w)
  for(const [i,p] of railings.entries()){
    const garden=i<4,burials=i===6||i===7
    enclosure(w.body,w.trim,p,garden?2.176:burials?1.727:1.324,garden||burials)
  }
  const hut=pt(122.546,-56.335),lane=pt(117.014,-59.273)
  sentryBox(w.body,hut,Math.atan2(lane[0]-hut[0],lane[1]-hut[1]))
  onDuty(pt(121.526,-56.793),lane,12,'sentry')
  onDuty(pt(121.224,-51.306),pt(119.896,-50.918),13,'talk')
  onDuty(pt(119.896,-50.918),pt(121.224,-51.306),8,'watch')
  promenade(path([98.163,106.412],[104.116,106.023],[122.674,105.665],[156.44,105.844],
    [188.34,106.609],[217.278,107.137],[224.865,108.836],[220.176,111.028],
    [190.44,110.676],[155.121,110.598],[122.371,110.172],[103.131,110.211],[96.18,109.133]),226,[
    {at:9.362,clothes:[3,17]},{at:42.411,clothes:[10]},{at:71.356,clothes:[8,5]},
    {at:151.036,clothes:[19]},{at:189.332,clothes:[4]},{at:230.112,clothes:[9,7]}
  ])
  promenade(path([102.342,89.143],[103.752,66.317],[106.672,34.096],[110.392,-8.51],
    [113.771,-42.847],[115.946,-58.158],[117.729,-59.337],[117.821,-48.451],
    [114.155,-11.585],[110.257,33.92],[106.871,67.178],[104.409,89.951],[102.621,93.513]),257,[
    {at:23.46,clothes:[11,6]},{at:55.313,clothes:[23]},{at:121.463,clothes:[2,5]},
    {at:175.975,clothes:[8]},{at:226.442,clothes:[13,7]},{at:248.828,clothes:[9]}
  ])
  const f=gallery.face
  onDuty(f.point(7.276,4.56),f.point(8.271,3.852),4,'talk')
  onDuty(f.point(8.271,3.852),f.point(7.276,4.56),11,'wait')
  w.body.finish(parent,'Christianshavn · Søkvæsthuset og kasernen',pt(196,-35),1250)
  w.trim.finish(parent,'Christianshavn · Bjælker og porte',pt(188,-38),341)
}
