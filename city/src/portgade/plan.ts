import {along,dist} from '../geometry'
import {amager} from '../christiansvold/site'
import {look} from '../gates/site'
import {propertyLines} from '../properties'

// The survey split no. 380 down the middle. Rejoin it along Torvegade,
// retaining both clipped corners and the full depth of the walled yard.
const lot='Christianshavns Kvarter:380'
const [[,a],[,b]]=propertyLines.filter(([k])=>k===lot)
export const house=[b[2],a[4],a[0],along(a[0],a[1]).point(7.46,0),along(b[1],b[0]).point(7.46,0),b[1]]
export const yard=[house[3],a[1],a[2],b[0],house[4]]
export const street=along(house[0],house[1])
export const span=dist(house[0],house[1])
const [x,z]=street.point(span/2,-5)
const name='Schyths Urtehandel'
export const portgadeSite={name,x,z,omit:[lot],footprints:[house,yard]}
export const portgadeView=look(name,amager.point(-3.92,-69.46),street.point(3.71,0),3.03,
  'Nicolai Edinger Balle Schyth keeps a grocery here. Built in 1826–27, the yellow house turns two clipped corners between the rampart and Amagergade. The shop originally occupied five bays.')
