import {foundations} from '../courts'
import type {District} from '../district'
import {look} from '../gates/site'
import {railing} from '../rosenborg/lots'
import {pt} from '../rosenborg/site'
import {huts,millHomes,walks} from './street'
import {bayHouse,beds,benches,gardenWalls,glass,lodge,paths,shop,wash,yardDoor} from './site'

export const nordervold:District={
  sites:[
    {name:'Slotsgartnerboligen',x:lodge.f.x,z:lodge.f.z,omit:['Sankt Annæ Vester:488'],
      footprints:[...foundations(lodge),wash.p,bayHouse.p,shop.p,...gardenWalls.flatMap(edge=>railing(edge,.249))]},
    {name:'Den kongelige Driverihave',x:glass.x,z:glass.z,omit:[],footprints:[...benches,...beds.map(b=>b.p)]},
    {name:'Voldhusene',x:huts[1].axis.x,z:huts[1].axis.z,omit:[],footprints:[...huts,...millHomes].map(h=>h.p)}
  ],
  visits:[
    look('Slotsgartnerboligen',yardDoor(27.484),yardDoor(-.55),4.975,
      'The palace gardener lives here under the mansard roof. Step through the arch and turn left for the heated houses. Behind the street wall the garden also serves as a school.'),
    look('Den kongelige Driverihave',pt(-22.516,135.433),glass.point(17.321,3.55),2.623,
      'Grapes and peaches here in Copenhagen, and even pineapples. In 1822 a single vine trained under glass by Peter Lindegaard gave over four hundred bunches. Follow the pots to the high glasshouse.'),
    look('Glashuset',glass.point(21.666,-.619),glass.point(9.721,.33),1.612,
      'The gardeners bring tender trees under cover for winter. There are flues for heat and mats to shade the glass. The open aisle is an invitation to explore a normally private part of the grounds.'),
    look('Sækkehejset',pt(-158.75,16.91),pt(-170.15,5.63),5.155,
      'A delivery at Rosenborg Mølle. Look past the gallery to the sack rising on its line. Follow the track behind the house towards the guns above the moat.'),
    look('Møllesejlene',pt(-149.11,317.21),pt(-151.38,302.57),4.661,
      'With the mill at rest, there is time to mend a length of canvas. Look up to see the bare lattice of the sails, then follow the path towards the red roof of the mill house.'),
    look('Voldhuset',pt(-85.57,242.6),pt(-101.62,253.554),2.44,
      'An 1843 plan marks a scattering of little houses along the foot of the wall. There is one on each stretch from gate to gate. Here we imagine the watch changing at the door.'),
    look('Ved Artilleriet',pt(-70.184,387.306),pt(-80.42,378.94),1.69,
      'A halt beside the garrison. While the horses rest, the gunners see to the carriages. Find the sentries on the rampart to see how much heavier the guns are up there.'),
    look('Møllestenene',pt(-113.331,535.354),pt(-105.96,544.49),2.843,
      'The miller has to keep the stone sharp. A pair of iron arms lifts it clear of its bed to expose the worn grooves. In the background the whole house of Stokhus Mølle can turn on a single post.'),
    look('Ved Skansekurvene',pt(-20.707,645.627),pt(-9.18,648.34),2.02,
      'A basket without a bottom. Set it in place, pack it with earth and it forms a section of a parapet. These soldiers have some way to go before the last one is ready.'),
    look('Lille Kongens Mølle',pt(7.227,852.56),pt(14.038,836.53),5.682,
      'The smaller of the two mills towards Østerport. It is still standing this morning, two years before fire destroys it. Look across the moat towards the open country outside the city.')
  ],
  passages:[...paths,...walks.map(line=>line.map(p=>pt(...p)))]
}
