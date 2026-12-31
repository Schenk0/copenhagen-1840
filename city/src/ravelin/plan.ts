import {amager} from '../christiansvold/site'
import {look} from '../gates/site'
import {house} from '../holmen/yard/plan'

const p=amager.point
// Long wall on the street, short return towards the Amager bridge.
export const lodge=house(p(-8.22,79.83),p(-8.22,68.37),6.79)
const [x,z]=lodge.f.point(lodge.w/2,-lodge.depth/2)
export const bomhusSite={name:'Bomhuset på Ravelinen',x,z,omit:[],footprints:[lodge.p]}
export const bomhusView=look('Bomhuset på Ravelinen',p(2.385,90.471),p(-3.259,78.46),2.755,
  'The growers have already declared their produce on Amager. Here on the island soldiers check the goods before the carts pass the barrier and cross the next bridge to Amagerport.')
