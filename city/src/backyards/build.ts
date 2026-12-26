import {MarketCloth} from '../marketCloth'
import {service,shelter} from './facilities'
import type {Group} from 'three'
import {along,dist,type P} from '../geometry'
import {Work} from '../mason'
import {courts,gardens,ranges,stores} from './layout'
import {backHouse,woodStore} from './ranges'
import {household,plot,finishDomestic,updateDomestic} from './domestic'
import {trade,updateTrades} from './trades'

// Finish the buffers one block at a time. This also keeps an entire
// district of tools, leaves and window frames out of the street draw.
export function buildBackyards(parent:Group){
  type Block={body:Work;trim:Work;near:Work;cloth:MarketCloth}
  type Task=(work:Block)=>void
  const tiles=new Map<number,{at:P;jobs:Task[]}>()
  function place([x,z]:P,draw:Task){
    const u=Math.floor(x/82),v=Math.floor(z/82),id=u+v*100
    let block=tiles.get(id)
    if(!block){
      block={at:[82*u+41,82*v+41],jobs:[]}
      tiles.set(id,block)
    }
    block.jobs.push(draw)
  }
  for(const [i,[p,kind]] of ranges.entries())place(p[0],w=>backHouse(w,p,kind,i+341))
  for(const [i,[p,kind]] of stores.entries())place(p[0],w=>woodStore(w,p,kind,i+652))
  for(const [i,[[a,b],kind]] of courts.entries())place(a,({near,cloth})=>{
    const f=along(a,b),seed=19303+i*59
    if(kind<8)trade(near,f,kind,seed)
    else if(kind<12)household(near,f,kind-8,4894+i*23)
    else service(near,f,kind,seed)
    shelter(near,cloth,f,kind,seed)
  })
  for(const [i,[[a,b,,d],kind]] of gardens.entries())place(a,({near})=>{
    plot(near,along(a,b),dist(a,b),dist(a,d),kind,6823+i*53)
  })
  for(const {at,jobs} of tiles.values()){
    const block={body:new Work(),trim:new Work(),near:new Work(),cloth:new MarketCloth()}
    for(const draw of jobs)draw(block)
    finishDomestic(block.near)
    block.cloth.mesh(block.near.group)
    block.body.finish(parent,'Baghuse',at,364)
    block.trim.finish(parent,'Bindingsværk',at,148)
    block.near.finish(parent,'Gaardspladser',at,115)
  }
}

export function updateBackyards(pos:P,time:number,dt:number){
  updateDomestic(pos,time,dt)
  updateTrades(pos,time,dt)
}
