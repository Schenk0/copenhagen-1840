import type {District} from '../district'
import {box,line} from '../faelled/site'
import {waysideSites} from './waysidePlan'
import {look} from '../gates/site'
import {elevation} from '../glacis/site'
import type {Frame,P} from '../geometry'
import {a,b,bank,burial,cemetery,g,grass,keeper,l,landing,m,others,picture,r,retreat,road,rosendal,s,school,shelter,t,thicket,wings} from './site'

function sight(name:string,p:P,to:P,height:number,detail:string){
  return look(name,p,to,height+elevation(...to)-elevation(...p),detail)
}
function site(name:string,{x,z}:Frame,...footprints:P[][]){
  return {name,x,z,footprints,omit:[]}
}

export const strandvej:District={
  sites:[
    site('Rosendal',rosendal.f,rosendal.p),
    site('Østerbro',road,...others.map(v=>v.p)),
    ...waysideSites,
    site('Ved Søen',bank,...retreat.map(v=>v.p)),
    site('Garnisons Kirkegaard',burial,keeper.p),
    site('Det kongelige Døvstumme-Institut',school,...wings.map(v=>v.p)),
    site('Strandpromenaden',shelter,...[-1,1].flatMap(x=>[-1,1].map(n=>box(shelter,x*4.67,n*3.48,.187,.187))))
  ],
  visits:[
    sight('Østerbro i Morgenbelysning',r(-29.631,9.71),r(2,-1.944),8.243,
      'The yellow country house is Rosendal. Compare the cattle, the pump at the verge and the line of tall trees with the view Christen Købke painted here in the summer of 1836.'),
    sight('Ved Staffeliet',picture.point(1.612,1.142),picture.point(.203,-.793),1.39,
      'An imagined painter studies the road. The picture on his easel is the finished Østerbro painting from the national collection, four years older than this walk.'),
    sight('Ved Sortedams Sø',b(-15.114,-8.132),b(1.335,-1.361),1.702,
      'The footpath turns down the bank. Follow the line of geese out to the water or turn inland through the gap between the houses to the road for Østerport.'),
    sight('Garnisons Kirkegaard',g(-6.631,-5.074),g(2.612,13.835),2.743,
      'On this side of the road lay the army cemetery. The sailors’ ground was across the avenue. Walk between the stone piers and take the path through the trees.'),
    sight('Classens Have',t(-11.167,-7.03),t(1.482,.143),2.477,
      'The fighting of 1807 left the famous pleasure garden in ruins. This shaded corner on the way into the estate imagines how a few garden ornaments might look after three decades of neglect.'),
    sight('Det kongelige Døvstumme-Institut',s(-21.95,32.46),s(1.557,6.617),5.491,
      'In 1839 the school for deaf children moved out here from town. Its solid masonry was an exception on the open ground before the fort. See how the two wings protect a courtyard.'),
    sight('Frikvarter',s(-10.621,25.89),s(-5.257,20.3),1.414,
      'A break in the school day. Beyond the game of catch, take a look at the illustrated slate under the windows. The lesson and the children are imagined.'),
    sight('Østre Glacis',m(-6.421,-6.715),m(1.838,1.724),1.614,
      'The open land before the fort was a favourite place to walk. A survey party here imagines how distances might be taken across the grass with a chain and ranging poles.'),
    sight('Strandpromenaden',a(12.748,4.217),a(-.663,-.811),1.962,
      'The old promenade by the water was for walkers. Pass beneath the canvas and follow the coast. The shade, the refreshments and the morning company are an interpretation.'),
    sight('Ved Øresund',l(-12.724,-2.631),l(2.681,6.615),1.645,
      'Walk among the poles on the foreshore. The same wind that dries the nets fills the sails on the Sound. The fishermen and their rig are imagined here.')
  ],
  passages:[
    line(road,[-16,4.52],[7,4.52],[38,4.52]),
    line(bank,[-20,-8],[-1,-8],[11,-8]),
    cemetery.slice(0,4),
    line(thicket,[-8,-5.3],[0,-5.3],[8,-5.3]),
    line(school,[0,37],[0,19],[0,8]),
    line(grass,[-10,-4],[7,-4],[17,-7]),
    line(shelter,[-9,-1],[0,1.247],[8,1.626]),
    line(landing,[-14,1],[0,1],[13,1])
  ]
}
