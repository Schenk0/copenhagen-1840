import type {District} from '../../district'
import {along,dist} from '../../geometry'
import {rectangle,stop} from '../../holmen/yard/plan'
import {school} from '../study/site'

export const front=along(school.point(62.42,19.9),school.point(71.79,26.57))
const p=front.point
export const width=dist(school.point(62.42,19.9),school.point(71.79,26.57))
export const middle=width*.5
export const eave=12.168,rise=2.446
export const small=25.184
export const offset=2.354
export const bend=3.393

// Two numbers, three façades. A gate in the splayed side of 269 was the
// entrance to the yard. Number 270 had its own street door by the palace.
const end=p(-10.034,-17.612),turn=p(-bend,-8.529)
export const returnWall=along(end,turn)
export const span=dist(end,turn)
export const opening={x:span-1.621,y:0,w:2.464,h:3.446,rise:.352}
const q=returnWall.point
const a=opening.x-opening.w*.5,b=opening.x+opening.w*.5
export const run=8.492
export const entry=rectangle(returnWall,a,b,0,-run)
export const south=[
  [p(0,-offset),p(0,0),p(width,0),p(width,-offset),p(small,-offset),p(small,-12.583),
   p(23.623,-12.583),p(23.623,-25.016),p(15.71,-25.016),p(15.43,-14.139),
   q(b,-run),q(b,0),turn,p(-bend,-offset)],
  [end,q(a,0),q(a,-run),p(.759,-20.306),p(10.211,-27.651),p(13.266,-28.967),
   p(13.266,-35.582),p(-1.225,-24.623)]
]
const [x,z]=p(middle,-8.244)
export const harsdorff:District={
  sites:[{name:'Harsdorffs Huus',x,z,omit:['Øster:269','Øster:270'],footprints:south}],
  visits:[
    stop('Harsdorffs Huus',p(-5.144,23.611),p(6.274,.112),6.877,
      'Follow the wall around the corner. Harsdorff turned an awkward plot into a lesson in how to build a classical house. The three façades he designed in 1779–80 provided models for Copenhagen’s rebuilding after the fire of 1795.')
  ],
  passages:[
    [p(-14.516,4.163),q(opening.x,2.487),q(opening.x,-run-.431),p(6.676,-17.11),p(10.053,-22.843)]
  ]
}
