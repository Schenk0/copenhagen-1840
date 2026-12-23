import {flights} from './survey'
import {stairRun,flight as gateSteps,hall as vestibule} from './palace/castlePlan'
import { clamp,type P } from './geometry'
import { fishWalk,landing,strand } from './landing'
import { auctionSpring,exchangeAxis as axis,halfRise,porticoHeight as level,rampRise,
  roomCoords,saleSteps,secondFlight,stage,stair,stepAt } from './boursePlan'

// Collision and camera motion use a continuous ramp. Boots need the actual
// horizontal treads. Station is measured downhill from the top of a flight.
function steps(station:number,dx:number,dz:number,top:number,run:number,drop:number,count:number,first=1){
  const weight=clamp(1.43-Math.max(-station,station-run)*1.78,0,1)
  if(weight<=0)return
  const depth=run/count
  function height(d:number){
    const i=d<0?0:d>run?count:Math.floor(d/depth)+first
    return top-drop*clamp(i/count,0,1)
  }
  return {station,dx,dz,weight,depth,height}
}

export function flight(p:P,y:number){
  for(const locate of flights){
    const t=locate(p,y)
    if(t)return steps(t.station,t.dx,t.dz,t.top,t.run,t.drop,t.count,t.first)
  }
  const rise=stairRun(p)
  if(rise)return steps(rise.station,rise.dx,rise.dz,vestibule.floor+gateSteps.rise,gateSteps.run,gateSteps.rise,gateSteps.count,0)
  const [u,n]=roomCoords(p)
  if(Math.abs(n)<2.57){
    if(u< -63)return steps(-u-63-stepAt(n),-axis.dx,-axis.dz,level,1.423,rampRise,5,0)
    if(u>stair.start-1){
      const run=stair.tread*stair.steps
      const lower=u>secondFlight-stair.gap/2
      return steps(u-(lower?secondFlight:stair.start),axis.dx,axis.dz,level-(lower?halfRise:0),run,halfRise,stair.steps,.5)
    }
  }
  const along=u-stage,across=n-auctionSpring
  if(Math.abs(along)<10.768&&across>-.77){
    const {half,rise,start,end,count}=saleSteps
    if(Math.abs(along)<half&&across<saleSteps.stairs+.86)
      return steps(across,axis.dz,-axis.dx,level,saleSteps.stairs,rise,count)
    const r=Math.hypot(along,across)
    if(r>start-.88&&across>0)
      return steps(end-r,-(along*axis.dx+across*axis.dz)/r,(across*axis.dx-along*axis.dz)/r,
        level,end-start,rise,count,0)
  }
  const place=landing(p)
  if(place&&(place.u<fishWalk.start+fishWalk.stair||place.u>fishWalk.end-fishWalk.stair))
    return steps(place.out,-strand.dz,strand.dx,0,fishWalk.run,-fishWalk.deck,fishWalk.steps)
}

export function paceLimit(p:P,speed:number,y:number){
  const tread=flight(p,y)
  if(!tread)return speed
  const limit=speed>3?1.672:speed>2?1.298:.907
  return speed+(Math.min(speed,limit)-speed)*tread.weight
}
