import type {District} from '../district'
import {box} from '../faelled/site'
import {look,position} from '../gates/site'
import {elevation} from '../glacis/site'
import {aisle,approach,at,browse,front,garden,gardener,house,pots,returnWay,south,through,water} from './site'

export const vestersoe:District={
  sites:[{
    name:'Et Blomstergartneri',x:house.x,z:house.z,omit:[],
    footprints:[
      box(house,0,-2.085,17.564,1.903),
      box(house,-8.621,0,.313,2.553),
      ...[-1,1].flatMap(s=>[
        box(house,5.295*s,2.086,6.958,1.812),
        box(house,1.566*s,2.815,1.016,3.072)
      ]),
      box(house,0,-3.262,.846,.657),pots,box(gardener,0,0,.691,.697)
    ]
  }],
  level(p){
    if(p[0]< -1222||p[0]> -1204||p[1]< -195||p[1]> -187)return
    const [x,n]=position(house,p)
    if(Math.abs(x)<8.961&&n> -2.732&&(n<2.872||Math.abs(x)<1.893&&n<4.521))return aisle
  },
  visits:[
    look('Camelliehuset',browse,at(-1.681,-.308),1.711,
      'By June the camellias have nearly finished flowering. Look down the row to see how they grow straight out of the soil. Crowds came at Easter to see the blooms at Martin Hansen’s nursery farther up the road. We have imagined this house.'),
    look('Gartnerens Vandkande',water,at(-4.53,4.285),1.184+elevation(...at(-4.53,4.285))-elevation(...water),
      'A sieve of tiny holes breaks the stream into a shower. Follow the spray from pot to pot. The gardener and these summer rows of pelargoniums are imagined.'),
    look('Drivhuset ved Søen',front,at(1.12,2.061),2.081+aisle-elevation(...front),
      'The southern face is all small panes and painted bars. A high wall shelters the camellias from the north wind. A childhood memoir of the 1830s recalls glasshouses and gardens along Vester Farimagsvei. The design is our own.'),
    look('Bag Haverne',garden,at(44.971,13.866),1.334-elevation(...garden),
      'Follow the fence down to Sankt Jørgens Sø. A white horse feeds by the water in Vilhelm Kyhn’s view from behind a garden on Farimagsvej. He painted it in 1852. We have borrowed his view for a June morning twelve years earlier.')
  ],
  passages:[[...approach,...through.slice(1),...returnWay.slice(1),...south.slice(1)]]
}
