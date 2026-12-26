import type {District} from '../district'
import {look} from '../gates/site'
import {hospitalX,lawn,lot,pt,route} from './site'
import {mansions,outbuildings,wards,wings,walls,screens} from './courts'
import {centre,deck,here,level,ruins,sheds} from './ruinPlan'

export const frederiksstad:District={
  sites:[
    lot('Marmorkirkens Ruin',0,centre,[189],sheds,ruins),
    lot('Frederiks Hospital',hospitalX,92.279,[142],[...wings.filter(h=>h!==wards[1].side),...outbuildings],[...screens,...walls]),
    ...mansions.map(m=>m.s>0?lot('Bernstorffs Palæ',42,167,[179],m.wings,m.walls):
      lot('Dehns Palæ',-42,167,[149,177,178],m.wings,m.walls))
  ],
  visits:[
    look('Marmorpladsen',pt(-10.842,200.618),here(3.018,-24.29),8.228,
      'Work stopped in 1770. The columns face the palace across Bredgade. Look up for trees rooted in the high courses of the unfinished church.'),
    look('Marmorkirkens Ruin',here(-2.731,11.63),here(-.917,-13.625),9.21,
      'Through the arch is Saly’s rider on Amalienborg. Christian Olavius Zeuthen painted this very prospect in 1839. The circle of twelve huge piers was to carry the dome.',deck),
    look('Stenhuggerpladsen',pt(-47.795,221.709),here(-17.271,-9.41),8.827,
      'A tenant could still earn a living cutting stone here. The sheds on the south side of the enclosure were rebuilt about a decade ago.'),
    look('Kirkens Nordside',pt(55.919,263.593),here(10.731,-9.89),8.194,
      'Jardin planned towers on both sides. Builders scarcely raised them above their foundations. By the time the money ran out the western walls were still well below the eastern ones.'),
    look('Frederiksgade',pt(4.177,188.398),pt(-11.677,158.731),7.248,
      'Bernstorff and Dehn built a matching pair of town houses across from the Marble Church. Their fronts along Bredgade turn into long side wings on the way to the palace.'),
    look('Bernstorffs Have',pt(86.622,111.132),pt(43.153,153.176),6.357,
      'A garden lies behind the grand houses on Bredgade. The planting and routes here are a reconstruction. Follow the carriage doors through to the streets on either side.'),
    look('Frederiks Hospital',lawn(-16.169,93.609),lawn(4.088,61.626),6.592,
      'Frederik V opened the hospital in 1757 for people too poor to pay for their care. Two high pavilions frame the view into the low wards beyond the iron fence.'),
    look('Grønnegaarden',lawn(17.348,33.724),lawn(-4.236,-39.574),6.294,
      'The wards form a rectangle around a green court. Upstairs in the pavilion towards Amaliegade, six bays once housed the hospital chapel. The drains below the wards gave frequent trouble.'),
  ],
  passages:[
    route([0,105],[0,185],[0,213],[0,249.91],[0,294],[4.236,305],[4.236,324]),
    route([-46,centre],[48,centre],[64,241]),
    route([-49,225],[-31,214],[-24,209],[0,204],[18,209],[35,217],[38,231]),
    route([-81,182],[104,182],[198,182],[hospitalX,182]),
    ...mansions.map(m=>route([0,128.935],[30*m.s,128.935],[29.258*m.s,158],[29.258*m.s,182])),
    [lawn(0,93),...wards.slice().reverse().map(({s})=>lawn(0,s*51)),lawn(0,-89)],
    [lawn(-14,-32),lawn(-14,32),lawn(14,32),lawn(14,-32)],
  ],
  level
}
