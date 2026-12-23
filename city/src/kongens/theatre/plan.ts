import type {Plan} from '../../courts'
import type {District} from '../../district'
import {along,dist,type P} from '../../geometry'
import {house,rectangle,stop} from '../../holmen/yard/plan'
import {at} from '../site'

// Use the long cadastral wall parallel to Holmens Kanal to set out the
// theatre. The two small porticoes sit diagonally to the front entrance.
const axis=along(at(23.97,-117.69),at(49.64,-170.21))
const door=at(30.555,-111.785)
export const theatre=along(door,[door[0]+axis.dz,door[1]-axis.dx])
const q=theatre.point
export const hall=house(q(13.547,-11.443),q(13.547,-44.71),27.094)
export const wings=house(q(-8.617,-2.974),q(8.617,-2.974),8.469)
export const foyer:Plan=[q(-8.51,-44.71),q(8.51,-44.71),q(8.51,-55.913),q(-8.51,-59.743)]
export const arcade=[q(-5.914,0),q(5.914,0),wings.p[1],wings.p[0]]
export const tilkoersel=[-1,1].map(s=>{
  const f=along(q(5.914*s,0),q(8.617*s,-2.974))
  const span=dist(q(5.914*s,0),q(8.617*s,-2.974))
  const turn=f.point(span,s*span),next=f.point(0,s*span)
  return {s,f,span,p:s<0?[turn,next,f.point(0,0),f.point(span,0)]:[next,turn,f.point(span,0),f.point(0,0)]}
})
const pillars=tilkoersel.flatMap(({f,s,span})=>[0,span].map(x=>
  rectangle(f,x-.306,x+.306,s*span-.306,s*span+.306)))
const footprints=[arcade,wings.p,hall.p,foyer,...pillars]
const [x,z]=q(0,-13)
export const comedy:District={
  sites:[{name:'Det Kongelige Theater',x,z,omit:['Øster:267'],footprints}],
  visits:[
    stop('Det Kongelige Theater',q(10.689,24.178),q(-1.728,1.543),6.822,
      'Look beside the front doors for the bills. On Wednesday 10 June 1840 the company played Heiberg’s Elverhøi for the 58th time and his Emilies Hjertebanken for the sixth. The titles are documented. The layout of the notices is imagined.')
  ],
  passages:[
    [q(-22,14),q(-16,7),q(-11.47,2),q(-8.617,-.137),q(-6.65,2.214),q(-7.431,8.468),q(0,8.53),q(0,1.482),q(0,8.53),q(7.431,8.468),q(6.65,2.214),q(8.617,-.137),q(11.47,2),q(14.866,3.15)],
    [q(-18,10),q(-17.201,-14),q(-17.26,-48),q(-11.768,-52.25)]
  ]
}
