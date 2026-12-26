import type {Group} from 'three'
import {pt} from '../frelsers/site'
import {Work} from '../mason'
import type {YardWork} from '../wing'
import {foundry,mechanisms} from './foundry'
import {artillery,barracks,merchants,smiths} from './houses'
import {artilleryLife,barrackLife,bankLife,forgeLife,merchantsLife,quayLife,shoreLife} from './life'
import {bank,harbour,wharf} from './wharf'

export function buildStrandgade(parent:Group){
  function district(name:string,x:number,n:number,near:number,make:(w:YardWork)=>void){
    const w={body:new Work(),trim:new Work()}
    make(w)
    const centre=pt(x,n)
    w.body.finish(parent,name,centre,near+522)
    w.trim.finish(parent,name+' · gaard',centre,near)
  }
  district('Irgens Gaard',56,251,141,w=>{artillery(w);artilleryLife(w)})
  district('Bjørns Gaard',113,249,148,w=>{merchants(w);merchantsLife(w)})
  district('Caspersens Ankersmedie',110,181,137,w=>{smiths(w);foundry(w);forgeLife(w)})
  district('Infantericasernen',33,176,168,w=>{barracks(w);barrackLife(w)})
  district('Langs Tømmerpladsen',272,158,231,w=>{harbour(w);quayLife(w)})
  district('Ved Rismøllen',315,48,199,w=>{wharf(w);shoreLife(w)})
  district('Øst for Pladsen',486,44,234,w=>{bank(w);bankLife(w)})
}

export function updateStrandgade(time:number){
  for(const advance of mechanisms)advance(time)
}
