import {bankLevel,rails,walk,end} from '../opfyldning/land'
import type {District} from '../district'
import {look} from '../gates/site'
import {punt,rope,span} from './passage'
import {ascent,boards,bore,bridle,causeway,farLanding,firePlots,heat,kiln,loft,oaks,pt,roll,ropeRoad,rows,
  seaward,shear,shedWay,timberBounds,workSites,yards} from './site'

export const krudtloeb:District={
  level:p=>punt.level(p)??bankLevel(p),limit:punt.limit,
  sites:[
    {name:'Paa Opfyldningen',x:walk.x,z:walk.z,omit:[],footprints:rails},
    {name:'Delehaven',x:1685,z:-219,omit:[],footprints:yards},
    {name:'Brandstederne',x:1695,z:-387,omit:[],footprints:firePlots},
    {name:'Artesisk Brønd',x:1678.88,z:-621.86,omit:[],footprints:workSites},
    {name:'Plankerne',x:1586,z:-312,omit:[],footprints:timberBounds}
  ],
  visits:[
    look('Trækprammen',rope.point(-8.746,.086),rope.point(13.873,.186),.975,
      'Walk between the posts onto the centre of the punt. Stand clear while it crosses and walk off at the other end. This yard boat is imagined. The two islands also had a bridge.'),
    look('Fra Arsenaløen',rope.point(span+8.703,-.561),rope.point(2.07,.75),1.421,
      'Approach the rope between the two quays to call the boat. A man hauls on that fixed line to take his load across. Step into the middle of the deck to travel with him.'),
    look('Delehaven',boards.point(-3.697,-15.271),boards.point(31.614,-14.85),1.731,
      'The two long ranges sheltered timber for the fleet. A naval survey describes oak pins, elm and beech planks and boards from Lübeck. Walk between the heaps to the far gate.'),
    look('Paa Pladsen',boards.point(42.563,8.562),pt(57,197),2.996,
      'Behind these board stores the ground opens towards the island’s workshops. Follow the worn tracks towards the long yellow rigging stores or the smoke of the pitch yards.'),
    look('Begkedlen',kiln.point(-8.126,.196),kiln.point(-.713,-.431),1.279,
      'The gunboat sheds were timber buildings. For repairs the yard kept two separate places in the field where workers could boil pitch and heat planks inside low stone walls.'),
    look('Plankerne',heat.point(9.618,-.732),heat.point(-1.431,.361),1.521,
      'The open sides admit full lengths of timber. Heating the boards helps the builders fit them to the curves of a hull. The arrangement inside this second enclosure is imagined.'),
    look('Artesisk Brønd',bore.point(9.46,-17.769),bore.point(-1.32,-.395),5.226,
      'Work began in June 1831. After 1,964 days of labour the drill had reached about 141 metres by the end of 1839 without finding water. The timber frame is a reconstruction.'),
    look('Ved Chalupskurene',shear.point(10.907,8.018),shear.point(.514,-2.631),4.218,
      'Here the boat sheds face the inner ditch. A lighter waits under the legs of a pair of sheers. The lifting gear, cargo and crew are imagined.'),
    look('Fra Voldfoden',causeway.point(-11.86,-1.519),[1808.992,-586.429],3.773,
      'A strip of dry ground separates the ditch from the rampart. Across the water the Navy built ranges of tiled timber sheds for its rowing gunboats.'),
    look('Snedkerne',loft.point(-9.718,7.621),loft.point(3.348,.11),1.861,
      'The 1841 plate marks a joinery workshop beside the canal. The men and their work on these timbers illustrate one stage of fitting out a ship.'),
    look('Tømmeret',roll.point(13.126,-7.413),roll.point(-1.443,-.761),2.623,
      'The Arsenal occupies only one edge of this island. Wood, naval stores and working space lay behind it. The temporary shelters are estimates.'),
    look('Paa Opfyldningen',walk.point(-end-5.127,-.19),walk.point(0,2.097),3.051,
      'Follow the barrow planks over the dark water. The navy drove timber piling and spread mud dredged from the harbour behind it. The eastern edge of Arsenaløen took until 1845 to finish. The pool, crossing and tackle here are imagined.')
  ],
  passages:[[walk.point(-end-2,0),walk.point(end+2,0)],seaward,shedWay,ascent,bridle,oaks,ropeRoad,farLanding,rows]
}
