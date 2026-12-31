import type {District} from '../district'
import {look} from '../gates/site'
import {along,dist,type Frame} from '../geometry'
import {numberedHouses} from '../properties'

const [turner,first]=numberedHouses[1048],[annex,second]=numberedHouses[1049],[china,third]=numberedHouses[1834]
const [gable,fourth]=numberedHouses[3275],[rear,fifth]=numberedHouses[3276]
const [east,sixth]=numberedHouses[3370],[next,seventh]=numberedHouses[3369]
const [cloth,eighth]=numberedHouses[2705],[keys,ninth]=numberedHouses[3382]
if(cloth!=='Sankt Annæ Øster:204'||keys!=='Sankt Annæ Øster:202')throw Error('Missing shop at the Bredgade fork')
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
export const house=along(corner[0],corner[1]),side=along(neighbor[0],neighbor[1])
export const fork=eighth,clothFront=along(fork[4],fork[0]),strand=along(fork[3],fork[4])
const other=along(low[1],low[2]),returnTo=along(ninth[0],ninth[1])
const draper=clothFront.point(3.2,0),shop=house.point,tin=side.point
export const grocer={f:house,x:dist(corner[0],corner[1])*5.5/7,half:.641,run:1.381,drop:1.006}
export const tinker={f:side,x:dist(neighbor[0],neighbor[1])*.7,half:.604,run:1.123,drop:.898}
function stair({f,x,half,run}:typeof grocer){
  return block(f,x-half-.134,x+half+.134,run+.055)
}

// Keep the edge of each cut under the stone cheeks and the closed door.
export const excavation=`
  bool cornerStairs(vec2 p) {
    vec2 here=abs(p-vec2(${house.x},${house.z}));
    if(max(here.x,here.y)>14.)return false;
    ${[grocer,tinker].map(({f,x,half,run},i)=>{
      const [u,n]=f.point(x,0)
      return `vec2 axis${i}=vec2(${f.dx},${f.dz}),delta${i}=p-vec2(${u},${n});
        float depth${i}=dot(delta${i},vec2(axis${i}.y,-axis${i}.x));
        if(depth${i}>-.309 && depth${i}<${run+.025} && abs(dot(delta${i},axis${i}))<${half+.047})return true;`
    }).join('\n')}
    return false;
  }`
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
      corner,neighbor,block(house,.193,1.943,1.369),block(house,11.548,13.283,1.369),block(side,.204,1.942,1.181),
      stair(grocer),stair(tinker)
    ]},
    {name:'Kanneworffs Gaard',x:draper[0],z:draper[1],omit:[cloth],footprints:[
      fork,block(clothFront,2.369,4.039,.943),block(strand,.584,1.868,1.004)
    ]}
  ],
  visits:[
    look('Ved Hovedvagten',clock,guardWall.point(5.546,.1),6.784,
      'Three arches, three cannon. The guns at the city guardhouse had biblical nicknames, Abraham, Isak and Jakob. A crowd would gather here at noon for the changing of the guard. Look up for the clock.'),
    look('Sjouerne',other.point(1.6,6.179),other.point(1.18,.978),1.598,
      'In April 1835 a reader complained that men waiting for hire blocked the cellar shops on both sides of Store Kongensgade. Look across the street. The writer said more men gathered outside the grocer’s.'),
    look('Hos Nygaard',shop(16.567,10.6),shop(10.9,.867),2.4,
      'The 1840 directory names S. Nygaard, grocer and vinegar brewer, at No. 215. The census puts him in the cellar. The men waiting on his steps come from an earlier description of this corner.'),
    look('Ved Kjeldertrappen',shop(10.353,5.576),shop(9.642,.873),1.347,
      'A blue jacket, green waistcoat, black trousers and a low cap. The complainant described this tall man and his shorter neighbour in brown. The writer wanted the men moved across the gutter into the square. We do not know if they moved.'),
    look('Blikkenslageren',tin(6.754,4.017),tin(6.413,.213),1.167,
      'Next door, the census places tinsmith J. F. Jørgensen’s household in the cellar of No. 214. Two of his brass pieces turn up in an exhibition catalogue later this summer. We imagine the wares in his window.'),
    look('Kanneworffs Gaard',clothFront.point(12.311,25.163),draper,7.094,
      'The cloth merchant’s house narrows to a wedge between Norgesgade, also called Bredgade, and Store Strandstræde. Three bays faced the square. An entrance on Bredgade would only come in 1904.'),
    look('Hos Kanneworff',clothFront.point(1.221,7.935),clothFront.point(3.8,.4),2.043,
      'Home from his first voyage, seventeen-year-old Eduard Jensen had outgrown his confirmation clothes. On 29 June 1839 he ordered a whole outfit here for 28 silver rigsbankdaler. His pay of 35 had yet to arrive.'),
    look('Norgesgade 202',returnTo.point(1.879,10.117),returnTo.point(2.49,.22),3.819,
      'Today’s newspaper offers a reward for eight keys and a handkerchief in a brown leather bag. Lost on the road from Lyngby on Whit Monday. Return them here, upstairs. The notice gives no name.'),
    look('Mellem to Gader',front,point(25.456,0),9.075,
      'Nine windows from the alley to the tall chimney, eleven more to Gothersgade. The 1840 directory places A. C. Bang, an ornamental turner, at No. 354 and N. Petersen, a porcelain dealer, next door at No. 353. Their displays here are imagined.')
  ],
  passages:[[clock,point(45.178,-30.232),front]]
}
