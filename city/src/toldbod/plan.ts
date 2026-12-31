import type {District,Site} from '../district'
import {look} from '../gates/site'
import type {P} from '../geometry'
import {rectangle,type House} from '../holmen/yard/plan'
import {arcade,blue,bond,cellar,columns,cottage,covered,cranes,customs,dock,gate,guard,head,hulk,joiner,
  officeRow,peymann,piers,q,rails,red,road,scale,shed,slip,smithy,store,tars,tower,weigh,yellow} from './site'

function yard(name:string,pos:P,ids:number[],houses:House[],extra:P[][]=[]):Site{
  return {name,x:pos[0],z:pos[1],omit:ids.map(n=>'Sankt Annæ Øster:'+n),
    footprints:[...houses.map(h=>h.p),...extra]}
}
const point=(name:string,eye:P,target:P,height:number,detail:string)=>look(name,q(...eye),q(...target),height,detail)

export const toldbod:District={
  sites:[
    yard('Kornpakhusene',q(-180,122),[297,298],[...peymann,weigh,shed]),
    yard('Larsens Plads',q(-23,140),[299,300,301],[joiner,tars,store,hulk],
      [slip,...cranes.map(([x,v])=>rectangle(dock,x-1.11,x+1.11,-v-1.08,-v+1.08))]),
    yard('Vestindisk Pakhus',q(286,122),[302,303],[blue,yellow,red,tower,bond]),
    yard('Handelspladsen',q(397,72),[293,132,133,292],[...officeRow,cottage,cellar,covered,smithy,...rails],
      columns.flatMap(x=>[0,-8].map(n=>rectangle(scale.f,x-.19,x+.19,n-.19,n+.19)))),
    yard('Toldboden',q(526,111),[306,307,308,309],[customs,head,gate,guard],
      piers.map(x=>rectangle(arcade.f,x-1.04,x+1.04,.02,-1.34)))
  ],
  visits:[
    look('Boderne ved Toldboden',[1087.598,-1234.544],[1105.32,-1233.113],1.791,
      'Six wooden shops let by the wine house sold drink and supplies for the ships. In the 1834 survey they stood against a garden. The long wall behind them here is a simplification.'),
    look('Toldbodveien',[1109,-1249],[1086,-1249],1.445,
      'Follow the ruts back towards Amaliegade. Carriages waited among the trees opposite the wine house. The passengers and the wagon bringing supplies to the ships are imagined.'),
    point('Kornpakhusene',[-116,145],[-172,133],9.2,
      'The twin grain stores of 1787 stand apart. Walk through the slot between them to find the cart entrances on Toldbodgade.'),
    point('Larsens Plads',[-8,134],[-22,174],4.21,
      'Dahl painted this stretch in 1840. A working timber wharf and shipyard lay between the palaces and the water. Follow either side of the slip to the end of the pier.'),
    point('Paa Bedingen',[-30.5,207],[-18,176],4,
      'Look down the stocks between the arms of the lifting sheers. The vessel here is imagined. Across the basin the Navy builds on a much grander scale.'),
    point('Fra Bolværket',[8,145],[-7,0],5.5,
      'From the coils of rope and tarred boards on the quay, a long sightline reaches through the middle of Amalienborg.'),
    point('De tre Pakhuse',[253.5,146],[291,133],11,
      'The jutting tower belongs to Vestindisk Pakhus. In 1840 enslaved people on Denmark’s Caribbean plantations still grew and cut cane for the sugar trade.'),
    point('Handelspladsen',[382,37],[345,69],3.7,
      'Come in by Amaliegade and take the route between loaded wagons and the storage sheds. The goods in this yard are a reconstruction.'),
    point('Vejerboden',[440.5,117],[452,106],2.65,
      'The merchant, porter and official had an interest in every swing of the balance. Look beneath the roof for pans, weights and the clerk’s books.'),
    point('Toldboden',[542,148],[526,120],6.54,
      'Step inside the arcade. Krieger’s customs house faces the water. The crown, trident and winged staff recall the king, Neptune and Mercury on its relief.'),
    point('Under Buerne',[537,118.6],[516.9,119.9],2.15,
      'Walk the sheltered length of the loggia, past the clerks and the cargo. A boat arriving from the Sound first had to pass the harbour barrier.'),
    point('Toldbodvagten',[558,73],[576,92],3.1,
      'The wine house and the watch faced the last stretch of Toldbodvejen. Follow the road inland beside the Esplanade, or turn back towards the boats.')
  ],
  passages:[
    road([-291,100],[291,100]),
    road([-286,148],[-245,148],[-87,148],[-49,148],[-35,144],[0,144],[145,144],[258,144],[257,104]),
    road([-181.5,101],[-181.5,146]), road([0,72],[0,148]),
    road([-31.4,144],[-31.4,208],[-13,208],[-13,144]),
    road([256,148.5],[313.8,148.5],[313.8,102],[387,102],[387,0]),
    road([299.9,76],[387,76]),road([411,0],[445,0],[445,55],[437,62],[384,62]),
    road([313.8,140],[445,140],[567,140],[567,107],[563,95],[521,34],[487,-9]),
    road([445,52],[440,96],[440,139]),
    road([442,106],[464,106],[480,119],[546,119],[568,119])
  ]
}
