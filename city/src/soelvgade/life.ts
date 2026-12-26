import {barrow} from '../carts'
import {circuits,errands} from '../errands'
import {onDuty} from '../holmen/yard/exterior'
import {dress} from '../models'
import {stand} from '../placement'
import {sentryBox} from '../sentry'
import type {YardWork} from '../wing'
import {axis,pt,route,portal,infirmary,prison,signs} from './site'

const set=stand(axis),put=dress(axis)
const heading=Math.atan2(axis.dz,axis.dx)

export function muster({body}:YardWork){
  const gate=portal.w/2,f=portal.f
  const p=f.point(gate-4.18,1.289),q=f.point(gate-3,5.67)
  sentryBox(body,p,Math.atan2(q[0]-p[0],q[1]-p[1]))
  for(const s of signs)onDuty(f.point(gate+s*3.431,2.638),f.point(gate+s*2.091,9),12,'sentry')
  for(let i=0;i<5;i++){
    const u=53.713+i*1.516
    for(const v of [13.32,15.174])onDuty(pt(u,v),pt(u,22),12,'sentry')
  }
  onDuty(pt(56.723,18.96),pt(56.721,13),13,'talk')
  onDuty(pt(54.631,18.971),pt(56.712,17),13,'watch')
  // Keep the file together for a complete circuit of the inner yard.
  errands(route([39,12],[48,11],[68,10],[81,13],[83,31],[79,46],[72,48],[58,39],[39,24]),[12,12,12,12,12])
  for(const [i,t] of circuits[circuits.length-1].walkers.entries()){
    t.pace=1.189
    t.offset=1.65*i
  }

  barrow(pt(41.831,4.963),heading-.24,'cargo')
  set('cask',32.612,4.662)
  set('cask',33.011,5.551,.15,.887)
  set('pail',32.61,6.531)
  set('pump',80.148,5.261)
  onDuty(pt(81.157,5.742),pt(80.148,5.261),2,'watch')
  for(let i=0;i<4;i++)set('deals',62.417+i*1.471,82.461-i*.556,.298,.893)
  set('roundwood',68.447,79.136,.247)
  set('cask',56.21,96.39)
  set('table',57.758,95.264,.238)
  put('pail',57.72,.801,95.061)
  onDuty(pt(58.284,96.377),pt(57.757,95.264),1,'tend')
  errands(route([90.6,53],[97,54],[105,56],[107,66],[108,76],[105,84],[97,81],[96,67]),[13,19,19,3])
  onDuty(pt(81.72,130.426),pt(81,132),12,'watch')
  onDuty(pt(82.129,133.322),pt(81.791,130.426),13,'talk')
  onDuty(pt(86.822,156.543),pt(87,155),12,'watch')
  errands(route([84,115],[90,123],[93,130],[94,147],[98,164],[100,172],[106,169],[103,145],[101,126],[99,120]),
    [12,13,12,12],1.409)
}

export function quarter(){
  const gate=prison.f.point
  onDuty(gate(30.671,.999),gate(27,4),12,'sentry')
  onDuty(gate(23.648,-9.641),gate(26,-15),13,'watch')
  set('cask',112.22,226.654)
  set('tub',115.543,227.039)
  set('pail',115.76,226.01)
  set('lumber',131.42,211.604,.099)
  errands(route([115,217],[113,205],[121,205],[129,214],[136,219],[133,225],[124,225]),[3,12,1],.864)

  const q=infirmary.f.point
  onDuty(q(33.83,.994),q(34.85,1.611),4,'talk')
  onDuty(q(34.85,1.611),q(33.83,.994),13,'watch')
  errands(route([182,82],[182,110],[182,126],[183,142],[189.45,143],[190,127],[190,94],[188,78]),[12,2,14,13,6],.779)
  onDuty(pt(184.583,108.52),pt(185.575,109.943),12,'watch')
  onDuty(pt(185.575,109.943),pt(184.583,108.52),3,'talk')
  set('stool',185.576,107.492,.07)
  set('tub',155.981,80.633)
  set('wicker',154.912,81.29)
  set('pail',156.679,81.277)
  onDuty(pt(155.494,79.953),pt(155.981,80.633),14,'stoop')
  onDuty(pt(156.71,79.331),pt(155.494,79.953),8,'talk')
  barrow(pt(133,73),heading-.12,'cloth')
  errands(route([188,68],[188,53],[162,53],[152,52],[153,38],[181,26],[193,34],[194,72]),[7,3,14,4])
  errands(route([131,138],[134,96],[157,93],[158,112],[146,138],[140,153]),[16,13,5],.976)

  barrow(pt(189.412,183.777),heading+1.663,'cargo')
  set('case',190.664,188.376)
  set('sack',190.613,187.344)
  set('cask',191.489,187.417)
  onDuty(pt(191.852,188.437),pt(190.664,188.376),3,'stoop')
  onDuty(pt(192.722,188.231),pt(191.852,188.437),13,'watch')
  errands(route([188,161],[194,171],[195,199],[199,225],[195.853,229],[194.331,210],[188.94,194],[186,174]),[1,2,13],1.113,[0])

  barrow(pt(191.262,286.331),heading-.041,'cloth')
  set('hawser',188.99,287.29)
  set('case',188.941,286.013)
  set('table',189.262,282.437,.086)
  set('stool',190.613,282.51)
  onDuty(pt(189.238,283.46),pt(189.262,282.437),1,'tend')
  onDuty(pt(190.594,283.214),pt(189.238,283.46),5,'talk')
  onDuty(pt(159.272,283.389),pt(159.272,282),3,'watch')
  errands(route([178,266],[179,276],[178,290],[184,297],[193,295],[198,288],[198,274],[189,267]),[3,4,1,16])
}
