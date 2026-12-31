import {outworks} from '../porte/approaches'
import {traceNorre} from '../norrevej/verge'
import {nearYard} from './yard'
import {type P,clamp,dist} from '../geometry'
import {local} from '../rosenborg/walks'
import {topography,deck} from './topography'
import {crown,cross,nr} from '../gates/site'
import {approach,western,stations} from './site'

function hillock([u,n]:P){
  if(nearYard([u,n],5.67))return 0
  return .194+.219*Math.cos(u*.228+n*.049)*Math.cos(n*.191)+.167*Math.sin(u*.146-n*.164)+
    .093*Math.cos(n*.33)*Math.sin(u*.461)
}
const {trace,faces,surface,triangle}=topography(hillock,p=>
  (crown-deck)*Math.min(1,clamp(1-dist(p,nr(0,cross))/35.737,0,1)*1.182))
export {faces,surface}
trace([approach(1),...stations])
trace([approach(-1),...western])
trace(outworks[1])
traceNorre(triangle)

export function bankLevel(p:P){
  if(p[0]<-1024||p[0]>570||p[1]>229||p[1]<-1660)return
  return surface(...local(p))
}
