import {avenue} from '../enghave/site'
import {line,turn} from '../faelled/site'
import {elevation} from '../glacis/site'
import type {P} from '../geometry'

// Follow the long strips from Vesterbro down to the shore. Positive n
// faces east across Svendsen's field towards Enighedsværn.
export const at=avenue.point
export const swing=turn(avenue,192.47,-15.178,-2.021)
export const bough=swing.point(-2.162,2.754)
export const reach=4.347
export const partner=swing.point(.109,-reach)
export const party=turn(avenue,185.212,-17.514,.221)
export const first=168.325,last=213.94,ditch=-9.93
export const beds=[[122.4,first-1.228],[first+1.228,last-1.228],[last+1.228,266.426]]
export const crossings=[first,last].map(x=>{
  let high=-Infinity
  for(const u of [-1,0,1])for(const v of [-1.25,0,1.25]){
    high=Math.max(high,elevation(...at(x+u,ditch+v)))
  }
  return {x,deck:high+.073}
})

export const wicket=at(166.247,-4.002)
export const view=at(190.621,-4.984)
export const company=at(187.964,-20.765)
export const end=at(229.096,-20.474)
const field:P=[-1235.4,646],farm:P=[-1235.4,673.6]
const corner=at(last,-20.434)
export const beside:P[]=[[-1213,539.2],wicket,view,field,farm]
export const into:P[]=[wicket,...line(avenue,[first,-6.76],[first,-12.664],[171.655,-16.831],
  [178.487,-19.471],[183.368,-20.866]),company]
export const green:P[]=[company,...line(avenue,[193.409,-20.579],[205.081,-20.438]),corner]
export const out:P[]=[corner,...line(avenue,[last,-12.921],[last,-7.353],[217.751,-4.871]),farm]
export const shade:P[]=[corner,end,...line(avenue,[247.356,-20.391],[260.651,-20.363],
  [270.012,-19.736],[277.882,-15.939],[283.173,-8.468],[284.673,-3.994])]
