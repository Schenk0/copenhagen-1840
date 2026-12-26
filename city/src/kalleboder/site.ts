import {type Opening} from '../courts'
import {along,random,type Frame,type P} from '../geometry'
import {house,rectangle,type House} from '../holmen/yard/plan'
import {at} from '../orlog/site'
import type {Grove} from '../rosenborg/walks'

// Sterm, Vester Qvarteer 1840. Separate street datums preserve the bend
// in Frederiksholms Kanal. Positive depth runs towards Langebro.
export const storm=along([-324.9,358.6],[-184.6,250])
export const kongens=along([-183.7,477.7],[-71.8,397.2])
export const pt=(x:number,d:number)=>storm.point(x,-d)
export const q=(x:number,d:number)=>kongens.point(x,-d)
export const upper=(...a:P[])=>a.map(p=>pt(...p))
export const lower=(...a:P[])=>a.map(p=>q(...p))
export const north=(x:number,d:number,a=0)=>at(storm,x,-d,a)
export const south=(x:number,d:number,a=0)=>at(kongens,x,-d,a)
export type Range=House&{gate?:Opening}
function row(f:Frame){
  return (x:number,d:number,u:number,v:number,depth:number,door?:number,pos?:number):Range=>{
    const h=house(f.point(x,-d),f.point(u,-v),depth)
    const at=pos??h.w/2
    return door?{...h,gate:[at,at,door]}:h
  }
}
const a=row(storm),b=row(kongens)

// Stormgade. The 18 bays of the widows' house face the six-bay front
// of the Moravian community. Their prayer hall is behind the front house.
export const widow=a(57.34,-15.091,10.36,-15.31,11.377,3.575)
export const cabinet=a(107.038,-15.218,72.802,-15.113,12.578,3.739)
export const eastCabinet=a(107.018,-27.937,107.018,-65.774,8.739,3.435,12.37)
export const westCabinet=a(73.152,-67.31,73.152,-27.941,7.364,3.661,28.201)
export const natural=a(74.072,-77.63,106.723,-77.63,9.266)
export const sisters=a(12.438,-76.732,50.571,-76.732,8.128,3.061)
export const greenhouses=[a(7.92,-33.132,7.92,-56.114,5.884),a(56.31,-26.581,56.31,-57.74,5.915,3.389,13.273)]
export const dependencies=[
  a(3.516,-58.452,3.516,-85.764,6.83),a(13.45,-89.943,62.584,-89.943,6.879),
  a(118.76,-50.327,118.76,-87.124,6.41),a(128.881,-82.167,157.671,-82.167,8.069),
  a(164.737,-67.142,164.737,-30.883,8.462),a(121.652,-42.473,145.619,-42.473,6.829),
  a(129.637,-52.846,129.637,-70.166,6.723)
]
export const assembly=a(44.671,.067,56.093,.067,11.979,3.036,5.633)
export const hall=north(50.304,21.683)
export const half=9.641,deep=11.792,high=7.319
export const benches=[2.474,3.513,4.552,5.591,6.63,7.669]
export const society=[
  rectangle(hall,-half,-1.254,.147,-.147),rectangle(hall,1.254,half,.147,-.147),
  rectangle(hall,-half,half,-deep+.147,-deep-.147),
  ...[-1,1].flatMap(s=>[
    rectangle(hall,half*s-.152,half*s+.152,0,-deep),
    ...benches.map(y=>rectangle(hall,1.337*s,5.425*s,-y+.162,-y-.378)),
    rectangle(hall,6.947*s,7.193*s,-3.704,-3.994),
    rectangle(hall,6.947*s,7.193*s,-7.772,-8.07),
  ]),
  rectangle(hall,-2.131,2.579,1.933-deep,.328-deep)
]
export const meetingHouses=[
  a(39.322,22.811,39.322,35.152,6.921),
  a(61.157,35.244,61.157,13.191,5.914),
  a(34.515,55.936,66.828,55.936,7.763,3.471),
  a(38.788,48.134,47.338,48.134,5.122),
  a(22.638,45.111,22.638,23.776,4.187),
  a(79.374,13.463,79.374,58.513,7.352,3.449,26.341)
]

// A single-storey gallery and high portal close the canal side.
// Two distinct courts lie between the canal and the old stable range.
export const palaceY=40.347
export const screen=a(177.249,22.26,177.249,58.434,4.187,4.711)
export const palace=a(144.812,22.26,144.812,58.434,13.44,4.45)
export const wings=[a(128.778,13.287,177.226,13.287,8.907),
  a(177.196,68.157,128.778,68.157,9.672)]
export const palaceEnd=a(176.779,80.217,83.949,77.417,9.653,3.879,69.328)
export const courtHouse=a(84.946,13.154,127.886,13.154,7.533)
export const stable=a(93.714,64.672,93.714,21.083,8.766,3.62,24.45)

// The north and south strips of Hestgardekasernen, the intervening
// yards and the two separate civil and fortification stores.
export const gardens=[
  b(30.616,14.211,30.616,38.673,5.782),
  b(41.152,12.685,41.152,34.422,6.867),
  b(76.683,33.421,76.683,12.668,6.198),
  b(109.237,13.551,109.237,36.374,6.358),
  b(88.516,22.897,98.611,22.897,5.837)
]
export const groom=b(138.362,20.589,139.081,42.23,11.563,3.961,11.28)
export const guardA=b(28.873,43.474,139.051,43.474,8.216,3.745,31.17)
export const guardB=b(139.442,69.824,27.184,69.824,8.312,3.875,79.419)
export const links=[68.64,95.508].map(x=>b(x+8.321,51.763,x+8.321,61.441,8.321,3.582))
export const eastGate=b(139.205,51.763,139.205,61.441,6.074,3.835)
export const hay=b(19.642,69.464,13.188,45.492,6.619,4.423,12.013)
export const hayLoft=b(37.357,129.164,21.221,72.816,9.254,3.94,36.596)
export const civil=b(140.097,70.047,141.785,123.314,11.997,4.479)
export const workshop=b(77.368,119.699,77.368,75.434,9.758,4.333)
export const cabins=[
  b(45.627,78.212,66.459,78.212,7.464),b(53.248,114.881,71.378,114.881,7.396),
  b(89.448,78.043,100.368,78.043,6.981),b(89.448,115.791,100.981,115.791,7.297)
]
export const foreman=b(141.921,124.039,142.634,151.749,12.347,3.714)
export const store=b(138.886,175.161,57.367,201.382,9.624,4.768)
export const timber=b(54.397,191.62,37.722,132.041,8.226)
export const sheds=[b(58.681,126.313,76.712,126.313,7.882),b(84.396,126.313,118.735,126.313,7.882)]

// The footprint of Kongens Bryghus narrows to a wedge at the bridge.
export const malt=b(75.647,203.809,127.448,187.223,8.484,4.483)
export const brewery=b(158.229,196.266,113.549,245.771,10.654,4.477,25.489)
export const bake=b(99.416,231.547,63.231,216.993,7.546)
export const turn=b(105.216,237.117,99.36,231.761,5.96)

export const stairs=upper([50.31,-6.8],[50.308,15.2],[50.31,23],[50.31,30.18])
export const passage=upper([181.55,40.31],[169.06,40.31],[151,40.35],[128,40.35],[98,40.31],[83,40.24],[69,40.11],[56,40.43],[29,40.12],[29,18.994],[-5,18.991])
export const backWay=upper([50.31,-6.8],[50.31,16.76],[37.56,16.854],[29,18.994],[29,40.12],[50.67,40.451],[50.674,62.961])
export const carriage=upper([107.04,81.876],[107.811,67.483],[108.363,40.34])
export const park=upper([33.942,-7.773],[33.819,-32.141],[40.17,-40.17],[54.152,-39.861],[66.337,-39.854],[77,-39.747],[89.866,-39.936],[89.863,-8.91])
export const museum=upper([89.866,-39.936],[117.961,-40.352],[118.834,-31.524],[147,-30.012],[149.318,-56.163],[148.039,-69.475])
export const walk=upper([33.819,-32.141],[34.176,-54.637],[31.778,-65.157],[31.323,-80.235],[64.241,-80.95],[63.867,-61.192])
export const feed=lower([147,31.555],[122,31.957],[119,37.487],[90,37.826],[60.091,38.363],[60.047,55.936],[60.049,73.61],[70.391,75.668],[70.404,93.466],[53.332,94.494])
export const horse=lower([147,56.567],[125,56.59],[98,56.599],[60,56.599],[33,56.721],[16.49,56.909],[9.393,58.818])
export const carving=lower([146.191,96.621],[125,96.78],[99,97.146],[71,97.431],[53,96.425],[42.131,90.637],[25.211,94.441],[18.435,96.383])
export const wagons=lower([147.63,137.612],[121,137.945],[104,141.388],[76,143.484],[53,146.397],[46.37,111.422],[53,96.425])
export const stone=lower([104,141.388],[94.099,160.793],[96.117,183.437],[100.453,195.367],[103.839,206.313],[116.394,218.162])
export const maltRoad=lower([116.394,218.162],[114.742,217.63],[100.141,213.756],[79,213.233],[63.779,208.685],[48.771,213.777])

export const landing=lower([109.39,211.076],[114.673,208.547],[120.447,207.044],[129.567,204.733],[133.73,208.49],[142.648,216.528])
export const kalleTracks=[stairs,passage,backWay,carriage,park,museum,walk,feed,horse,carving,wagons,stone,maltRoad,landing]
const rng=random(797)
export const kalleTrees:Grove[]=[]
for(const p of [...upper([20,-35],[26,-34],[24,-41],[15,-53],[21,-62],[40,-62],[47,-45],[54,-65],[68,-77],
    [83,-50],[87,-64],[94,-66],[101,-62],[142,-60],[142,-68],[115,-76],[161,-76],
    [66,46],[37,45],[55,52],[17,17],[104,26],[111,55],[125,57],[124,23]),
  ...lower([33,19],[38,27],[54,25],[62,29],[84,24],[92,34],[100,19],[119,18],
    [25,40],[104,88],[109,115],[123,113],[51,109],[39,83],[88,157],[100,166],[121,154])]){
  const scale=.676+.527*rng()
  kalleTrees.push({at:p,scale,height:scale*(.89+.31*rng())})
}
