import {printRoad,resolution} from './roadPrint'
import type {RoadPlan} from './traffic'
import type {P} from './geometry'

let draw:ReturnType<typeof printRoad>
self.onmessage=({data}:MessageEvent<RoadPlan|P>)=>{
  if(!Array.isArray(data)){
    const sheet=new OffscreenCanvas(resolution,resolution)
    draw=printRoad(sheet.getContext('2d',{willReadFrequently:true})!,data)
    return
  }
  const pixels=draw(...data)
  self.postMessage({centre:data,pixels},{transfer:[pixels]})
}
