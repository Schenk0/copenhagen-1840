import {millSites} from './yard'
import {norreView} from '../norrevej/verge'
import type {District} from '../district'
import {pt} from '../rosenborg/site'
import {visit} from '../rosenborg/plan'
import {climbs,paths,westClimbs} from './avenue'
import {bankLevel} from './bank'

export const defence:District={
  sites:millSites,
  visits:[
    norreView,
    visit('Østervold',[-137.037,16.062],[-18,8],8.63,
      'The two gates line up here. Beyond the plaster and brick of the gatehouse, the copper towers of Rosenborg rise into the morning light. There are mills along the walk in both directions.'),
    visit('Rosenborg Mølle',[-137.31,50.77],[-158.59,1.839],9.721,
      'Follow the avenue towards the castle. On the right an octagonal mill rises from its square base. In 1834 Andreas Gudmann Rohde’s household here numbered eighteen, including six journeymen and apprentices.'),
    visit('Gothers Mølle',[-153,-189.668],[-175,-233],11.364,
      'The sails turn above a wooden gallery. Look up from the arched door to the wheel that turns the cap to face the wind. Beyond the mill the rampart runs towards Nørreport.'),
    visit('Sølvgades Mølle',[-121,342],[-153,301],10.774,
      'The mill stands above the end of Sølvgade. Walk around it and compare its bare lattice sails with the canvas spread on its neighbour. Ole Petersen, head of the millers’ guild, runs both this mill and Stokhus Mølle.'),
    visit('Stokhus Mølle',[-70.722,573.58],[-99,551],7.853,
      'Look under the weatherboards for the huge timber post. To catch the wind the miller turns the whole house on that pivot. This is the smaller mill also called Lille Svane.'),
    visit('Dronningens Mølle',[-6.666,851.021],[1,809],10.549,
      'Two mills share Rosenkrantz Bastion. Pass the red roof of the mill house and turn back towards Østerport. The smaller of the two, Lille Kongens Mølle, will be lost to fire in 1842.'),
    visit('Ahlefeldts Mølle',[-136,-522],[-169,-550],12.394,
      'Look for the wooden gallery above the square masonry base. Agent Carl August Sandberg owns this mill above Nørregade, a short walk from the gate.'),
    visit('Ny Mølle',[-136.546,-777.143],[-152.213,-815],13.479,
      'The sails are still above Hahns Bastion. Take the walk along the inner face of the rampart and look down towards the roofs of the Latin Quarter.'),
    visit('Sankt Peders Mølle',[-95,-1084],[-132,-1092],9.015,
      'The tail pole extends down beside the steps to the little mill house. The whole building above the trestle turns to face the wind.'),
    visit('Store Kongens Mølle',[-19.478,-1109.31],[7.143,-1116.317],12.363,
      'Above Vestergade stands the great mill of Schacks Bastion. The cap turns over the fixed storeys. The mill will burn in 1845.'),
  ],
  passages:paths.slice(0,climbs.length+2+westClimbs.length).map(({points})=>points.map(p=>pt(...p))),
  level:bankLevel
}
