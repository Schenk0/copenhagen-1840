import type {District} from '../district'
import {look} from '../gates/site'
import {along,dist} from '../geometry'
import {numberedHouses} from '../properties'
import {stair} from '../cellarStairs'

const [lot,[corner,b,c,d]]=numberedHouses[317],[annex,yard]=numberedHouses[318]
if(lot!=='Øster:37'||annex!==lot)throw Error('Missing flour shop at Højbro Plads')
const a=along(corner,b).point(1.86,0),e=along(corner,d).point(1.86,0)
export const front=[a,b,c,d,e],rear=yard
export const square=along(d,e),street=along(a,b),bevel=along(e,a)
export const meal={f:square,x:dist(d,e)*.5,half:.612,run:1.291,drop:.973}
const mid=dist(e,a)*.5,point=square.point

export const hoejbrotorv:District={
  sites:[{name:'Østergade 37',x:a[0],z:a[1],omit:[lot],footprints:[
    front,rear,stair(meal),stair({f:bevel,x:mid,half:.683,run:.802,drop:0})
  ]}],passages:[],
  visits:[
    look('Amagerkonerne ved Lygterne',[59.29,-128.335],[55.734,-134.592],1.243,
      'Wednesday is market day. Growers from Amager have come in early with their vegetables. Households have first choice here. Grocers buying for resale are supposed to wait until ten. The arrangement of the baskets and lamps is imagined.'),
    look('Højbro Plads · Blomstervognen',[77.839,-84.033],[71.806,-81.159],1.289,
      'Look past the low baskets to the pots in the handcart. Sally Henriques painted seated sellers near the pumps in 1844. A later illustration of Højbro Plads inspired the plants, the cart and the boy peering into the wares.'),
    look('Hjørnet af Østergade',[52.58,-140.134],point(4.979,0),5.385,
      'Someone needs a little room with a kitchen. Today’s paper sends word to the flour shop at the corner of Østergade. The cut corner and dormers come from a later picture of the house.'),
    look('Schades Meelbod',point(3.095,4.646),point(meal.x,.35),1.169,
      'The February census lists a flour dealer aged 28 in this cellar. In December Joh. S. Schade advertised peas for the household and for provisioning ships. The shop windows, steps and sacks are our reconstruction.'),
    look('Østergade 37',bevel.point(mid-4.1,13.686),bevel.point(mid,.15),7.827,
      'A bracelet with a gold clasp and three topazes went missing on the road to Frederiksberg. Today’s notice offers a reward. The finder should go up to the third floor on the left. We do not know who placed the notice.')
  ]
}
