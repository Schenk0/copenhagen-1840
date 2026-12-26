import * as T from 'three'
import {Batch,type P} from '../geometry'
import {ripple,streams,droplets,type Jet} from '../spouts'
import {tau} from './site'
import {basin,centre,octagon,radial,splash,well} from './well'

const landing=3.187

function pool(parent:T.Group){
  const water=new Batch()
  water.surface(0x5a6757,octagon(4.576),()=>basin)
  const cup:P[]=Array.from({length:56},(_,i)=>radial(i*tau/56,1.548).point(0,0))
  water.surface(0x887d52,cup,()=>splash)
  water.mesh(parent,ripple(centre,[well.dx,well.dz],landing),false)
}

// The upper mouths are low-pressure dolphin jets. The ten lower
// dragons spill over the lip and splash into the octagonal basin.
export function spring(parent:T.Group){
  pool(parent)
  const jets:Jet[]=[]
  function jet(phase:number,h:number,k:number,start:number,end:number,radius:number,arc:number){
    jets.push({frame:radial(phase,0),phase,h,k,start,end,radius,arc})
  }
  for(let i=0;i<10;i++)jet(i*tau/10,1.814,basin,1.776,landing,.028,2.049)
  for(let i=0;i<3;i++)jet(.078+i*tau/3,2.594,splash,.301,1.141,.017,.962)
  streams(parent,jets)
  droplets(parent,Array.from({length:10},(_,i)=>radial(i*tau/10,landing)),basin,410)
}
