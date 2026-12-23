import type {Site} from '../../district'
import {along,type P} from '../../geometry'
import {house,rectangle} from './plan'

// The future Holbergsgade ran through the mint yard. The employees'
// house stood along its eastern side, back to the mast maker's orchard.
export const mintYard=along([743.05,-222.22],[763.38,-214.07])
const g=mintYard.point
export const mintOffice=house(g(.317,.364),g(22.151,.364),10.723)
export const lodging=house(g(22.591,6.732),g(22.591,32.594),7.315)
export const presses=house(g(21.316,-10.359),g(21.316,-35.261),8.641)
export const furnaces=house(g(21.316,-35.261),g(21.316,-71.683),7.837)
export const endShop=house(g(.877,-71.683),g(21.316,-71.683),7.387)
export const scale=along(g(18.921,17.432),g(19.921,17.432))
export const mintChimney={x:14.11,y:18.614,n:-4.32}
const {x,y,n}=mintChimney
export const mintFlue=presses.f.pos(x,y,n)

export const gardenEdge=[g(-9.442,-27.262),g(-12.791,-34.166),g(-4.627,-39.429),
  g(-2.328,-53.775),g(-6.348,-58.768),g(-3.728,-72.763),g(8.736,-84.23),g(16.391,-85.156)]
export const westWall=[g(.912,-71.683),g(.724,-34.861),g(-6.943,-34.756),g(-6.063,-20.603),g(.736,-20.536)]
export const eastWall=[g(22.423,.141),g(22.611,6.73)]
export const mintSite:Site={
  name:'Den Kongelige Mønt',x:746,z:-188,omit:['Øster:284','Øster:285'],
  footprints:[mintOffice.p,lodging.p,presses.p,furnaces.p,endShop.p,rectangle(scale,-1.194,1.194,-1.7,1.7)]
}
export const mintApproaches:P[][]=[
  [[791.02,-231.58],g(31.266,26.35),g(31.26,32.966),g(15.371,36.191),g(13.836,17.321),g(17.943,4.192)],
  [g(17.943,4.192),g(-3.543,4.479),g(-3.638,-14.921),g(7.611,-18.767),g(7.922,-65.628)]
]
