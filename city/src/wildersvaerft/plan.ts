import type {District} from '../district'
import {face,path,pt} from '../frelsers/site'
import {look} from '../gates/site'

// The angles leave the diagonal road to the Greenland warehouse free.
export const lift=face(245.96,264.73,265.96,270.27)
export const dryer=face(248.26,289.12,250.76,299.91)
export const launch=face(398.25,201,420.25,203.72)
export const lighter=face(421.9,196.6,434.9,199.12)

// Continue the wheel ruts past the stored timber to the two wagons.
export const shipyardTracks=[
  path([202.552,290.399],[213.854,291.983],[221.332,292.824],[230.513,291.542]),
  path([375.167,225.628],[382.194,218.471],[393.046,216.785],[403.265,215.721],
    [409.445,214.344],[418.266,213.342],[427.429,215.786]),
  path([403.187,215.779],[408.933,210.134],[411.877,201.283],[414.122,193.226],[416.194,188.132]),
]

export const shipwrights:District={
  sites:[], passages:[],
  visits:[
    look('Krøyers Plads',pt(404.39,211.76),launch.point(-1.61,.14),2.61,
      'The city directory lists Jens Kaas as owner of the shipyard here and J. G. Kaas as a shipbuilder. Look through the ribs of the unfinished launch to see how the shape of the hull changes from bow to stern.'),
  ]
}
