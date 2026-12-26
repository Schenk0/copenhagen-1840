import type {Visit} from './district'
import {dist,type P} from './geometry'
import {footing,move} from './world'

// Remember place names only. A downloaded copy may have no browser storage.
const key='kbh1840.visits'
const visited=new Set<string>()
try{
  const log:unknown=JSON.parse(localStorage.getItem(key)??'[]')
  if(Array.isArray(log))for(const item of log)if(typeof item==='string')visited.add(item)
}catch{ /* The current session can still keep a record. */ }

export const seen=(place:Visit)=>visited.has(place.name)

export function record(places:Visit[],p:P,y:number){
  let changed=false
  for(const place of places){
    const q=place.pos
    if(Math.abs(q[0]-p[0])>4.8||Math.abs(q[1]-p[1])>4.8||seen(place))continue
    if(dist(p,q)>4.8||Math.abs(footing(q,place.height)-y)>1.17)continue
    // A window, a party wall or a canal can separate very close neighbours.
    if(dist(move(p,q[0]-p[0],q[1]-p[1],y),q)>.08)continue
    visited.add(place.name)
    changed=true
  }
  if(changed)try{
    localStorage.setItem(key,JSON.stringify([...visited]))
  }catch{ /* The current session can still keep a record. */ }
}
