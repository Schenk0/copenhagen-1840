import {linkAvenues} from '../porte/approaches'
import land from '../../data/waters.json'
import {mix,profiles,promenade,type Profile} from './topography'
import {type P} from '../geometry'
import {local} from '../rosenborg/walks'
import {cross,half,nr} from '../gates/site'

export const rampart=land.ridges[3] as P[]
export const curtain=[land.ridges[4],land.ridges[0]]
export {deck,mix} from './topography'

const east=(land.green[33] as P[]).map(local)
export const stations=profiles(rampart.map(local).reverse(),[0,1,4,5,8,9,11,12,14,15,18,19],
  i=>east[i===0?41:i-1],i=>east[39-i])

const west=(land.green[32] as P[]).map(local)
const corners=[29,30,31,32,34,35,36,37,38,39,40,41,42,45,46,0,1,2,3,4]
const brow=([...curtain[0],...curtain[1].slice(1)] as P[]).map(local)
export const western=profiles(brow,[0,1,5,6,10,11,13,16,17,18,19],
  i=>west[25-i],i=>west[corners[i]])
// Round the double turn by Vesterport without running out onto the salients.
for(const [i,x,z,u,n]of [
  [12,-106.98,-1034.48,-88.32,-1036.74],[13,-103.934,-1051.32,-84.43,-1054.71],
  [14,-98.133,-1076.92,-80.41,-1070.46],[15,-76.31,-1093.773,-71.41,-1072.337],
  [16,-50.223,-1096.224,-51.822,-1076.6],[17,-26.414,-1101.332,-23.825,-1078.132],
  [18,79.419,-1141.08,96.31,-1134.33]
]){
  const a=western[i]
  a.walk=[x,z]
  a.street=[u,n]
  a.rail=mix(a.walk,a.street,.291)
}

// Follow the inside edge of Schacks Bastion behind Store Kongens Mølle.
western.splice(18,0,{lip:[10,-1125.891],street:[23,-1081.183],rail:[15.32,-1097.74],
  walk:[13.273,-1103.122],bank:[10,-1144.346]})

export function approach(side:number):Profile{
  const x=half*side
  return {lip:nr(x,-11.919),bank:nr(x,-.447),walk:nr(x,cross),rail:nr(x,cross-3.612),street:nr(x,-36.395)}
}

linkAvenues(stations,western)
export const {avenue,walkLength,stroll}=promenade(stations,1)
export const westWalk=promenade(western,-1)
