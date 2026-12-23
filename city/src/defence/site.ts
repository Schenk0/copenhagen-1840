import land from '../../data/waters.json'
import {clamp,dist,type P,type V} from '../geometry'
import {local} from '../rosenborg/walks'

// The survey traces both toes of the earthwork, including the return
// at Østerport. The walk cuts across each bastion behind its parapet.
export const rampart=land.ridges[3] as P[]
const brow=rampart.map(local).reverse()
const verge=(land.green[33] as P[]).map(local)
export const deck=5.287
export const mix=([x,z]:P,[u,v]:P,t:number):P=>[x+(u-x)*t,z+(v-z)*t]
const turns=[0,1,4,5,8,9,11,12,14,15,18,19]
const foot=(i:number)=>verge[i===0?41:i-1]
export const stations=brow.map((lip,i)=>{
  const left=turns.filter(j=>j<=i).at(-1)!
  const right=turns.find(j=>j>=i)!
  const to=dist(lip,brow[left])
  const f=i===left?0:to/(to+dist(lip,brow[right]))
  const base=mix(brow[left],brow[right],f)
  const street=mix(foot(left),foot(right),f)
  const walk=mix(base,street,.332)
  const rail=mix(base,street,.521)
  return {lip,street,walk,rail,bank:verge[39-i]}
})

export const avenue=stations.map(s=>s.walk)
export const parapet=stations.map(s=>s.lip)
const length=avenue.map((_,i)=>i?dist(avenue[i-1],avenue[i]):0)
export const walkLength=length.reduce((n,a)=>a+n,0)

// The walk has an earthen approach at either end. Its centre has enough
// level ground for two files of lime trees. Only the lip rises above it.
export function station(i:number,t:number,field:(p:P)=>number){
  const a=stations[i-1],b=stations[i]
  const at=(k:keyof typeof a)=>mix(a[k],b[k],t)
  const lip=at('lip'),bank=at('bank'),rail=at('rail'),street=at('street')
  const rise=Math.min(1,i===1?t*length[i]/22.77:i+1===stations.length?(1-t)*length[i]/23.56:1)
  const point=([x,z]:P,y:number):V=>[x,.021+(y-.021)*rise,z]
  const face=(r:number,h:number)=>point(mix(lip,bank,r),h)
  const heel=(r:number,h:number)=>point(mix(rail,street,r),h)
  // Undulations in the wide bastions die away under the mill yards,
  // the level walk and the moulded lip at the edge of the ditch.
  const span=dist(lip,rail)
  const interior=Array.from({length:31},(_,i)=>{
    const f=(i+1)/32
    const location=mix(lip,rail,f)
    const w=clamp((1-f)*span*.152-1.621,0,1)*clamp(f*span*.224,0,1)
    return point(location,deck+(w>0?w*field(location):0))
  })
  return [
    face(.999,.021),face(.87,.194),face(.791,.612),face(.36,6.385),face(.316,6.643),
    face(.124,6.827),face(.097,6.747),face(.024,5.386),point(lip,deck),
    ...interior,point(rail,deck),heel(.088,5.19),heel(.91,.286),heel(1,.021)
  ]
}

// Distance along the continuous avenue, measured from the Nørreport end.
export function stroll(metres:number,offset=0){
  let i=1
  while(i<length.length-1&&metres>length[i])metres-=length[i++]
  const t=clamp(metres/length[i],0,1)
  const [u,n]=mix(avenue[i-1],avenue[i],t)
  const a=avenue[i-1],b=avenue[i]
  return [u+offset*(b[1]-a[1])/length[i],n-offset*(b[0]-a[0])/length[i]] as P
}
