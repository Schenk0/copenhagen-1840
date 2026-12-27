import type {District} from '../district'
import {avenue} from '../enghave/site'
import {box} from '../faelled/site'
import {look,position} from '../gates/site'
import type {P} from '../geometry'
import {elevation} from '../glacis/site'
import {at,beds,beside,company,crossings,ditch,end,first,green,into,out,party,reach,shade,swing,view,wicket} from './site'

function sight(name:string,p:P,to:P,h:number,detail:string){
  return look(name,p,to,h+elevation(...to)-elevation(...p),detail)
}

export const kalvebodsti:District={
  sites:[
    {name:'Haven ved Reberbanerne',x:swing.x,z:swing.z,omit:[],footprints:[
      ...beds.map(([a,b])=>box(avenue,(a+b)/2,ditch-.198,b-a,1.187)),
      ...crossings.flatMap(({x})=>[-1,1].map(s=>box(avenue,x+s*1.092,ditch-.164,.166,2.88))),
      box(party,-.201,-.219,2.897,1.739),box(party,.866,.794,.512,.51),
      box(swing,0,-.214,1.19,6.446),box(swing,.109,-reach,.735,.657)
    ]}
  ],
  level(p){
    if(p[0]< -1246||p[0]> -1230||p[1]<604||p[1]>656)return
    const [x,n]=position(avenue,p)
    if(Math.abs(n-ditch)<1.279)for(const bridge of crossings){
      if(Math.abs(x-bridge.x)<1.14)return bridge.deck
    }
  },
  visits:[
    sight('Stikkelsbærhegnet',wicket,at(first+.665,ditch-.158),1.616,
      'In 1843 the police described a ditch and a row of gooseberry bushes between a garden on Vesterbro lots 65 and 66 and the neighbouring field. Summer visitors crossed the field to bathe or walk by the water. We have imagined the little bridges into the garden.'),
    sight('Gyngen ved Reberbanerne',view,at(191.364,-15.908),2.321,
      'Wait for the swing to rise between the trunks. Jens Juel painted a summer gathering like this in 1800 at Sorgenfri, north of Copenhagen. We have imagined such a party here among the rope walks of Vesterbro.'),
    sight('I det Grønne',company,party.point(.684,-.079),1.341,
      'There is a place in the shade. Look across the table to the people on the field path. The guests, the meal and this view from the garden are imagined.'),
    sight('Løvgangen mod Stranden',end,at(249.884,-20.432),2.372,
      'Follow the shade down towards Kalvebod Strand. Long strips of land on the 1841 plan give this garden its shape. The two rows of trees open on to the meadow before the shore.')
  ],
  passages:[beside,into,green,out,shade]
}
