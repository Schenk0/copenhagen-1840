import type {District} from '../district'
import {pt,route} from '../gammelholm/layout'
import {look} from '../gates/site'
import {caulkingAt,launch} from './signals'

export const dokplads:District={
  sites:[],
  visits:[
    look('Travaille-Challoupen',launch.point(-3.197,-6.461),caulkingAt,1.418,
      'Watch the mallet drive the seam tight. The navy needed small boats to carry men and stores out to ships at anchor. The dimensions of this launch come from an 1839 naval dictionary. Its repair here is imagined.'),
    look('Kalkgaarden',pt(38.593,-55.913),pt(33.264,-51.451),1.019,
      'The little limehouse stood behind Trunken. That former prison held pitch and tar under two masonry vaults. Here the yard hands are slaking lime with water. The pits and their arrangement are imagined.')
  ],
  passages:[
    route([45.87,-53.04],[43.496,-45.123],[42.169,-38.421],[40.421,-30.107],[39.22,-22.419]),
    route([39.22,-22.419],[37,-11],[37.19,-1.619],[35.45,7.248],[32.164,16.528],[27,19]),
    route([42.169,-38.421],[47.681,-40.413],[54.912,-38.918],[57.835,-32.164],[56.692,-25.148],[54.06,-13.41])
  ]
}
