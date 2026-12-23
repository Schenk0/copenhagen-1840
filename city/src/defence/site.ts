import land from '../../data/waters.json'
import {clamp,dist,type P,type V} from '../geometry'
import {local} from '../rosenborg/walks'
import {crown,cross,half,nr} from '../gates/site'

export const rampart=land.ridges[3] as P[]
export const curtain=[land.ridges[4],land.ridges[0]]
export const deck=5.287
export const mix=([x,z]:P,[u,v]:P,t:number):P=>[x+(u-x)*t,z+(v-z)*t]
type Profile={lip:P;street:P;walk:P;rail:P;bank:P}

// Keep the traced crests and both toes but carry the avenue between
// the shoulders of each bastion, leaving its centre to the miller.
function profiles(brow:P[],turns:number[],foot:(i:number)=>P,ditch:(i:number)=>P){
  return brow.map((lip,i):Profile=>{
    const left=turns.filter(j=>j<=i).at(-1)!
    const right=turns.find(j=>j>=i)!
    const to=dist(lip,brow[left])
    const f=i===left?0:to/(to+dist(lip,brow[right]))
    const base=mix(brow[left],brow[right],f)
    const street=mix(foot(left),foot(right),f)
    return {lip,street,walk:mix(base,street,.332),rail:mix(base,street,.521),bank:ditch(i)}
  })
}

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

function promenade(stations:Profile[],sign:number){
  const avenue=stations.map(s=>s.walk)
  const length=avenue.map((_,i)=>i?dist(avenue[i-1],avenue[i]):0)
  const walkLength=length.reduce((n,a)=>a+n,0)
  const stroll=(metres:number,offset=0)=>{
    let i=1
    while(i<length.length-1&&metres>length[i])metres-=length[i++]
    const t=clamp(metres/length[i],0,1)
    const [u,n]=mix(avenue[i-1],avenue[i],t)
    const a=avenue[i-1],b=avenue[i]
    return [u+sign*offset*(b[1]-a[1])/length[i],n-sign*offset*(b[0]-a[0])/length[i]] as P
  }
  return {avenue,walkLength,stroll}
}
export const {avenue,walkLength,stroll}=promenade(stations,1)
export const westWalk=promenade(western,-1)

export function station(path:Profile[],i:number,t:number,field:(p:P)=>number){
  const a=path[i-1],b=path[i]
  const at=(k:keyof Profile)=>mix(a[k],b[k],t)
  const lip=at('lip'),bank=at('bank'),rail=at('rail'),street=at('street')
  const rise=i+1===path.length?Math.min(1,(1-t)*dist(a.walk,b.walk)/23.56):1
  const lift=clamp(1-dist(at('walk'),nr(0,cross))/35.737,0,1)
  const crest=deck+(crown-deck)*Math.min(1,lift*1.182)
  const point=([x,z]:P,y:number):V=>[x,.021+(y-.021)*rise,z]
  const face=(r:number,h:number)=>point(mix(lip,bank,r),h+(crest-deck)*Math.min(1,h/deck))
  const heel=(r:number,h:number)=>point(mix(rail,street,r),h*crest/deck)
  // Undulations in the wide bastions die away under the mill yards,
  // the level walk and the moulded lip at the edge of the ditch.
  const span=dist(lip,rail)
  const interior=Array.from({length:31},(_,i)=>{
    const f=(i+1)/32
    const location=mix(lip,rail,f)
    const w=clamp((1-f)*span*.152-1.621,0,1)*clamp(f*span*.224,0,1)
    return point(location,crest+(w>0?w*field(location):0))
  })
  return [
    face(.999,.021),face(.87,.194),face(.791,.612),face(.36,6.385),face(.316,6.643),
    face(.124,6.827),face(.097,6.747),face(.024,5.386),point(lip,crest),
    ...interior,point(rail,crest),heel(.088,5.19),heel(.91,.286),heel(1,.021)
  ]
}
