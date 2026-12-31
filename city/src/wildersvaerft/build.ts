import type {Group} from 'three'
import {dist,type P} from '../geometry'
import {Work} from '../mason'
import {kaas} from './kaas'
import {launch,lift} from './plan'
import {careen} from './wilders'

const pivot=lift.point(0,0)

export function buildShipwrights(parent:Group){
  let raise:ReturnType<typeof careen>|undefined
  for(const [name,site,build]of [
    ['Wilders Plads · Kranbukken',lift,careen],
    ['Krøyers Plads · Baadebyggeriet',launch,kaas],
  ] as const){
    const w={body:new Work(),trim:new Work()}
    const run=build(w)
    const p=site.point(0,0)
    if(run){
      raise=run
      raise(0,0,95)
    }
    w.body.finish(parent,name,p,347)
    w.trim.finish(parent,name+' · Værktøi',p,124)
  }
  return (p:P,time:number,dt:number)=>{
    const d=dist(p,pivot)
    if(d<122)raise?.(time,dt,d)
  }
}
