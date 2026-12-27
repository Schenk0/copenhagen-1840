import type {District} from '../district'
import {look} from '../gates/site'
import {along,dist,type Frame} from '../geometry'
import {numberedHouses} from '../properties'

const [turner,first]=numberedHouses[1048],[annex,second]=numberedHouses[1049],[china,third]=numberedHouses[1834]
const [gable,fourth]=numberedHouses[3275],[rear,fifth]=numberedHouses[3276]
const [east,sixth]=numberedHouses[3370],[next,seventh]=numberedHouses[3369]
if(turner!=='Købmager:354'||annex!==turner||china!=='Købmager:353'||gable!=='Sankt Annæ Vester:29'||
   rear!==gable||east!=='Sankt Annæ Øster:215'||next!=='Sankt Annæ Øster:214')
  throw Error('Missing parcels opposite the school on Kongens Nytorv')

// In the positive print we read this stretch from left to right. In
// street coordinates x increases from Gothersgade towards the clock.
export const [origin,join]=third,[end,tail,inner]=first
export const axis=along(origin,end),split=dist(origin,join),length=dist(origin,end)
export const point=(x:number,d:number)=>axis.point(x,-d)
export const guard={x:54.45,w:12.5,d:13.12,apron:3.882}
export const guardWall=along(point(guard.x,0),point(guard.x+guard.w,0))
export const low=fourth,wing=fifth,corner=sixth,neighbor=seventh
const watch=guardWall.point(guard.w*.5,-6),shops=point(split,5)
const house=along(corner[0],corner[1]),side=along(neighbor[0],neighbor[1])
function block(f:Frame,left:number,right:number,n:number,back=0){
  return [f.point(left,n),f.point(right,n),f.point(right,back),f.point(left,back)]
}

const clock=point(53.516,-23.743),front=point(34.528,-39.361)
export const bredgade:District={
  sites:[
    {name:'Hovedvagten',x:watch[0],z:watch[1],omit:[],footprints:[
      block(guardWall,0,guard.w,guard.apron,-guard.d)
    ]},
    {name:'Mellem Nye Adelgade og Gothersgade',x:shops[0],z:shops[1],omit:[turner,china],footprints:[
      first,second,third,block(axis,4.608,18.424,1.173),block(axis,split+6.03,split+7.932,.692)
    ]},
    {name:'Ved Gothersgade',x:low[2][0],z:low[2][1],omit:[gable],footprints:[low,wing]},
    {name:'Hjørnet af Store Kongensgade',x:corner[1][0],z:corner[1][1],omit:[east,next],footprints:[
      corner,neighbor,block(house,.193,1.943,1.369),block(house,11.548,13.283,1.369),block(side,.204,1.942,1.181)
    ]}
  ],
  visits:[
    look('Ved Hovedvagten',clock,guardWall.point(5.546,.1),6.784,
      'Three arches, three cannon. The guns at the city guardhouse had biblical nicknames, Abraham, Isak and Jakob. A crowd would gather here at noon for the changing of the guard. Look up for the clock.'),
    look('Mellem to Gader',front,point(25.456,0),9.075,
      'Nine windows from the alley to the tall chimney, eleven more to Gothersgade. The 1840 directory places A. C. Bang, an ornamental turner, at No. 354 and N. Petersen, a porcelain dealer, next door at No. 353. Their displays here are imagined.')
  ],
  passages:[[clock,point(45.178,-30.232),front]]
}
