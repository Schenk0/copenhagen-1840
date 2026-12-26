import type {District} from '../district'
import {look} from '../gates/site'
import {pt,axis,levetzau,moltke,palaces,route,rectangle,lines,pillars,railX,railN,gate} from './site'

const fence=rectangle(axis,0,0,railX*2,railN*2)
const centre=pt(0,0)
const pier=pt(-66,0)
export const amalienborg:District={
  sites:[
    {name:'Amalienborg',x:centre[0],z:centre[1],omit:[],footprints:[fence]},
    {name:'Harsdorffs Kolonnade',x:pier[0],z:pier[1],omit:[],
      footprints:pillars.map(n=>rectangle(axis,-65.891,n,9.67,1.666))},
    ...palaces.map(h=>h.site)
  ],
  visits:[
    look('Amalienborg',pt(-45.577,-9.821),pt(19.15,5.864),7.153,
      'Four noble houses, all built to Eigtved’s design. The royal family took refuge here when Christiansborg burned in 1794. Look for the lone rider between the four palaces.'),
    look('Harsdorffs Kolonnade',pt(-89.94,1.17),pt(-58.107,-.513),6.354,
      'The sand worked into the paint disguises wooden columns as stone. The family could cross above Amaliegade without going outdoors. The street is open below.'),
    look('Frederik den Femte',pt(-22.164,7.774),pt(0,.176),5.876,
      'Saly’s bronze rider faces the unfinished church. The Asiatic Company paid for this portrait of the founder of Frederiksstaden. Walk round the chains to see the baton and the raised hoof.'),
    look('Kongens Palæ',pt(9.284,19.927),levetzau.at(47.24,43.782),8.803,
      'Christian VIII grew up in Levetzau’s house and became king in December 1839. The old family name and arms still belong above the balcony.'),
    look('Bag Moltkes Palæ',moltke.at(78.391,78.071),moltke.at(54.59,61.27),6.63,
      'Look back at the garden front. Two separate carriage gates lead through little service courts to the square. The garden walks, planting and access are conjectural.'),
    look('Staldgaarden',pt(-84.698,-29.137),pt(-75.521,-18.484),2.919,
      'The stables on Amaliegade turned the corner into a coach house. Builders altered this wing of Schack’s house again in 1840. We do not know the state of work in June.')
  ],
  passages:[
    route([-110,0],[-lines[2],0],[-55,0],[-28,-11.5],[-10,-14],[17,-14],[37,-8],[59,0],[114,0]),
    route([0,154],[0,59],[6,33],[14,14],[14,-14],[0,-43],[0,-122]),
    ...palaces.map(h=>[h.at(41,gate),h.at(79,gate),h.at(85,31),h.at(87.712,48),
      h.at(87.712,60.87),h.at(67.414,60.87),h.at(61.798,66.934),h.at(42,80),
      h.at(34,h.back>100?82:78.64),h.at(gate,77.513),h.at(gate,39)])
  ]
}
