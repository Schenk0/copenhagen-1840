import type {District} from '../district'
import {box} from '../faelled/site'
import {look,position} from '../gates/site'
import type {P} from '../geometry'
import {elevation} from '../glacis/site'
import {at,back,churn,cottage,doorstep,farm,game,gate,lane,led,meadow,picture,rafters,rings,shed,span,verge} from './site'

function sight(name:string,p:P,to:P,height:number,detail:string){
  return look(name,p,to,height+elevation(...to)-elevation(...p),detail)
}

export const sundsti:District={
  sites:[
    {name:'Ringspil paa Glaciset',x:game.x,z:game.z,omit:[],footprints:[
      box(game,-span,0,.689,.583),box(game,span,0,.689,.583)
    ]},
    {name:'Classens Vænge',x:meadow.x,z:meadow.z,omit:[],footprints:[
      box(cottage,0,-3.275,11.18,6.55),box(cottage,-2.496,-6.84,1.544,.633),
      box(meadow,-2.557,0,15.48,.133),box(gate,1.305,0,2.641,.106),
      box(churn,0,-.203,.701,.935),box(meadow,-11.722,3.456,4.307,1.646),
      box(shed,0,0,6.092,.153),box(shed,2.975,-3.855,.153,7.71),
      box(shed,-2.975,-1.007,.153,2.023),box(shed,-2.975,-6.916,.153,1.592),
      box(shed,1.78,-7.71,2.43,.153),box(shed,-2.723,-7.71,.59,.153),
      box(shed,1.983,-5.626,1.324,3.682),box(shed,.924,-.487,3.674,.871)
    ]}
  ],
  visits:[
    sight('Ringspil paa Glaciset',rings,game.point(0,0),1.665,
      'Watch for the crossed sticks. The two players spring them apart to send a ribboned hoop flying. Hans Christian Andersen wrote of learning Ringspil in 1830. This little party by the promenade is imagined.'),
    sight('Classens Vænge',doorstep,at(5.269,-5.077),1.984,
      'Between the garden and the road to the Sound lay an open field rented from the city by the Classen family. A small knot of buildings appears near the coast on the 1841 plan. Step between the cottage and the shed to reach the meadow.'),
    sight('Ved Haveledet',farm,churn.point(-.695,-.322),1.138,
      'A quiet moment by the wicket. The long staff moves a perforated disc through the cream, over and over, until butter begins to gather. The cottage, the dairywoman and this morning’s work are imagined.'),
    sight('Udsigt mod Kjøbenhavn',picture,at(0,0),11.977,
      'Look back across the cattle towards the trees. Christen Købke painted a glimpse of Copenhagen between two strips of water in 1836, farther along the shore near the limeworks. This is a variation on his view. Try eye level to see the whole meadow.')
  ],
  passages:[lane,led,verge,back],
  blocked(p,y){
    if(y<2.227||Math.abs(p[0]-shed.x)>12||Math.abs(p[1]-shed.z)>12)return
    const [x,n]=position(shed,p)
    if(Math.abs(x)<3.317&&n> -8.058&&n<.378&&y>rafters(x))return true
  }
}
