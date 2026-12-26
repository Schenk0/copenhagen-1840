import type {District} from '../district'
import {box,line} from '../faelled/site'
import {look} from '../gates/site'
import type {Frame,P} from '../geometry'
import {allotment,avenue,brewery,cottage,foundry,garden,inn,level,mill,nursery,outskirts,prospect,reeds,riding,shop,springs,terrace,wings} from './site'

function yard(name:string,f:Frame,footprints:P[][]){
  return {name,x:f.x,z:f.z,omit:[],footprints}
}
function glance(name:string,f:Frame,p:P,q:P,h:number,detail:string){
  const from=f.point(...p),to=f.point(...q)
  return look(name,from,to,h+level(to),detail,level(from))
}
const view=prospect.point(-1.651,-6.488)

export const lakebank:District={
  sites:[
    yard('Ved Blaagaardsveien',shop,[inn.p,brewery.p,...outskirts.slice(0,2).map(h=>h.p)]),
    yard('Heegaards Jernstøberi',foundry,[...wings.map(h=>h.p),
      box(foundry,0,-9.244,27.267,.571),box(foundry,-11.173,-2.723,.387,13.153),
      box(foundry,11.173,-2.723,.387,13.153),box(foundry,-7.453,-5.063,3.55,3.274),
      box(foundry,6.316,-6.624,2.284,2.313)]),
    yard('Blaagaards Haver',garden,[cottage.p,allotment.p,nursery.p]),
    yard('Ved Ladegaards Aa',springs,[box(springs,0,.387,2.657,25.172)])
  ],
  visits:[
    glance('Ved Blaagaardsveien',shop,[8.726,25.17],[-1.674,6.541],2.713,
      'Off the road to Nørrebro, long plots ran back to the lake. Here a few houses, a horseshoe of stalls and a resting cart mark an imagined stop for people coming in from the country.'),
    glance('Heegaards Jernstøberi',foundry,[-6.542,26.143],[.353,.429],4.332,
      'The ironmonger Heegaard started a foundry on the former Blågård estate in 1828. Two of his sons ran it in 1840. Look under the roof for the men at the moulding floor.'),
    glance('Formeriet paa Blaagaard',foundry,[-7.795,2.686],[-6.493,-2.61],1.318,
      'An iron stream lights the dark mouth of the furnace. Sand holds the impression of a pattern until the metal sets. The machinery, casting and workers are our interpretation of an early yard.'),
    glance('Blaagaards Haver',garden,[3.621,22.94],[.087,6.311],1.939,
      'When the old estate was divided up, small houses began to appear along the lane. Here we imagine one of the long garden plots on a summer morning. Turn back towards the shore for the track south.'),
    glance('Ved Ladegaards Aa',springs,[-3.985,14.328],[.213,1.198],1.749,
      'Water fed into the lakes from Ladegårdså. The little sluice stands for an entire system of dams and channels that helped keep water in the shallow basins. Its design and position are estimated.'),
    glance('Sivskjærerne',reeds,[-9.724,-4.186],[.062,1.142],1.341,
      'The lake could become choked with growth. People complained that cutting reeds at the edge did little about the roots below. Here cut stalks gather in sheaves beside the water.'),
    glance('En Tegners Rast',terrace,[-7.241,1.004],[-1.26,6.38],1.399,
      'A walk out of town offered painters a wide sky and long slivers of light across the water. The artist, shelter and party here are imagined. Look south along the bank for the moving mill sails.'),
    look('Udsigt til Vodrofs Mølle',view,mill,9.757,
      'Across Sankt Jørgens Sø, miller Rasmus Carl Lund rebuilt a Dutch windmill. The windmill stood even after he won approval for a steam mill in 1838. The roofs and chimney on the far bank are a distant reconstruction.',level(view)),
    glance('Ridtet ved Sankt Jørgens Sø',riding,[-12.851,19.418],[.233,1.294],1.592,
      'The morning ride passes through fields still free of dense building on the military side of the water. The track and riders are imagined. Farimagsveien leads back towards Vesterport.')
  ],
  passages:[
    line(foundry,[0,30],[1,21],[-1.73,11],[-1.89,2],[.27,-3],[0,-6]),
    [avenue.point(310,0),garden.point(-1,17),garden.point(.361,5)],
    [...line(springs,[-5,-4],[-6,12],[-3,17]),[-1284,-448],[-1296,-417],[-1294,-391],[-1281,-347],reeds.point(13,-6)],
    line(terrace,[16,-4],[0,-6],[-18,-5])
  ]
}
