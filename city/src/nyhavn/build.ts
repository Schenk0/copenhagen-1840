import type {Group} from 'three'
import type {P} from '../geometry'
import {ferries} from './ferry'
import {moveCargo} from './tackle'
import {Work} from '../mason'
import {merchant} from './merchant'
import {quay,type Front} from './fronts'
import {cargo} from './landing'
import {quayRounds} from './duties'
import {mouth} from './mouth'
import {quayside} from './quayside'
import {kirketerp} from './kirketerp'
import {oldTown} from './head'
import {gardenRow} from './quiet'
import {deliveries} from './shade'
import {boel} from './boel'
import {traders} from './traders'
import {grocer} from './grocer'
import {houses} from './houses'
import {lille,lodging} from './lille'
import {fittings} from './shops'
import {buildHouse} from './street'
import {toldbod} from './toldbod'
import {court} from './toldbodYard'
import {port} from './sailmaker'
import type {YardWork} from '../wing'

let cross:ReturnType<typeof ferries>

export function buildNyhavn(parent:Group){
  cross=ferries(parent)
  function district(name:string,u:number,block:Front[],build:(work:YardWork)=>void,n=17){
    const work={body:new Work(),trim:new Work()}
    const shops=fittings(work)
    for(const h of block){
      buildHouse(work,h,houses[h.lot])
      shops.front(h,houses[h.lot])
    }
    shops.finish()
    build(work)
    const p=quay(u,n)
    work.body.finish(parent,name,p,431)
    work.trim.finish(parent,name+' • rammer',p,123)
  }
  district('Store Strandstræde',37,oldTown,traders)
  district('Lille Strandstræde',119,lille,work=>{
    cargo(work)
    buildHouse(work,lodging,{floors:3,bays:2,eave:10.35,rise:3.595,paint:0xc2b39b,
      roof:0x9a4932,door:1,tavern:0,join:0x584134})
    merchant(work)
  })
  district('Toldbodgade',193,toldbod,work=>{
    court(work)
    port(work)
  })
  district('Madam Toftes Gård',274,kirketerp,grocer)
  district('Kvæsthusgade',353,mouth,quayside)
  district('Charlottenborgsiden',172,gardenRow,work=>{
    boel(work)
    deliveries(work)
  },-52)
  quayRounds()
}

export function animateNyhavn(t:number,eye?:P){
  moveCargo(t)
  cross(t,eye)
}
