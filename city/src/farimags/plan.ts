import {foundations} from '../courts'
import type {District} from '../district'
import {box,line} from '../faelled/site'
import {look} from '../gates/site'
import type {Frame,P} from '../geometry'
import {elevation,grade} from '../glacis/site'
import {chain,cornWay,crest,gardeners,gust,hotel,inn,kirk,lanes,lodge,mill,nurseryman,passage,pens,sawpit,shade,shed,yard} from './site'

function yardAt(name:string,f:Frame,footprints:P[][]){
  return {name,x:f.x,z:f.z,omit:[],footprints}
}
function glance(name:string,f:Frame,from:P,to:P,h:number,detail:string){
  const a=f.point(...from),b=f.point(...to)
  return look(name,a,b,h+grade+elevation(...b),detail,grade+elevation(...a))
}
export const farimags:District={
  sites:[
    yardAt('Tre Hjorter',inn,[...foundations(hotel),lodge.p]),
    yardAt('Kellermanns Tømmerplads',yard,[sawpit.p]),
    yardAt('Ved Vester Farimagsvei',nurseryman,[gardeners.p,shed.p]),
    ...mill.map((f,i)=>yardAt(i?'Ved Graven':'Ved Sortedamsagrene',f,
      [box(f,0,0,5.73,6.27),box(f,-.539,-6.514,1.383,7.838)]))
  ],
  visits:[
    glance('Tre Hjorter',inn,[-7.622,20.631],[1.623,3.271],3.422,
      'The road out from Nørreport met Farimagsveien near the inn of the Three Stags. Step under the arch to see the yard. The sign and the coach entrance are imagined.'),
    glance('Kellermanns Tømmerplads',yard,[7.021,12.223],[-2.526,1.533],2.49,
      'The timber merchant Kellermann held property near the bridge. Here a small crane swings sawn timber clear of the stacks. We have reconstructed this part of the trade freely.'),
    glance('Koppekirkegaarden',kirk,[4.261,21.431],[-1.186,2.079],1.213,
      'Behind the excise house and Tre Hjorter, the city buried poor people who died of smallpox. Burials continued until 1841. The markers seen here are imagined.'),
    glance('Under Træerne ved Sortedam',shade,[-13.544,5.417],[.263,.514],1.72,
      'The tree-lined walk beside the lakes attracted many nicknames, among them the path of love and the path of friendship. Watch the breeze pluck at a vendor’s shade.'),
    glance('Ved Sortedamsagrene',pens,[7.361,10.384],[1.84,.786],1.092,
      'Open fields gave way to rougher uses along Øster Farimagsvei. One later account describes pigs fed on refuse and people searching for rags. This pen and its keepers interpret that account.'),
    glance('Stubmøllerne',mill[0],[-16.832,27.14],[1.442,1.534],8.637,
      'Two small mill symbols stand between the road and the ditch on Sterm’s plan. A post mill turns its whole wooden house to face the wind. Walk round the first mill to see its tail and stair.'),
    glance('Ved Vester Farimagsvei',nurseryman,[-.785,16.839],[2.464,-3.614],1.411,
      'Gardeners worked the long plots near Vester Farimagsvei. Look for an overhead sweep raising a bucket to water a row of frames. The garden and the lifting gear are interpretations.'),
    glance('Landmaalerne',chain,[-8.724,8.19],[.792,.534],1.406,
      'On the glacis the military tried to keep walkers on recognised paths. Here surveyors sight along a line of poles and measure with a chain. The party is imagined.'),
    glance('Dragen ved Søen',gust,[-11.47,12.491],[3.731,1.827],4.131,
      'Beyond the long garden plots the lake opens out towards the western suburbs. A family tries the morning wind in one of the meadows, an imagined outing.'),
    look('Over Glaciet mod Søerne',crest.point(-13.41,8.941),crest.point(-.713,13.447),7.026,
      'From the western rampart you can look over the ditch into the green strip between the town and the lakes. The two guns and their guard are a reconstruction.',6.764)
  ],
  passages:[passage,cornWay,line(kirk,[0,20],[0,-19]),lanes[6],
    line(nurseryman,[0,18],[0,8],[0,-3],[-10,-5])]
}
